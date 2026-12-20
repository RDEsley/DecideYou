"use server";

import { refresh } from "next/cache";
import { requireUser } from "@/lib/auth/session";
import { z } from "zod";
import { revokeHealthConsent, savePreferences, setDensity, setTheme } from "@/lib/preferences/repo";
import { preferencesSchema } from "@/lib/validators/preferences";

export type ActionResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };

/** Usado pelo onboarding e pelo perfil. Revalida tudo no servidor. */
export async function savePreferencesAction(raw: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = preferencesSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, error: "Confira os campos destacados.", fieldErrors };
  }
  try {
    await savePreferences(user.id, parsed.data);
  } catch (error) {
    console.error("[preferences] falha ao salvar", error);
    return { ok: false, error: "Não conseguimos salvar agora. Tente de novo em instantes." };
  }
  refresh();
  return { ok: true };
}

export async function revokeHealthConsentAction(): Promise<ActionResult> {
  const user = await requireUser();
  await revokeHealthConsent(user.id);
  refresh();
  return { ok: true };
}

/** Densidade de leitura padrão (Modo Iniciante / Já cozinho), trocada direto na receita. */
export async function setDensityAction(density: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = z.enum(["beginner", "expert"]).safeParse(density);
  if (!parsed.success) return { ok: false, error: "Valor inválido." };
  await setDensity(user.id, parsed.data);
  return { ok: true };
}

/** Tema trocado pelo botão do cabeçalho. */
export async function setThemeAction(theme: unknown): Promise<ActionResult> {
  const user = await requireUser();
  const parsed = z.enum(["light", "dark", "system"]).safeParse(theme);
  if (!parsed.success) return { ok: false, error: "Valor inválido." };
  await setTheme(user.id, parsed.data);
  return { ok: true };
}
