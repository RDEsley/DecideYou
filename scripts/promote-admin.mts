/**
 * Promove um usuário existente a admin. Roda só localmente, com a env do ambiente alvo.
 * Nunca existe rota aberta nem e-mail fixo no código para isso.
 *
 * Uso: pnpm admin:promote pessoa@exemplo.com
 */
import { config } from "dotenv";
import { Pool } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-serverless";
import { z } from "zod";
import * as schema from "../lib/db/schema";

config({ path: ".env.local", quiet: true });

const email = z.email().safeParse(process.argv[2]?.trim().toLowerCase());
if (!email.success) {
  console.error("Informe um e-mail válido: pnpm admin:promote pessoa@exemplo.com");
  process.exit(1);
}
const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL não definida (.env.local).");
  process.exit(1);
}

const pool = new Pool({ connectionString: url });
const db = drizzle({ client: pool, schema });
const updated = await db
  .update(schema.user)
  .set({ role: "admin" })
  .where(eq(schema.user.email, email.data))
  .returning({ id: schema.user.id });
await pool.end();

if (updated.length === 0) {
  console.error("Nenhum usuário com esse e-mail. A pessoa precisa criar a conta antes.");
  process.exit(1);
}
console.log("✓ Usuário promovido a admin.");
