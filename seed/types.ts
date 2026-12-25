/**
 * Formato do seed do catálogo. Ingredientes e técnicas são referenciados por slug.
 * Receitas do seed são rascunhos escritos do zero: entram "em revisão" e só são
 * publicadas depois que uma pessoa cozinhar, ajustar e marcar como testada (seção 9.1).
 */
import type { Unit } from "@/lib/engine/porcoes";

export type SeedIngredient = {
  slug: string;
  name: string;
  namePlural?: string;
  synonyms?: string[];
  category: string;
  marketSection: string;
  basic?: boolean;
  defaultUnit?: Unit;
  densityGPerMl?: number;
  unitWeightG?: number;
  allergens?: string[];
  diet?: string[];
  /** Por 100 g: kcal, proteína, carboidrato, gordura, fibra, sódio (mg). Valores aproximados. */
  n?: [number, number, number, number, number, number];
  /** Número do alimento na TACO (4ª ed.), quando `n` veio de lá. Sem ele, o valor é aproximado. */
  taco?: number;
  state?: "cru" | "cozido" | "pronto";
};

export type SeedTechnique = { slug: string; title: string; body: string; level?: 1 | 2 | 3 };

type Importance = "essential" | "important" | "optional";
type Role =
  | "base"
  | "fat"
  | "aromatic"
  | "acid"
  | "binder"
  | "leavening"
  | "liquid"
  | "protein"
  | "seasoning"
  | "garnish"
  | "sweetener";

export type SeedRecipeIngredient = {
  i: string;
  qty: number | null;
  unit: Unit;
  g: number | null;
  imp: Importance;
  role: Role;
  prep?: string;
  scales?: boolean;
};

export type SeedStep = {
  text: string;
  cooking?: boolean;
  cue?: string;
  timer?: number;
  technique?: string;
  warning?: string;
  mistake?: string;
  /** Slugs da lista. Se o ingrediente aparece em dois grupos, `slug#2` aponta para a segunda linha. */
  uses?: string[];
};

export type SeedRecipe = {
  slug: string;
  title: string;
  subtitle?: string;
  tier: "classic" | "simple_special";
  origin?: string;
  whyGood: string;
  meals: ("breakfast" | "lunch" | "snack" | "dinner" | "supper")[];
  cuisine?: string;
  difficulty: 1 | 2 | 3;
  activeMin: number;
  totalMin: number;
  servings: number;
  cost: 1 | 2 | 3;
  moods: ("comfort" | "light" | "impress" | "quick" | "meal_prep")[];
  equipment: string[];
  utensils: string[];
  imageAlt: string;
  groups: { title: string; items: SeedRecipeIngredient[] }[];
  seasonings: { i?: string; label: string; why: string; upgrade?: boolean }[];
  variations: string[];
  /** Modo Já cozinho: curto, sem repetir o básico. */
  steps: SeedStep[];
  /** Modo Iniciante: todos os passos, do corte ao prato. */
  beginner: SeedStep[];
  plating: string;
  leftovers: string;
  storage: string;
  safety?: string;
  pairings: { kind: "side" | "drink" | "dessert"; recipe?: string; text?: string }[];
};
