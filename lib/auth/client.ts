"use client";

import { createAuthClient } from "better-auth/react";
import { OFFLINE } from "@/lib/attempt";

export const authClient = createAuthClient();

type AuthError = { code?: string; message?: string; status?: number };

/** O cliente do Better Auth lança erro quando não há rede; aqui isso vira uma resposta com erro. */
export async function authCall<T extends { error: AuthError | null }>(
  call: () => Promise<T>,
): Promise<T | { data: null; error: AuthError }> {
  try {
    return await call();
  } catch {
    return { data: null, error: { code: "OFFLINE" } };
  }
}

/** Traduz códigos de erro do Better Auth para mensagens amigáveis em pt-BR. */
export function authErrorMessage(error: AuthError | null | undefined): string {
  if (!error) return "Algo deu errado. Tente de novo em instantes.";
  if (error.status === 429) return "Muitas tentativas seguidas. Respira, espera uns segundos e tenta de novo.";
  switch (error.code) {
    case "OFFLINE":
      return OFFLINE;
    case "INVALID_EMAIL_OR_PASSWORD":
      return "E-mail ou senha não conferem.";
    case "INVALID_PASSWORD":
      return "Senha incorreta. Confira e tente de novo.";
    case "PASSWORD_REQUIRED":
      return "Digite sua senha para confirmar.";
    case "EMAIL_NOT_VERIFIED":
      return "Confirme seu e-mail antes de entrar. Reenviamos o link para você.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "Já existe uma conta com esse e-mail. Que tal entrar?";
    case "PASSWORD_TOO_SHORT":
      return "Senha curta demais: use pelo menos 10 caracteres.";
    case "WEAK_PASSWORD":
      return error.message ?? "Essa senha é muito comum.";
    case "INVALID_TOKEN":
      return "Esse link expirou ou já foi usado. Peça um novo.";
    default:
      return error.message && /[à-ú]/i.test(error.message)
        ? error.message
        : "Algo deu errado. Tente de novo em instantes.";
  }
}
