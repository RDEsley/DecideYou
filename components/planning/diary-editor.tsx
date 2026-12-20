"use client";

import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { addMealAction, removeMealAction } from "@/app/(app)/metas/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { labelOf, MEALS, type MealCode } from "@/lib/preferences/options";

type Entry = { id: string; meal: string; title: string; portions: number; kcal: number | null; protein: number | null };
const field = "min-h-12 w-full min-w-0 rounded-2xl border-2 border-line bg-bg px-3";
const FREE = "";

export function DiaryEditor({
  date,
  defaultMeal,
  entries,
  recipes,
}: {
  date: string;
  defaultMeal: MealCode;
  entries: Entry[];
  recipes: { id: string; title: string; kcal: number; protein: number }[];
}) {
  const [recipeId, setRecipeId] = useState(FREE);
  const [error, setError] = useState<string | null>(null);
  const [busy, start] = useTransition();

  function run(action: () => Promise<{ ok: true } | { ok: false; error: string }>, done?: () => void) {
    setError(null);
    start(async () => {
      try {
        const r = await action();
        if (r.ok) done?.();
        else setError(r.error);
      } catch {
        setError("Não consegui salvar. Confira a internet e tente de novo.");
      }
    });
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const num = (name: string) => (data.get(name) ? Number(data.get(name)) : null);
    const base = { date, meal: data.get("meal") };
    run(
      () =>
        addMealAction(
          recipeId
            ? { ...base, recipeId, portions: num("portions") }
            : { ...base, title: data.get("title"), kcal: num("kcal"), protein: num("protein") },
        ),
      () => {
        form.reset();
        setRecipeId(FREE);
      },
    );
  }

  return (
    <>
      {error ? <Alert tone="error">{error}</Alert> : null}
      {entries.length ? (
        <ul className="cartoon divide-y-2 divide-ink/10 rounded-card bg-surface px-4">
          {entries.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="font-bold break-words">{e.title}</p>
                <p className="text-sm text-muted">
                  {labelOf(MEALS, e.meal as MealCode)}
                  {e.portions !== 1 ? ` · ${String(e.portions).replace(".", ",")} porções` : ""}
                  {e.kcal != null ? ` · ${Math.round(e.kcal)} kcal` : ""}
                  {e.protein != null ? ` · ${Math.round(e.protein)} g de proteína` : ""}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Apagar ${e.title}`}
                disabled={busy}
                onClick={() => run(() => removeMealAction(e.id))}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-surface-2"
              >
                <Trash2 className="h-4 w-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-muted">Nada anotado neste dia.</p>
      )}

      <form onSubmit={submit} className="cartoon space-y-4 rounded-card bg-surface p-5">
        <h2 className="font-display text-xl font-extrabold">Anotar refeição</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 font-bold">
            Refeição
            <select name="meal" defaultValue={defaultMeal} className={field}>
              {MEALS.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 font-bold">
            O que comeu
            <select value={recipeId} onChange={(e) => setRecipeId(e.target.value)} className={field}>
              <option value={FREE}>Outra coisa (escrever)</option>
              {recipes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </label>
          {recipeId ? (
            <label className="grid gap-1 font-bold">
              Porções
              <input
                name="portions"
                type="number"
                inputMode="decimal"
                defaultValue={1}
                min={0.25}
                max={10}
                step={0.25}
                required
                className={field}
              />
            </label>
          ) : (
            <>
              <label className="grid gap-1 font-bold sm:col-span-2">
                Nome
                <input name="title" maxLength={80} required placeholder="Ex.: pão na chapa" className={field} />
              </label>
              <label className="grid gap-1 font-bold">
                Calorias (opcional)
                <input name="kcal" type="number" inputMode="numeric" min={0} max={5000} className={field} />
              </label>
              <label className="grid gap-1 font-bold">
                Proteína em g (opcional)
                <input name="protein" type="number" inputMode="numeric" min={0} max={400} className={field} />
              </label>
            </>
          )}
        </div>
        <Button type="submit" block disabled={busy}>
          {busy ? "Salvando…" : "Anotar"}
        </Button>
      </form>
    </>
  );
}
