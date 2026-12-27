import "server-only";
import { and, eq, isNull, sql } from "drizzle-orm";
import { cache } from "react";
import { db, schema } from "@/lib/db/client";
import { POLICY_VERSION } from "@/lib/legal";
import { densityForLevel } from "./options";
import { DEFAULT_PREFERENCES, type PreferencesInput } from "@/lib/validators/preferences";

const {
  user,
  session,
  userProfile,
  userMealSchedule,
  userDiet,
  userEquipment,
  userHealthRestriction,
  consentRecord,
  pantryItem,
  ingredient,
  favorite,
  recipe,
  recommendationFeedback,
  cookLog,
  mealPlanEntry,
  shoppingItem,
  shoppingPrefs,
  mealLog,
} = schema;

export type StoredPreferences = PreferencesInput & { onboardingDone: boolean };

/** Lê as preferências; quem nunca fez onboarding recebe os padrões. Uma leitura só por página. */
export const getPreferences = cache(async (userId: string): Promise<StoredPreferences> => {
  const d = db();
  const [profile, meals, diet, equipment, health] = await Promise.all([
    d.query.userProfile.findFirst({ where: eq(userProfile.userId, userId) }),
    d.select().from(userMealSchedule).where(eq(userMealSchedule.userId, userId)),
    d.query.userDiet.findFirst({ where: eq(userDiet.userId, userId) }),
    d.select().from(userEquipment).where(eq(userEquipment.userId, userId)),
    d.query.userHealthRestriction.findFirst({ where: eq(userHealthRestriction.userId, userId) }),
  ]);

  if (!profile) return { ...DEFAULT_PREFERENCES, onboardingDone: false };

  return {
    displayName: profile.displayName,
    cookingLevel: profile.cookingLevel,
    theme: profile.theme,
    meals: meals.filter((m) => m.enabled).map((m) => ({ code: m.mealType, time: m.usualTime?.slice(0, 5) ?? null })),
    dietTags: (diet?.dietTags ?? []) as PreferencesInput["dietTags"],
    kcalTarget: diet?.kcalTarget ?? null,
    proteinTargetG: diet?.proteinTargetG ?? null,
    equipment: equipment.map((e) => e.equipmentCode) as PreferencesInput["equipment"],
    allergens: (health?.allergenCodes ?? []) as PreferencesInput["allergens"],
    healthConsent: Boolean(health),
    onboardingDone: Boolean(profile.onboardingDoneAt),
  };
});

/** Grava tudo numa transação. Alergias só existem com consentimento ativo (LGPD art. 11). */
export async function savePreferences(userId: string, input: PreferencesInput): Promise<void> {
  await db().transaction(async (tx) => {
    const now = new Date();
    await tx
      .insert(userProfile)
      .values({
        userId,
        displayName: input.displayName || null,
        cookingLevel: input.cookingLevel,
        densityDefault: densityForLevel(input.cookingLevel),
        theme: input.theme,
        onboardingDoneAt: now,
      })
      .onConflictDoUpdate({
        target: userProfile.userId,
        set: {
          displayName: input.displayName || null,
          cookingLevel: input.cookingLevel,
          // O modo de leitura escolhido na receita só muda se o nível mudar.
          densityDefault: sql`case when ${userProfile.cookingLevel} = excluded.cooking_level then ${userProfile.densityDefault} else excluded.density_default end`,
          theme: input.theme,
          updatedAt: now,
        },
      });

    await tx.delete(userMealSchedule).where(eq(userMealSchedule.userId, userId));
    if (input.meals.length) {
      await tx
        .insert(userMealSchedule)
        .values(input.meals.map((m) => ({ userId, mealType: m.code, usualTime: m.time, enabled: true })));
    }

    const dietValues = {
      dietTags: input.dietTags,
      kcalTarget: input.kcalTarget,
      proteinTargetG: input.proteinTargetG,
    };
    await tx
      .insert(userDiet)
      .values({ userId, ...dietValues })
      .onConflictDoUpdate({ target: userDiet.userId, set: { ...dietValues, updatedAt: now } });

    await tx.delete(userEquipment).where(eq(userEquipment.userId, userId));
    if (input.equipment.length) {
      await tx.insert(userEquipment).values(input.equipment.map((equipmentCode) => ({ userId, equipmentCode })));
    }

    const activeConsent = await tx.query.consentRecord.findFirst({
      where: and(
        eq(consentRecord.userId, userId),
        eq(consentRecord.purpose, "health_data"),
        eq(consentRecord.granted, true),
        isNull(consentRecord.revokedAt),
      ),
    });

    if (input.healthConsent && input.allergens.length > 0) {
      const consentId =
        activeConsent?.id ??
        (
          await tx
            .insert(consentRecord)
            .values({ userId, purpose: "health_data", granted: true, policyVersion: POLICY_VERSION })
            .returning({ id: consentRecord.id })
        )[0]!.id;
      await tx
        .insert(userHealthRestriction)
        .values({ userId, allergenCodes: input.allergens, consentId })
        .onConflictDoUpdate({
          target: userHealthRestriction.userId,
          set: { allergenCodes: input.allergens, consentId, updatedAt: now },
        });
    } else {
      // Sem consentimento (ou sem alergias): nada de dado de saúde guardado.
      await tx.delete(userHealthRestriction).where(eq(userHealthRestriction.userId, userId));
      if (activeConsent && !input.healthConsent) {
        await tx.update(consentRecord).set({ revokedAt: now }).where(eq(consentRecord.id, activeConsent.id));
      }
    }
  });
}

/** Revoga o consentimento de saúde e apaga os dados que dependiam dele. */
export async function revokeHealthConsent(userId: string): Promise<void> {
  await db().transaction(async (tx) => {
    await tx.delete(userHealthRestriction).where(eq(userHealthRestriction.userId, userId));
    await tx
      .update(consentRecord)
      .set({ revokedAt: new Date() })
      .where(
        and(
          eq(consentRecord.userId, userId),
          eq(consentRecord.purpose, "health_data"),
          isNull(consentRecord.revokedAt),
        ),
      );
  });
}

/** Portabilidade (LGPD art. 18, V): tudo que guardamos sobre a pessoa, sem segredos. */
export async function exportUserData(userId: string) {
  const d = db();
  const [
    account,
    profile,
    meals,
    diet,
    equipment,
    health,
    consents,
    sessions,
    pantry,
    favorites,
    choices,
    cooked,
    plan,
    shopping,
    shoppingPreferences,
    diary,
  ] = await Promise.all([
    d.query.user.findFirst({ where: eq(user.id, userId) }),
    d.query.userProfile.findFirst({ where: eq(userProfile.userId, userId) }),
    d.select().from(userMealSchedule).where(eq(userMealSchedule.userId, userId)),
    d.query.userDiet.findFirst({ where: eq(userDiet.userId, userId) }),
    d.select().from(userEquipment).where(eq(userEquipment.userId, userId)),
    d.query.userHealthRestriction.findFirst({ where: eq(userHealthRestriction.userId, userId) }),
    d.select().from(consentRecord).where(eq(consentRecord.userId, userId)),
    d
      .select({
        createdAt: session.createdAt,
        expiresAt: session.expiresAt,
        ipAddress: session.ipAddress,
        userAgent: session.userAgent,
      })
      .from(session)
      .where(eq(session.userId, userId)),
    d
      .select({
        ingredient: ingredient.name,
        hasIt: pantryItem.hasIt,
        alwaysHave: pantryItem.alwaysHave,
        expiresOn: pantryItem.expiresOn,
      })
      .from(pantryItem)
      .innerJoin(ingredient, eq(ingredient.id, pantryItem.ingredientId))
      .where(eq(pantryItem.userId, userId)),
    d
      .select({ recipe: recipe.title })
      .from(favorite)
      .innerJoin(recipe, eq(recipe.id, favorite.recipeId))
      .where(eq(favorite.userId, userId)),
    d
      .select({
        recipe: recipe.title,
        action: recommendationFeedback.action,
        reason: recommendationFeedback.reason,
        context: recommendationFeedback.context,
        createdAt: recommendationFeedback.createdAt,
      })
      .from(recommendationFeedback)
      .innerJoin(recipe, eq(recipe.id, recommendationFeedback.recipeId))
      .where(eq(recommendationFeedback.userId, userId)),
    d
      .select({
        recipe: recipe.title,
        cookedAt: cookLog.cookedAt,
        servings: cookLog.servings,
        rating: cookLog.rating,
        wouldRepeat: cookLog.wouldRepeat,
        notes: cookLog.notes,
        substitutionsUsed: cookLog.substitutionsUsed,
      })
      .from(cookLog)
      .innerJoin(recipe, eq(recipe.id, cookLog.recipeId))
      .where(eq(cookLog.userId, userId)),
    d
      .select({
        date: mealPlanEntry.date,
        meal: mealPlanEntry.mealType,
        recipe: recipe.title,
        servings: mealPlanEntry.servings,
        status: mealPlanEntry.status,
      })
      .from(mealPlanEntry)
      .innerJoin(recipe, eq(recipe.id, mealPlanEntry.recipeId))
      .where(eq(mealPlanEntry.userId, userId)),
    d
      .select({
        ingredient: ingredient.name,
        customName: shoppingItem.customName,
        quantityG: shoppingItem.quantityG,
        checked: shoppingItem.checked,
      })
      .from(shoppingItem)
      .leftJoin(ingredient, eq(ingredient.id, shoppingItem.ingredientId))
      .where(eq(shoppingItem.userId, userId)),
    d.select().from(shoppingPrefs).where(eq(shoppingPrefs.userId, userId)),
    d.select().from(mealLog).where(eq(mealLog.userId, userId)),
  ]);

  return {
    exportedAt: new Date().toISOString(),
    policyVersion: POLICY_VERSION,
    account: account && {
      id: account.id,
      name: account.name,
      email: account.email,
      emailVerified: account.emailVerified,
      createdAt: account.createdAt,
    },
    profile: profile ?? null,
    mealSchedule: meals,
    diet: diet ?? null,
    equipment: equipment.map((e) => e.equipmentCode),
    healthRestrictions: health ? { allergens: health.allergenCodes, updatedAt: health.updatedAt } : null,
    consents,
    sessions,
    pantry,
    favorites: favorites.map((f) => f.recipe),
    recipeChoices: choices,
    cookHistory: cooked,
    weekPlan: plan,
    shoppingList: shopping,
    shoppingPreferences: shoppingPreferences[0] ?? null,
    goalsDiary: diary,
  };
}

/** Só atualiza quem já tem perfil (o onboarding cria a linha). */
export async function setDensity(userId: string, density: "beginner" | "expert"): Promise<void> {
  await db().update(userProfile).set({ densityDefault: density }).where(eq(userProfile.userId, userId));
}

/** Tema do botão do cabeçalho. Sem perfil ainda (onboarding), nada a gravar: o aparelho já guardou. */
export async function setTheme(userId: string, theme: "light" | "dark" | "system"): Promise<void> {
  await db().update(userProfile).set({ theme }).where(eq(userProfile.userId, userId));
}

export async function getDensity(userId: string): Promise<"beginner" | "expert" | null> {
  const row = await db().query.userProfile.findFirst({
    where: eq(userProfile.userId, userId),
    columns: { densityDefault: true },
  });
  return row?.densityDefault ?? null;
}
