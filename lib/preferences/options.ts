/**
 * Catálogo das opções de perfil. Códigos estáveis (em inglês, vão para o banco)
 * e rótulos em pt-BR (só na interface).
 */

export const COOKING_LEVELS = [
  { code: "beginner", label: "Nunca cozinhei", hint: "Passo a passo bem explicado, sem jargão." },
  { code: "intermediate", label: "Me viro", hint: "Explico o essencial e pulo o óbvio." },
  { code: "advanced", label: "Cozinho bem", hint: "Receita direta, do jeito que chef gosta." },
] as const;
export type CookingLevel = (typeof COOKING_LEVELS)[number]["code"];

/** Nível define a densidade padrão de leitura das receitas. */
export function densityForLevel(level: CookingLevel): "beginner" | "expert" {
  return level === "advanced" ? "expert" : "beginner";
}

export const MEALS = [
  { code: "breakfast", label: "Café da manhã", defaultTime: "07:30" },
  { code: "lunch", label: "Almoço", defaultTime: "12:30" },
  { code: "snack", label: "Lanche da tarde", defaultTime: "16:00" },
  { code: "dinner", label: "Jantar", defaultTime: "19:30" },
  { code: "supper", label: "Ceia", defaultTime: "22:00" },
] as const;
export type MealCode = (typeof MEALS)[number]["code"];

export const DIETS = [
  { code: "vegetarian", label: "Vegetariano" },
  { code: "vegan", label: "Vegano" },
  { code: "lactose_free", label: "Sem lactose" },
  { code: "gluten_free", label: "Sem glúten" },
  { code: "low_carb", label: "Low carb" },
  { code: "high_protein", label: "Mais proteína" },
] as const;
export type DietCode = (typeof DIETS)[number]["code"];

/** Alérgenos de declaração obrigatória (RDC 26/2015 da Anvisa), agrupados de forma simples. */
export const ALLERGENS = [
  { code: "milk", label: "Leite" },
  { code: "egg", label: "Ovo" },
  { code: "wheat_gluten", label: "Trigo / glúten" },
  { code: "peanut", label: "Amendoim" },
  { code: "tree_nuts", label: "Castanhas e nozes" },
  { code: "soy", label: "Soja" },
  { code: "fish", label: "Peixe" },
  { code: "shellfish", label: "Crustáceos e frutos do mar" },
  { code: "sesame", label: "Gergelim" },
] as const;
export type AllergenCode = (typeof ALLERGENS)[number]["code"];

export const EQUIPMENT = [
  { code: "stove", label: "Fogão" },
  { code: "oven", label: "Forno" },
  { code: "airfryer", label: "Airfryer" },
  { code: "microwave", label: "Micro-ondas" },
  { code: "blender", label: "Liquidificador" },
  { code: "pressure_cooker", label: "Panela de pressão" },
  { code: "hand_mixer", label: "Mixer" },
] as const;
export type EquipmentCode = (typeof EQUIPMENT)[number]["code"];

export const THEMES = [
  { code: "system", label: "Igual ao aparelho" },
  { code: "light", label: "Claro" },
  { code: "dark", label: "Escuro" },
] as const;

export const codes = <T extends readonly { code: string }[]>(list: T) =>
  list.map((o) => o.code) as unknown as [T[number]["code"], ...T[number]["code"][]];

export function labelOf(list: readonly { code: string; label: string }[], code: string): string {
  return list.find((o) => o.code === code)?.label ?? code;
}
