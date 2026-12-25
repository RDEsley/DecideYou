import "server-only";
import { Pool } from "@neondatabase/serverless";
import { drizzle, type NeonDatabase } from "drizzle-orm/neon-serverless";
import { env } from "@/lib/env";
import * as schema from "./schema";

export type Db = NeonDatabase<typeof schema>;

let instance: Db | undefined;

/** Cliente Drizzle sobre o Pool do Neon (WebSocket: suporta transações). */
export function db(): Db {
  if (!instance) {
    const pool = new Pool({ connectionString: env().DATABASE_URL });
    // Conexão parada que o Neon encerra vira evento do pool; sem ouvinte, derrubaria o processo inteiro.
    pool.on("error", (e: Error) => console.error("Conexão ociosa com o banco caiu:", e.message));
    instance = drizzle({ client: pool, schema });
  }
  return instance;
}

export { schema };
