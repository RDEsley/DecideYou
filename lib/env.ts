import "server-only";
import { parseServerEnv, type ServerEnv } from "./env.schema";

let cached: ServerEnv | undefined;

/** Lê e valida o ambiente na primeira chamada (falha cedo e com mensagem clara). */
export function env(): ServerEnv {
  cached ??= parseServerEnv(process.env);
  return cached;
}

export function isGoogleEnabled(): boolean {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}
