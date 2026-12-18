import { sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  index,
  integer,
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
