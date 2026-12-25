/**
 * Carrega ingredientes, técnicas e as receitas de exemplo. Idempotente (upsert por slug).
 * Receitas novas entram "em revisão": só uma pessoa, depois de cozinhar, marca como
 * testada e publica pelo admin. Receitas que já existem mantêm o status atual.
 *
 * Uso: pnpm db:seed
 */
import { existsSync } from "node:fs";
import { config } from "dotenv";
import { Pool } from "@neondatabase/serverless";
import { eq, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-serverless";
import * as schema from "../lib/db/schema";
import { computeAllergens, computeDietTags } from "../lib/engine/catalogo";
import { linesOf } from "../seed/escrita";
import { INGREDIENTS, RECIPES, SUBSTITUTIONS, TECHNIQUES, validateSeed } from "../seed";

config({ path: ".env.local", quiet: true });

const problems = validateSeed();
if (problems.length) {
  console.error("Seed inválido:\n" + problems.map((p) => "  • " + p).join("\n"));
  process.exit(1);
}

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL não definida (.env.local).");
  process.exit(1);
}
const pool = new Pool({ connectionString: url });
const db = drizzle({ client: pool, schema });
const s = schema;

await db.transaction(async (tx) => {
  for (const i of INGREDIENTS) {
    const values = {
      slug: i.slug,
      name: i.name,
      namePlural: i.namePlural ?? null,
      synonyms: i.synonyms ?? [],
      category: i.category,
      marketSection: i.marketSection,
      isHouseholdBasic: i.basic ?? false,
      defaultUnit: i.defaultUnit ?? "g",
      densityGPerMl: i.densityGPerMl ?? null,
      unitWeightG: i.unitWeightG ?? null,
      allergenCodes: i.allergens ?? [],
      dietFlags: i.diet ?? [],
      nutritionSource: i.n ? (i.taco ? ("TACO" as const) : ("manual" as const)) : null,
      nutritionRefId: i.taco ? String(i.taco) : null,
      nutritionState: i.state ?? "cru",
      kcal100g: i.n?.[0] ?? null,
      protein100g: i.n?.[1] ?? null,
      carb100g: i.n?.[2] ?? null,
      fat100g: i.n?.[3] ?? null,
      fiber100g: i.n?.[4] ?? null,
      sodiumMg100g: i.n?.[5] ?? null,
    };
    await tx.insert(s.ingredient).values(values).onConflictDoUpdate({ target: s.ingredient.slug, set: values });
  }
  for (const t of TECHNIQUES) {
    const values = { slug: t.slug, title: t.title, bodyMd: t.body, level: t.level ?? 1 };
    await tx.insert(s.technique).values(values).onConflictDoUpdate({ target: s.technique.slug, set: values });
  }

  const ingRows = await tx.select().from(s.ingredient);
  const ingBySlug = new Map(ingRows.map((r) => [r.slug, r]));
  const techRows = await tx.select({ id: s.technique.id, slug: s.technique.slug }).from(s.technique);
  const techBySlug = new Map(techRows.map((r) => [r.slug, r.id]));

  // Trocas: o arquivo do seed é a fonte da verdade.
  await tx.delete(s.ingredientSubstitution);
  await tx.insert(s.ingredientSubstitution).values(
    SUBSTITUTIONS.map((x) => ({
      fromIngredientId: ingBySlug.get(x.from)!.id,
      toIngredientId: ingBySlug.get(x.to)!.id,
      contextRole: (x.role ?? null) as (typeof s.ingredientRole.enumValues)[number] | null,
      ratio: x.ratio,
      ratioNote: x.ratioNote ?? null,
      flavorNote: x.flavor,
      extraStep: x.step ?? null,
      quality: x.quality,
    })),
  );

  const recipeIds = new Map<string, string>();
  for (const r of RECIPES) {
    const used = r.groups.flatMap((g) => g.items.map((x) => ingBySlug.get(x.i)!));
    const image = `/images/receitas/${r.slug}.webp`;
    const values = {
      slug: r.slug,
      title: r.title,
      subtitle: r.subtitle ?? null,
      tier: r.tier,
      originNote: r.origin ?? null,
      whyGood: r.whyGood,
      mealTypes: r.meals,
      cuisine: r.cuisine ?? null,
      difficulty: r.difficulty,
      activeMinutes: r.activeMin,
      totalMinutes: r.totalMin,
      baseServings: r.servings,
      costLevel: r.cost,
      moodTags: r.moods,
      equipmentRequired: r.equipment,
      utensils: r.utensils,
      dietTagsComputed: computeDietTags(used.map((i) => i.dietFlags)),
      allergensComputed: computeAllergens(used.map((i) => i.allergenCodes)),
      variations: r.variations,
      imageUrl: existsSync(`public${image}`) ? image : null,
      imageAlt: r.imageAlt,
      platingTip: r.plating,
      leftoversNote: r.leftovers,
      storageNote: r.storage,
      safetyNote: r.safety ?? null,
    };
    const [row] = await tx
      .insert(s.recipe)
      .values({ ...values, status: "in_review" })
      .onConflictDoUpdate({ target: s.recipe.slug, set: values })
      .returning({ id: s.recipe.id });
    const recipeId = row!.id;
    recipeIds.set(r.slug, recipeId);

    // Filhos são recriados a cada seed (o conteúdo de exemplo é a fonte da verdade).
    await tx.delete(s.recipeStep).where(eq(s.recipeStep.recipeId, recipeId));
    await tx.delete(s.recipeIngredient).where(eq(s.recipeIngredient.recipeId, recipeId));
    await tx.delete(s.recipeIngredientGroup).where(eq(s.recipeIngredientGroup.recipeId, recipeId));
    await tx.delete(s.seasoningTip).where(eq(s.seasoningTip.recipeId, recipeId));
    await tx.delete(s.recipePairing).where(eq(s.recipePairing.recipeId, recipeId));

    let position = 0;
    const keyOf = new Map(linesOf(r).map(({ key, line }) => [line, key]));
    const lineIdByKey = new Map<string, string>();
    for (const [gi, g] of r.groups.entries()) {
      const [group] = await tx
        .insert(s.recipeIngredientGroup)
        .values({ recipeId, title: g.title, position: gi })
        .returning({ id: s.recipeIngredientGroup.id });
      for (const x of g.items) {
        const [ri] = await tx
          .insert(s.recipeIngredient)
          .values({
            recipeId,
            groupId: group!.id,
            ingredientId: ingBySlug.get(x.i)!.id,
            quantity: x.qty,
            unit: x.unit,
            quantityG: x.g,
            prepNote: x.prep ?? null,
            importance: x.imp,
            role: x.role,
            scales: x.scales ?? (x.unit !== "pitada" && x.unit !== "a_gosto"),
            position: position++,
          })
          .returning({ id: s.recipeIngredient.id });
        lineIdByKey.set(keyOf.get(x)!, ri!.id);
      }
    }
    await tx.insert(s.recipeStep).values(
      [
        ...r.steps.map((st, idx) => ({ st, idx, mode: "expert" as const })),
        ...r.beginner.map((st, idx) => ({ st, idx, mode: "beginner" as const })),
      ].map(({ st, idx, mode }) => ({
        recipeId,
        mode,
        position: idx + 1,
        text: st.text,
        isCooking: st.cooking ?? false,
        sensoryCue: st.cue ?? null,
        timerSeconds: st.timer ?? null,
        techniqueId: st.technique ? techBySlug.get(st.technique)! : null,
        warning: st.warning ?? null,
        commonMistake: st.mistake ?? null,
        ingredientIds: (st.uses ?? []).map((u) => lineIdByKey.get(u)!),
      })),
    );
    await tx.insert(s.seasoningTip).values(
      r.seasonings.map((t, idx) => ({
        recipeId,
        ingredientId: t.i ? ingBySlug.get(t.i)!.id : null,
        label: t.label,
        why: t.why,
        optionalUpgrade: t.upgrade ?? false,
        position: idx,
      })),
    );
  }

  for (const r of RECIPES) {
    if (!r.pairings.length) continue;
    await tx.insert(s.recipePairing).values(
      r.pairings.map((p) => ({
        recipeId: recipeIds.get(r.slug)!,
        pairedRecipeId: p.recipe ? recipeIds.get(p.recipe)! : null,
        pairedText: p.text ?? null,
        kind: p.kind,
      })),
    );
  }

  const statuses = await tx
    .select({ slug: s.recipe.slug, status: s.recipe.status })
    .from(s.recipe)
    .where(inArray(s.recipe.slug, [...recipeIds.keys()]));
  console.log(
    `✓ ${INGREDIENTS.length} ingredientes, ${TECHNIQUES.length} técnicas, ${SUBSTITUTIONS.length} trocas, ${RECIPES.length} receitas.`,
  );
  for (const r of statuses) console.log(`  ${r.status.padEnd(10)} ${r.slug}`);
});

await pool.end();
