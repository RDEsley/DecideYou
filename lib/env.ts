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

/** Sem RESEND_API_KEY no deploy ninguém receberia o link de confirmação: cadastro e recuperação ficam fechados. */
export function isEmailReady(): boolean {
  return Boolean(process.env.RESEND_API_KEY) || process.env.VERCEL !== "1";
}
