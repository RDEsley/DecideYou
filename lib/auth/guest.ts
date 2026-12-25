import { addDays, dateIn, TIMEZONE } from "@/lib/engine/datas";
import type { PreferencesInput } from "@/lib/validators/preferences";

/**
 * Modo visitante: uma conta temporária, reconhecida pelo e-mail reservado. O domínio ".invalid" nunca existe
 * (RFC 2606) e o cadastro recusa esse final, então ninguém cria à mão uma conta que pareça de visitante.
 */
const GUEST_DOMAIN = "@visitante.invalid";
export const GUEST_DAYS = 7;

export const guestEmail = (id: string) => `${id}${GUEST_DOMAIN}`;
export const isGuestEmail = (email: string) => email.trim().toLowerCase().endsWith(GUEST_DOMAIN);

/** Contas de visitante criadas antes disto já podem ser apagadas. */
export const guestCutoff = (now: Date) => new Date(now.getTime() - GUEST_DAYS * 24 * 60 * 60 * 1000);

export const GUEST_PREFERENCES: PreferencesInput = {
  displayName: null,
  cookingLevel: "beginner",
  meals: [
    { code: "breakfast", time: "07:30" },
    { code: "lunch", time: "12:30" },
    { code: "snack", time: "16:00" },
    { code: "dinner", time: "19:30" },
  ],
  dietTags: [],
  kcalTarget: null,
  proteinTargetG: null,
  equipment: ["stove", "oven", "microwave", "blender"],
  theme: "system",
  allergens: [],
  healthConsent: false,
};

/** Despensa de exemplo (slugs do catálogo): o bastante para sair prato completo e ainda faltar coisa em outros. */
export const GUEST_PANTRY = [
  "ovo",
  "leite",
  "manteiga",
  "iogurte-natural",
  "mucarela",
  "parmesao",
  "peito-de-frango",
  "carne-moida",
  "cebola",
  "alho",
  "tomate",
  "tomate-pelado",
  "cenoura",
  "batata",
  "limao",
  "banana",
  "espaguete",
  "feijao-carioca-cozido",
  "farinha-de-trigo",
  "aveia-em-flocos",
  "azeite",
  "pao-frances",
  "creme-de-leite",
  "macarrao-curto",
  "extrato-de-tomate",
  "ketchup",
  "mostarda",
  "farinha-de-rosca",
  "salsinha",
  "manjericao",
  "oregano",
  "paprica-defumada",
] as const;

/** Itens com validade perto, para o "Use logo" aparecer. */
const EXPIRES_IN: Partial<Record<string, number>> = { "peito-de-frango": 2, tomate: 3 };

export function guestExpiry(slug: string, now: Date): string | null {
  const days = EXPIRES_IN[slug];
  return days === undefined ? null : addDays(dateIn(TIMEZONE, now), days);
}
