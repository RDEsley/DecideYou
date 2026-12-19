CREATE TYPE "public"."plan_status" AS ENUM('planned', 'cooked', 'skipped');--> statement-breakpoint
CREATE TABLE "meal_log" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" uuid NOT NULL,
	"date" date NOT NULL,
	"meal_type" text NOT NULL,
	"recipe_id" uuid,
	"title" text NOT NULL,
	"portions" numeric DEFAULT 1 NOT NULL,
	"kcal" numeric,
	"protein" numeric,
	"carb" numeric,
	"fat" numeric,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "meal_plan_entry" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" uuid NOT NULL,
	"date" date NOT NULL,
	"meal_type" text NOT NULL,
	"recipe_id" uuid NOT NULL,
	"servings" integer NOT NULL,
	"leftover_of" uuid,
	"status" "plan_status" DEFAULT 'planned' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "shopping_item" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" uuid NOT NULL,
	"ingredient_id" uuid,
	"custom_name" text,
	"quantity_g" numeric,
	"section" text,
	"checked" boolean DEFAULT false NOT NULL,
	"origin" text NOT NULL,
	"recipe_ids" uuid[] DEFAULT '{}'::uuid[] NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "shopping_prefs" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"section_order" text[] DEFAULT '{}'::text[] NOT NULL,
	"section_names" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"overrides" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
ALTER TABLE "meal_log" ADD CONSTRAINT "meal_log_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meal_log" ADD CONSTRAINT "meal_log_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meal_plan_entry" ADD CONSTRAINT "meal_plan_entry_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meal_plan_entry" ADD CONSTRAINT "meal_plan_entry_recipe_id_recipe_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."recipe"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meal_plan_entry" ADD CONSTRAINT "meal_plan_entry_leftover_of_meal_plan_entry_id_fk" FOREIGN KEY ("leftover_of") REFERENCES "public"."meal_plan_entry"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shopping_item" ADD CONSTRAINT "shopping_item_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shopping_item" ADD CONSTRAINT "shopping_item_ingredient_id_ingredient_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredient"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shopping_prefs" ADD CONSTRAINT "shopping_prefs_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "meal_log_user_idx" ON "meal_log" USING btree ("user_id","date");--> statement-breakpoint
CREATE UNIQUE INDEX "meal_plan_slot" ON "meal_plan_entry" USING btree ("user_id","date","meal_type");--> statement-breakpoint
CREATE INDEX "meal_plan_leftover_idx" ON "meal_plan_entry" USING btree ("leftover_of");--> statement-breakpoint
CREATE INDEX "shopping_item_user_idx" ON "shopping_item" USING btree ("user_id");