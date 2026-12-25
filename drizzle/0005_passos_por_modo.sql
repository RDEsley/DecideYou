ALTER TABLE "recipe_step" ALTER COLUMN "text_short" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "recipe_step" ALTER COLUMN "text_beginner" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "recipe_step" ADD COLUMN "mode" "reading_density" DEFAULT 'beginner' NOT NULL;--> statement-breakpoint
ALTER TABLE "recipe_step" ADD COLUMN "text" text;--> statement-breakpoint
UPDATE "recipe_step" SET "text" = "text_beginner";--> statement-breakpoint
ALTER TABLE "recipe_step" ALTER COLUMN "text" SET NOT NULL;
