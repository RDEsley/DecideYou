CREATE TYPE "public"."ingredient_importance" AS ENUM('essential', 'important', 'optional');--> statement-breakpoint
CREATE TYPE "public"."ingredient_role" AS ENUM('base', 'fat', 'aromatic', 'acid', 'binder', 'leavening', 'liquid', 'protein', 'seasoning', 'garnish', 'sweetener');--> statement-breakpoint
CREATE TYPE "public"."measure_unit" AS ENUM('g', 'ml', 'un', 'xicara', 'colher_sopa', 'colher_cha', 'pitada', 'a_gosto', 'dente', 'fatia', 'maco');--> statement-breakpoint
CREATE TYPE "public"."nutrition_source" AS ENUM('TACO', 'TBCA', 'manual');--> statement-breakpoint
CREATE TYPE "public"."pairing_kind" AS ENUM('side', 'drink', 'dessert');--> statement-breakpoint
CREATE TYPE "public"."recipe_status" AS ENUM('draft', 'in_review', 'tested', 'published', 'archived');--> statement-breakpoint
CREATE TYPE "public"."recipe_tier" AS ENUM('classic', 'simple_special');--> statement-breakpoint
CREATE TABLE "audit_log" (
	"id" uuid PRIMARY KEY NOT NULL,
	"actor_id" uuid,
	"action" text NOT NULL,
	"entity" text NOT NULL,
	"entity_id" uuid,
	"diff" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ingredient" (
	"id" uuid PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"name_plural" text,
	"synonyms" text[] DEFAULT '{}'::text[] NOT NULL,
	"category" text NOT NULL,
	"market_section" text NOT NULL,
	"is_household_basic" boolean DEFAULT false NOT NULL,
	"default_unit" "measure_unit" DEFAULT 'g' NOT NULL,
	"density_g_per_ml" numeric,
	"unit_weight_g" numeric,
	"allergen_codes" text[] DEFAULT '{}'::text[] NOT NULL,
	"diet_flags" text[] DEFAULT '{}'::text[] NOT NULL,
	"nutrition_source" "nutrition_source",
	"nutrition_ref_id" text,
	"nutrition_state" text,
	"kcal_100g" numeric,
	"protein_100g" numeric,
	"carb_100g" numeric,
	"fat_100g" numeric,
	"fiber_100g" numeric,
	"sodium_mg_100g" numeric,
	"icon_key" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ingredient_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "ingredient_substitution" (
	"id" uuid PRIMARY KEY NOT NULL,
	"from_ingredient_id" uuid NOT NULL,
	"to_ingredient_id" uuid NOT NULL,
	"context_role" "ingredient_role",
	"ratio" numeric DEFAULT 1 NOT NULL,
	"ratio_note" text,
	"flavor_note" text,
	"extra_step" text,
	"quality" integer DEFAULT 2 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "recipe" (
	"id" uuid PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"subtitle" text,
	"tier" "recipe_tier" NOT NULL,
	"origin_note" text,
	"why_good" text,
	"meal_types" text[] DEFAULT '{}'::text[] NOT NULL,
	"cuisine" text,
	"difficulty" integer DEFAULT 1 NOT NULL,
	"active_minutes" integer NOT NULL,
	"total_minutes" integer NOT NULL,
	"base_servings" integer NOT NULL,
	"cost_level" integer DEFAULT 1 NOT NULL,
	"mood_tags" text[] DEFAULT '{}'::text[] NOT NULL,
	"equipment_required" text[] DEFAULT '{}'::text[] NOT NULL,
	"utensils" text[] DEFAULT '{}'::text[] NOT NULL,
	"diet_tags_computed" text[] DEFAULT '{}'::text[] NOT NULL,
	"allergens_computed" text[] DEFAULT '{}'::text[] NOT NULL,
	"variations" text[] DEFAULT '{}'::text[] NOT NULL,
	"status" "recipe_status" DEFAULT 'draft' NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"author_id" uuid,
	"reviewed_by" uuid,
	"tested_at" timestamp with time zone,
	"image_url" text,
	"image_alt" text,
	"plating_tip" text,
	"leftovers_note" text,
	"storage_note" text,
	"safety_note" text,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "recipe_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "recipe_ingredient" (
	"id" uuid PRIMARY KEY NOT NULL,
	"recipe_id" uuid NOT NULL,
	"group_id" uuid,
	"ingredient_id" uuid NOT NULL,
	"quantity" numeric,
	"unit" "measure_unit" NOT NULL,
	"quantity_g" numeric,
	"prep_note" text,
	"importance" "ingredient_importance" NOT NULL,
	"role" "ingredient_role" NOT NULL,
	"scales" boolean DEFAULT true NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "recipe_ingredient_group" (
	"id" uuid PRIMARY KEY NOT NULL,
	"recipe_id" uuid NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "recipe_pairing" (
	"id" uuid PRIMARY KEY NOT NULL,
	"recipe_id" uuid NOT NULL,
	"paired_recipe_id" uuid,
	"paired_text" text,
	"kind" "pairing_kind" NOT NULL
);
--> statement-breakpoint
CREATE TABLE "recipe_step" (
	"id" uuid PRIMARY KEY NOT NULL,
	"recipe_id" uuid NOT NULL,
	"position" integer NOT NULL,
	"text_short" text NOT NULL,
	"text_beginner" text NOT NULL,
	"is_cooking" boolean DEFAULT false NOT NULL,
	"sensory_cue" text,
	"timer_seconds" integer,
	"technique_id" uuid,
	"warning" text,
	"common_mistake" text,
	"ingredient_ids" uuid[] DEFAULT '{}'::uuid[] NOT NULL,
	"image_url" text
);
--> statement-breakpoint
CREATE TABLE "seasoning_tip" (
	"id" uuid PRIMARY KEY NOT NULL,
	"recipe_id" uuid NOT NULL,
	"ingredient_id" uuid,
	"label" text NOT NULL,
	"why" text NOT NULL,
	"optional_upgrade" boolean DEFAULT false NOT NULL,
	"position" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "technique" (
	"id" uuid PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"body_md" text NOT NULL,
	"media_url" text,
	"level" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "technique_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "audit_log" ADD CONSTRAINT "audit_log_actor_id_user_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ingredient_substitution" ADD CONSTRAINT "ingredient_substitution_from_ingredient_id_ingredient_id_fk" FOREIGN KEY ("from_ingredient_id") REFERENCES "public"."ingredient"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ingredient_substitution" ADD CONSTRAINT "ingredient_substitution_to_ingredient_id_ingredient_id_fk" FOREIGN KEY ("to_ingredient_id") REFERENCES "public"."ingredient"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe" ADD CONSTRAINT "recipe_author_id_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe" ADD CONSTRAINT "recipe_reviewed_by_user_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_ingredient" ADD CONSTRAINT "recipe_ingredient_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_ingredient" ADD CONSTRAINT "recipe_ingredient_group_id_recipe_ingredient_group_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."recipe_ingredient_group"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_ingredient" ADD CONSTRAINT "recipe_ingredient_ingredient_id_ingredient_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredient"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_ingredient_group" ADD CONSTRAINT "recipe_ingredient_group_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_pairing" ADD CONSTRAINT "recipe_pairing_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_pairing" ADD CONSTRAINT "recipe_pairing_paired_recipe_id_recipe_id_fk" FOREIGN KEY ("paired_recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_step" ADD CONSTRAINT "recipe_step_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "recipe_step" ADD CONSTRAINT "recipe_step_technique_id_technique_id_fk" FOREIGN KEY ("technique_id") REFERENCES "public"."technique"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seasoning_tip" ADD CONSTRAINT "seasoning_tip_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seasoning_tip" ADD CONSTRAINT "seasoning_tip_ingredient_id_ingredient_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredient"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "audit_entity_idx" ON "audit_log" USING btree ("entity","entity_id");--> statement-breakpoint
CREATE INDEX "ingredient_category_idx" ON "ingredient" USING btree ("category");--> statement-breakpoint
CREATE INDEX "sub_from_idx" ON "ingredient_substitution" USING btree ("from_ingredient_id");--> statement-breakpoint
CREATE INDEX "recipe_status_idx" ON "recipe" USING btree ("status");--> statement-breakpoint
CREATE INDEX "ri_recipe_idx" ON "recipe_ingredient" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX "ri_ingredient_idx" ON "recipe_ingredient" USING btree ("ingredient_id");--> statement-breakpoint
CREATE INDEX "rig_recipe_idx" ON "recipe_ingredient_group" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX "pairing_recipe_idx" ON "recipe_pairing" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX "rs_recipe_idx" ON "recipe_step" USING btree ("recipe_id");--> statement-breakpoint
CREATE INDEX "st_recipe_idx" ON "seasoning_tip" USING btree ("recipe_id");