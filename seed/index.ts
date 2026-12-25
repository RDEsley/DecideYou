import { linesOf, withSetup } from "./escrita";
import { INGREDIENTS } from "./ingredientes";
import { ALMOCO } from "./receitas-almoco";
import { CAFE } from "./receitas-cafe";
import { CLASSICOS } from "./receitas-classicos";
import { PAES } from "./receitas-paes";
import { DOCES } from "./receitas-doces";
import { JANTAR } from "./receitas-jantar";
import { LANCHE } from "./receitas-lanche";
import { MASSAS } from "./receitas-massas";
import { RECIPES_1 } from "./receitas-1";
import { RECIPES_2 } from "./receitas-2";
import { SUBSTITUTIONS as SUBSTITUTIONS_1 } from "./substituicoes";
import { SUBSTITUTIONS_2 } from "./substituicoes-2";
import { SUBSTITUTIONS_3 } from "./substituicoes-3";
import { TECHNIQUES as TECHNIQUES_1 } from "./tecnicas";
import { TECHNIQUES_2 } from "./tecnicas-2";
import { TECHNIQUES_3 } from "./tecnicas-3";
import type { SeedRecipe } from "./types";

export { INGREDIENTS };
export const TECHNIQUES = [...TECHNIQUES_1, ...TECHNIQUES_2, ...TECHNIQUES_3];
export const SUBSTITUTIONS = [...SUBSTITUTIONS_1, ...SUBSTITUTIONS_2, ...SUBSTITUTIONS_3];
const WRITTEN: SeedRecipe[] = [
  ...RECIPES_1,
  ...RECIPES_2,
  ...CAFE,
  ...ALMOCO,
  ...LANCHE,
  ...JANTAR,
  ...DOCES,
  ...MASSAS,
  ...CLASSICOS,
  ...PAES,
];
export const RECIPES = WRITTEN.map(withSetup);

/** Menos que isso, o Modo Iniciante está pulando etapa. */
const MIN_BEGINNER_STEPS = 6;

/** Confere a integridade do seed (referências e regras mínimas). Lista de problemas; vazia = ok. */
export function validateSeed(): string[] {
  const problems: string[] = [];
  const ing = new Set(INGREDIENTS.map((i) => i.slug));
  const tech = new Set(TECHNIQUES.map((t) => t.slug));
  const rec = new Set(RECIPES.map((r) => r.slug));
  const dup = (list: string[], what: string) => {
    const seen = new Set<string>();
    for (const s of list) {
      if (seen.has(s)) problems.push(`${what} duplicado: ${s}`);
      seen.add(s);
    }
  };
  dup(
    INGREDIENTS.map((i) => i.slug),
    "ingrediente",
  );
  dup(
    RECIPES.map((r) => r.slug),
    "receita",
  );

  for (const r of RECIPES) {
    const used = new Set(r.groups.flatMap((g) => g.items.map((x) => x.i)));
    for (const slug of used) if (!ing.has(slug)) problems.push(`${r.slug}: ingrediente inexistente ${slug}`);
    for (const s of r.seasonings) if (s.i && !used.has(s.i)) problems.push(`${r.slug}: tempero fora da lista ${s.i}`);
    const keys = new Set(linesOf(r).map((l) => l.key));
    for (const mode of ["steps", "beginner"] as const)
      r[mode].forEach((s, idx) => {
        const where = `${r.slug}: ${mode} ${idx + 1}`;
        if (s.technique && !tech.has(s.technique)) problems.push(`${where} com técnica inexistente ${s.technique}`);
        if (s.cooking && !s.cue) problems.push(`${where} sem sinal de ponto`);
        for (const u of s.uses ?? []) if (!keys.has(u)) problems.push(`${where} usa ${u} fora da lista`);
      });
    if (r.beginner.length < MIN_BEGINNER_STEPS || r.beginner.length <= r.steps.length)
      problems.push(`${r.slug}: Modo Iniciante curto demais (${r.beginner.length} passos)`);
    // Fora o "separe tudo", cada ingrediente precisa entrar em algum passo.
    const cited = new Set(r.beginner.slice(1).flatMap((s) => (s.uses ?? []).map((u) => u.split("#")[0]!)));
    for (const slug of used) if (!cited.has(slug)) problems.push(`${r.slug}: ${slug} não entra em nenhum passo`);
    for (const p of r.pairings)
      if (p.recipe && !rec.has(p.recipe)) problems.push(`${r.slug}: par inexistente ${p.recipe}`);
    if (!r.steps.some((s) => s.technique)) problems.push(`${r.slug}: nenhuma técnica`);
    if (r.seasonings.length < 2) problems.push(`${r.slug}: menos de 2 temperos`);
    for (const g of r.groups)
      for (const x of g.items)
        if (x.unit !== "a_gosto" && x.unit !== "pitada" && x.g == null) problems.push(`${r.slug}: ${x.i} sem gramas`);
  }
  dup(
    TECHNIQUES.map((t) => t.slug),
    "técnica",
  );
  dup(
    SUBSTITUTIONS.map((s) => `${s.from} → ${s.to} (${s.role ?? "geral"})`),
    "troca",
  );
  for (const s of SUBSTITUTIONS) {
    if (!ing.has(s.from) || !ing.has(s.to)) problems.push(`troca com ingrediente inexistente: ${s.from} → ${s.to}`);
    if (s.from === s.to) problems.push(`troca para si mesmo: ${s.from}`);
  }
  return problems;
}
