"use client";

import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { addMealAction, removeMealAction } from "@/app/(app)/metas/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { control } from "@/components/ui/control";
import { Labeled } from "@/components/ui/field";
import { labelOf, MEALS, type MealCode } from "@/lib/preferences/options";

type Entry = { id: string; meal: string; title: string; portions: number; kcal: number | null; protein: number | null };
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
      const r = await attempt(action);
      if (r.ok) done?.();
      else setError(r.error);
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
        <ul className="divide-y-2 divide-ink/10 rounded-card bg-surface px-4 cartoon">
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
              <ConfirmButton
                label={`Apagar ${e.title}`}
                ask="Apagar?"
                disabled={busy}
                icon={<Trash2 className="h-4 w-4" aria-hidden />}
                onConfirm={() => run(() => removeMealAction(e.id))}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-muted">Nada anotado neste dia.</p>
      )}

      <form onSubmit={submit} className="space-y-4 rounded-card bg-surface p-5 cartoon">
        <h2 className="font-display text-xl font-extrabold">Anotar refeição</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Labeled label="Refeição">
            <select name="meal" defaultValue={defaultMeal} className={control}>
              {MEALS.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.label}
                </option>
              ))}
            </select>
          </Labeled>
          <Labeled label="O que comeu">
            <select value={recipeId} onChange={(e) => setRecipeId(e.target.value)} className={control}>
              <option value={FREE}>Outra coisa (escrever)</option>
              {recipes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          </Labeled>
          {recipeId ? (
            <Labeled label="Porções">
              <input
                name="portions"
                type="number"
                inputMode="decimal"
                defaultValue={1}
                min={0.25}
                max={10}
                step={0.25}
                required
                className={control}
              />
            </Labeled>
          ) : (
            <>
              <Labeled label="Nome" className="sm:col-span-2">
                <input name="title" maxLength={80} required placeholder="Ex.: pão na chapa" className={control} />
              </Labeled>
              <Labeled label="Calorias (opcional)">
                <input name="kcal" type="number" inputMode="numeric" min={0} max={5000} className={control} />
              </Labeled>
              <Labeled label="Proteína em g (opcional)">
                <input name="protein" type="number" inputMode="numeric" min={0} max={400} className={control} />
              </Labeled>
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
