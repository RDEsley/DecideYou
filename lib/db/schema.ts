import { sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  date,
  index,
  integer,
  jsonb,
  numeric,
  type AnyPgColumn,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  time,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { uuidv7 } from "./uuid";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

/* ------------------------------------------------------------------ */
/* Auth (formato esperado pelo Better Auth; ids gerados em uuidv7)      */
/* ------------------------------------------------------------------ */

export const userRole = pgEnum("user_role", ["user", "admin"]);

export const user = pgTable("user", {
  id: uuid("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: userRole("role").notNull().default("user"),
  ...timestamps,
});

export const session = pgTable(
  "session",
  {
    id: uuid("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    ...timestamps,
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: uuid("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    ...timestamps,
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: uuid("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ...timestamps,
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

export const rateLimit = pgTable("rate_limit", {
  id: uuid("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

/* ------------------------------------------------------------------ */
/* Perfil e preferências                                              */
/* ------------------------------------------------------------------ */

export const cookingLevel = pgEnum("cooking_level", ["beginner", "intermediate", "advanced"]);
export const readingDensity = pgEnum("reading_density", ["beginner", "expert"]);
export const themePref = pgEnum("theme_pref", ["light", "dark", "system"]);
export const mealType = pgEnum("meal_type", ["breakfast", "lunch", "snack", "dinner", "supper"]);
export const consentPurpose = pgEnum("consent_purpose", ["health_data", "marketing", "push"]);

export const userProfile = pgTable("user_profile", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  displayName: text("display_name"),
  cookingLevel: cookingLevel("cooking_level").notNull().default("beginner"),
  densityDefault: readingDensity("density_default").notNull().default("beginner"),
  timezone: text("timezone").notNull().default("America/Sao_Paulo"),
  theme: themePref("theme").notNull().default("system"),
  onboardingDoneAt: timestamp("onboarding_done_at", { withTimezone: true }),
  ...timestamps,
});

export const userMealSchedule = pgTable(
  "user_meal_schedule",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    mealType: mealType("meal_type").notNull(),
    usualTime: time("usual_time"),
    enabled: boolean("enabled").notNull().default(true),
  },
  (t) => [primaryKey({ columns: [t.userId, t.mealType] })],
);

export const userDiet = pgTable("user_diet", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  dietTags: text("diet_tags")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  kcalTarget: integer("kcal_target"),
  proteinTargetG: integer("protein_target_g"),
  carbTargetG: integer("carb_target_g"),
  fatTargetG: integer("fat_target_g"),
  ...timestamps,
});

export const consentRecord = pgTable(
  "consent_record",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    purpose: consentPurpose("purpose").notNull(),
    granted: boolean("granted").notNull(),
    policyVersion: text("policy_version").notNull(),
    grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
  },
  (t) => [index("consent_user_purpose_idx").on(t.userId, t.purpose)],
);

/** Dado pessoal sensível (saúde, LGPD art. 11). Só existe com consentimento ativo. */
export const userHealthRestriction = pgTable("user_health_restriction", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  allergenCodes: text("allergen_codes")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  consentId: uuid("consent_id")
    .notNull()
    .references(() => consentRecord.id, { onDelete: "cascade" }),
  ...timestamps,
});

export const userEquipment = pgTable(
  "user_equipment",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    equipmentCode: text("equipment_code").notNull(),
  },
  (t) => [uniqueIndex("user_equipment_unique").on(t.userId, t.equipmentCode)],
);

/* ------------------------------------------------------------------ */
/* Catálogo (receitas, ingredientes, técnicas)                        */
/* ------------------------------------------------------------------ */

export const recipeTier = pgEnum("recipe_tier", ["classic", "simple_special"]);
export const recipeStatus = pgEnum("recipe_status", ["draft", "in_review", "tested", "published", "archived"]);
export const ingredientImportance = pgEnum("ingredient_importance", ["essential", "important", "optional"]);
export const ingredientRole = pgEnum("ingredient_role", [
  "base",
  "fat",
  "aromatic",
  "acid",
  "binder",
  "leavening",
  "liquid",
  "protein",
  "seasoning",
  "garnish",
  "sweetener",
]);
export const measureUnit = pgEnum("measure_unit", [
  "g",
  "ml",
  "un",
  "xicara",
  "colher_sopa",
  "colher_cha",
  "pitada",
  "a_gosto",
  "dente",
  "fatia",
  "maco",
]);
export const nutritionSource = pgEnum("nutrition_source", ["TACO", "TBCA", "manual"]);
export const pairingKind = pgEnum("pairing_kind", ["side", "drink", "dessert"]);

const textArray = (name: string) =>
  text(name)
    .array()
    .notNull()
    .default(sql`'{}'::text[]`);

export const ingredient = pgTable(
  "ingredient",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    namePlural: text("name_plural"),
    synonyms: textArray("synonyms"),
    category: text("category").notNull(),
    marketSection: text("market_section").notNull(),
    isHouseholdBasic: boolean("is_household_basic").notNull().default(false),
    defaultUnit: measureUnit("default_unit").notNull().default("g"),
    densityGPerMl: numeric("density_g_per_ml", { mode: "number" }),
    unitWeightG: numeric("unit_weight_g", { mode: "number" }),
    allergenCodes: textArray("allergen_codes"),
    /** animal, meat, fish, dairy, egg, honey, gluten — base dos selos de dieta. */
    dietFlags: textArray("diet_flags"),
    nutritionSource: nutritionSource("nutrition_source"),
    nutritionRefId: text("nutrition_ref_id"),
    nutritionState: text("nutrition_state"),
    kcal100g: numeric("kcal_100g", { mode: "number" }),
    protein100g: numeric("protein_100g", { mode: "number" }),
    carb100g: numeric("carb_100g", { mode: "number" }),
    fat100g: numeric("fat_100g", { mode: "number" }),
    fiber100g: numeric("fiber_100g", { mode: "number" }),
    sodiumMg100g: numeric("sodium_mg_100g", { mode: "number" }),
    iconKey: text("icon_key"),
    ...timestamps,
  },
  (t) => [index("ingredient_category_idx").on(t.category)],
);

export const technique = pgTable("technique", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  bodyMd: text("body_md").notNull(),
  mediaUrl: text("media_url"),
  level: integer("level").notNull().default(1),
  ...timestamps,
});

export const recipe = pgTable(
  "recipe",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    tier: recipeTier("tier").notNull(),
    originNote: text("origin_note"),
    whyGood: text("why_good"),
    mealTypes: textArray("meal_types"),
    cuisine: text("cuisine"),
    difficulty: integer("difficulty").notNull().default(1),
    activeMinutes: integer("active_minutes").notNull(),
    totalMinutes: integer("total_minutes").notNull(),
    baseServings: integer("base_servings").notNull(),
    costLevel: integer("cost_level").notNull().default(1),
    moodTags: textArray("mood_tags"),
    equipmentRequired: textArray("equipment_required"),
    utensils: textArray("utensils"),
    dietTagsComputed: textArray("diet_tags_computed"),
    allergensComputed: textArray("allergens_computed"),
    variations: textArray("variations"),
    status: recipeStatus("status").notNull().default("draft"),
    version: integer("version").notNull().default(1),
    authorId: uuid("author_id").references(() => user.id, { onDelete: "set null" }),
    reviewedBy: uuid("reviewed_by").references(() => user.id, { onDelete: "set null" }),
    testedAt: timestamp("tested_at", { withTimezone: true }),
    imageUrl: text("image_url"),
    imageAlt: text("image_alt"),
    platingTip: text("plating_tip"),
    leftoversNote: text("leftovers_note"),
    storageNote: text("storage_note"),
    safetyNote: text("safety_note"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("recipe_status_idx").on(t.status)],
);

export const recipeIngredientGroup = pgTable(
  "recipe_ingredient_group",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    position: integer("position").notNull(),
  },
  (t) => [index("rig_recipe_idx").on(t.recipeId)],
);

export const recipeIngredient = pgTable(
  "recipe_ingredient",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    groupId: uuid("group_id").references(() => recipeIngredientGroup.id, { onDelete: "set null" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredient.id, { onDelete: "restrict" }),
    quantity: numeric("quantity", { mode: "number" }),
    unit: measureUnit("unit").notNull(),
    quantityG: numeric("quantity_g", { mode: "number" }),
    prepNote: text("prep_note"),
    importance: ingredientImportance("importance").notNull(),
    role: ingredientRole("role").notNull(),
    scales: boolean("scales").notNull().default(true),
    position: integer("position").notNull(),
  },
  (t) => [index("ri_recipe_idx").on(t.recipeId), index("ri_ingredient_idx").on(t.ingredientId)],
);

export const recipeStep = pgTable(
  "recipe_step",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    /** Cada modo de leitura tem a própria lista: o Iniciante traz todos os passos, o Já cozinho resume. */
    mode: readingDensity("mode").notNull().default("beginner"),
    position: integer("position").notNull(),
    text: text("text").notNull(),
    /** Passo com fogo/forno precisa de sinal sensorial (regra 8.2). */
    isCooking: boolean("is_cooking").notNull().default(false),
    sensoryCue: text("sensory_cue"),
    timerSeconds: integer("timer_seconds"),
    techniqueId: uuid("technique_id").references(() => technique.id, { onDelete: "set null" }),
    warning: text("warning"),
    commonMistake: text("common_mistake"),
    ingredientIds: uuid("ingredient_ids")
      .array()
      .notNull()
      .default(sql`'{}'::uuid[]`),
    imageUrl: text("image_url"),
  },
  (t) => [index("rs_recipe_idx").on(t.recipeId)],
);

export const seasoningTip = pgTable(
  "seasoning_tip",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    ingredientId: uuid("ingredient_id").references(() => ingredient.id, { onDelete: "set null" }),
    label: text("label").notNull(),
    why: text("why").notNull(),
    optionalUpgrade: boolean("optional_upgrade").notNull().default(false),
    position: integer("position").notNull(),
  },
  (t) => [index("st_recipe_idx").on(t.recipeId)],
);

export const ingredientSubstitution = pgTable(
  "ingredient_substitution",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    fromIngredientId: uuid("from_ingredient_id")
      .notNull()
      .references(() => ingredient.id, { onDelete: "cascade" }),
    toIngredientId: uuid("to_ingredient_id")
      .notNull()
      .references(() => ingredient.id, { onDelete: "cascade" }),
    contextRole: ingredientRole("context_role"),
    ratio: numeric("ratio", { mode: "number" }).notNull().default(1),
    ratioNote: text("ratio_note"),
    flavorNote: text("flavor_note"),
    extraStep: text("extra_step"),
    quality: integer("quality").notNull().default(2),
  },
  (t) => [index("sub_from_idx").on(t.fromIngredientId)],
);

export const recipePairing = pgTable(
  "recipe_pairing",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    pairedRecipeId: uuid("paired_recipe_id").references(() => recipe.id, { onDelete: "cascade" }),
    pairedText: text("paired_text"),
    kind: pairingKind("kind").notNull(),
  },
  (t) => [index("pairing_recipe_idx").on(t.recipeId)],
);

export const auditLog = pgTable(
  "audit_log",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    actorId: uuid("actor_id").references(() => user.id, { onDelete: "set null" }),
    action: text("action").notNull(),
    entity: text("entity").notNull(),
    entityId: uuid("entity_id"),
    diff: jsonb("diff"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("audit_entity_idx").on(t.entity, t.entityId)],
);

/* ------------------------------------------------------------------ */
/* Uso do usuário                                                     */
/* ------------------------------------------------------------------ */

export const pantryItem = pgTable(
  "pantry_item",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    ingredientId: uuid("ingredient_id")
      .notNull()
      .references(() => ingredient.id, { onDelete: "cascade" }),
    hasIt: boolean("has_it").notNull().default(true),
    alwaysHave: boolean("always_have").notNull().default(false),
    expiresOn: date("expires_on"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [uniqueIndex("pantry_user_ingredient").on(t.userId, t.ingredientId)],
);

export const favorite = pgTable(
  "favorite",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.recipeId] })],
);

export const feedbackAction = pgEnum("feedback_action", ["accepted", "skipped", "rejected", "favorited"]);

export const recommendationFeedback = pgTable(
  "recommendation_feedback",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    action: feedbackAction("action").notNull(),
    reason: text("reason"),
    context: jsonb("context"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("feedback_user_idx").on(t.userId, t.createdAt)],
);

/** Histórico do que a pessoa cozinhou. O id vem do aparelho: reenviar da fila offline não duplica. */
export const cookLog = pgTable(
  "cook_log",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    cookedAt: timestamp("cooked_at", { withTimezone: true }).notNull().defaultNow(),
    servings: integer("servings").notNull(),
    /** 1 a 5; null quando a pessoa não quis avaliar. */
    rating: integer("rating"),
    wouldRepeat: boolean("would_repeat"),
    notes: text("notes"),
    substitutionsUsed: jsonb("substitutions_used").$type<{ from: string; to: string }[]>().notNull().default([]),
  },
  (t) => [index("cook_log_user_idx").on(t.userId, t.cookedAt)],
);

/* ------------------------------------------------------------------ */
/* Planejamento: semana, compras e diário de metas                     */
/* ------------------------------------------------------------------ */

const owner = () =>
  uuid("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" });

export const planStatus = pgEnum("plan_status", ["planned", "cooked", "skipped"]);

export const mealPlanEntry = pgTable(
  "meal_plan_entry",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    userId: owner(),
    date: date("date").notNull(),
    mealType: text("meal_type").notNull(),
    recipeId: uuid("recipe_id")
      .notNull()
      .references(() => recipe.id, { onDelete: "cascade" }),
    servings: integer("servings").notNull(),
    /** Sobra de outro prato do plano: some junto com ele. */
    leftoverOf: uuid("leftover_of").references((): AnyPgColumn => mealPlanEntry.id, { onDelete: "cascade" }),
    status: planStatus("status").notNull().default("planned"),
  },
  (t) => [
    uniqueIndex("meal_plan_slot").on(t.userId, t.date, t.mealType),
    index("meal_plan_leftover_idx").on(t.leftoverOf),
  ],
);

export const shoppingItem = pgTable(
  "shopping_item",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    userId: owner(),
    ingredientId: uuid("ingredient_id").references(() => ingredient.id, { onDelete: "cascade" }),
    customName: text("custom_name"),
    quantityG: numeric("quantity_g", { mode: "number" }),
    /** Só para itens escritos à mão; ingrediente usa shopping_prefs. */
    section: text("section"),
    checked: boolean("checked").notNull().default(false),
    /** "manual", "recipe:<id>" ou "plan:<segunda-feira>": gerar de novo troca só o que veio dali. */
    origin: text("origin").notNull(),
    recipeIds: uuid("recipe_ids")
      .array()
      .notNull()
      .default(sql`'{}'::uuid[]`),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("shopping_item_user_idx").on(t.userId)],
);

export const shoppingPrefs = pgTable("shopping_prefs", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  sectionOrder: textArray("section_order"),
  sectionNames: jsonb("section_names").$type<Record<string, string>>().notNull().default({}),
  overrides: jsonb("overrides").$type<Record<string, string>>().notNull().default({}),
});

/** Diário: nome e macros são cópia do momento, para o passado não mudar com a receita. */
export const mealLog = pgTable(
  "meal_log",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv7()),
    userId: owner(),
    date: date("date").notNull(),
    mealType: text("meal_type").notNull(),
    recipeId: uuid("recipe_id").references(() => recipe.id, { onDelete: "set null" }),
    title: text("title").notNull(),
    portions: numeric("portions", { mode: "number" }).notNull().default(1),
    kcal: numeric("kcal", { mode: "number" }),
    protein: numeric("protein", { mode: "number" }),
    carb: numeric("carb", { mode: "number" }),
    fat: numeric("fat", { mode: "number" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("meal_log_user_idx").on(t.userId, t.date)],
);
