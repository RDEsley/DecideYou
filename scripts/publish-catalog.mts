/**
 * Publica de uma vez as receitas em revisão. Só muda o status: `tested_at` continua vazio e a receita
 * aparece com o selo "Ainda não testada" até alguém cozinhar e confirmar no admin.
 * As regras de conteúdo são as mesmas do seed (validateSeed), conferidas antes de publicar.
 *
 * Uso: pnpm db:publish
 */
import { config } from "dotenv";
import { Pool } from "@neondatabase/serverless";
import { and, eq, inArray, isNotNull } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-serverless";
import * as s from "../lib/db/schema";
import { RECIPES, validateSeed } from "../seed";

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
const rows = await drizzle({ client: pool })
  .update(s.recipe)
  .set({ status: "published", publishedAt: new Date() })
  .where(
    and(
      eq(s.recipe.status, "in_review"),
      isNotNull(s.recipe.whyGood),
      inArray(
        s.recipe.slug,
        RECIPES.map((r) => r.slug),
      ),
    ),
  )
  .returning({ slug: s.recipe.slug });
console.log(`✓ ${rows.length} receitas publicadas.`);
await pool.end();
