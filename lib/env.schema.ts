import { z } from "zod";

/**
 * Esquema das variáveis de ambiente. Sem "server-only" para poder ser usado
 * pelo next.config e por scripts. Valores reais NUNCA vão para o repositório.
 */
export const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.url({ message: "DATABASE_URL precisa ser uma URL do Postgres (Neon)" }),
  DATABASE_URL_UNPOOLED: z.url().optional(),
  BETTER_AUTH_SECRET: z.string().min(32, "BETTER_AUTH_SECRET precisa de pelo menos 32 caracteres"),
  BETTER_AUTH_URL: z.url(),
  GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  EMAIL_FROM: z.string().min(3).default("DecideYou <onboarding@resend.dev>"),
  BLOB_READ_WRITE_TOKEN: z.string().min(1).optional(),
  NEXT_PUBLIC_APP_URL: z.url(),
  AI_PROVIDER: z.string().optional(),
  AI_API_KEY: z.string().optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const cleaned = Object.fromEntries(Object.entries(source).map(([k, v]) => [k, v === "" ? undefined : v]));
  const result = serverEnvSchema.safeParse(cleaned);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  • ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`Variáveis de ambiente inválidas ou ausentes:\n${issues}\nVeja .env.example.`);
  }
  // Na Vercel o site sobe sem a chave, com cadastro sem confirmação de e-mail (ver isEmailReady).
  if (result.data.NODE_ENV === "production" && !result.data.RESEND_API_KEY && source.VERCEL !== "1") {
    throw new Error("RESEND_API_KEY é obrigatória em produção (verificação de e-mail).");
  }
  return result.data;
}
