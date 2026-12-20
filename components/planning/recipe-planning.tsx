"use client";

import { CalendarPlus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { addRecipeItemsAction } from "@/app/(app)/compras/actions";
import { planAction } from "@/app/(app)/plano/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { addDays, dateIn, shortDay, TIMEZONE } from "@/lib/engine/datas";
import { MEALS, type MealCode } from "@/lib/preferences/options";

type Message = { tone: "error" | "success"; text: string; href?: string };
const field = "min-h-12 rounded-2xl border-2 border-line bg-bg px-3";

/** "Adicionar faltantes à lista" e "Planejar", na página da receita. */
export function RecipePlanning({
  recipeId,
  servings,
  mealTypes,
  toBuy,
}: {
  recipeId: string;
  servings: number;
  mealTypes: string[];
  toBuy: { lineId: string; toId: string | null }[];
}) {
  const [days, setDays] = useState<string[] | null>(null);
  const [message, setMessage] = useState<Message | null>(null);
  const [busy, start] = useTransition();
  const meals = MEALS.filter((m) => mealTypes.includes(m.code));

  function run(action: () => Promise<Message>) {
    setMessage(null);
    start(async () => {
      try {
        setMessage(await action());
      } catch {
        setMessage({ tone: "error", text: "Não consegui salvar. Confira a internet e tente de novo." });
      }
    });
  }

  return (
    <div className="space-y-3">
      <div className="grid auto-cols-fr grid-flow-col gap-3 sm:flex">
        {toBuy.length ? (
          <Button
            variant="outline"
            className="max-sm:px-2"
            disabled={busy}
            onClick={() =>
              run(async () => {
                const r = await addRecipeItemsAction({ recipeId, servings, lines: toBuy });
                if (!r.ok) return { tone: "error", text: r.error };
                const n = r.count ?? 0;
                if (!n) return { tone: "success", text: "Nada a comprar: suas trocas já estão em casa." };
                return {
                  tone: "success",
                  text: `${n} ${n > 1 ? "itens foram" : "item foi"} para a lista.`,
                  href: "/compras",
                };
              })
            }
          >
            <ShoppingCart className="h-5 w-5" aria-hidden /> Pôr {toBuy.length} na lista
          </Button>
        ) : null}
        <Button
          variant="outline"
          className="max-sm:px-2"
          aria-expanded={days !== null}
          onClick={() => {
            const today = dateIn(TIMEZONE, new Date());
            setDays(days ? null : Array.from({ length: 14 }, (_, i) => addDays(today, i)));
          }}
        >
          <CalendarPlus className="h-5 w-5" aria-hidden /> Planejar
        </Button>
      </div>

      {days ? (
        <form
          className="cartoon flex flex-wrap items-end gap-3 rounded-card bg-surface p-4"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const date = String(data.get("date"));
            const meal = String(data.get("meal")) as MealCode;
            run(async () => {
              const r = await planAction({ type: "add", date, meal, recipeId, servings });
              if (!r.ok) return { tone: "error", text: r.error };
              setDays(null);
              return { tone: "success", text: "Está no plano.", href: `/plano?semana=${date}` };
            });
          }}
        >
          <label className="grid gap-1 font-bold">
            Dia
            <select name="date" className={field}>
              {days.map((d) => (
                <option key={d} value={d}>
                  {shortDay(d)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 font-bold">
            Refeição
            <select name="meal" className={field}>
              {meals.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit" disabled={busy}>
            Planejar {servings} {servings > 1 ? "porções" : "porção"}
          </Button>
        </form>
      ) : null}

      {message ? (
        <Alert tone={message.tone}>
          {message.text}{" "}
          {message.href ? (
            <Link href={message.href} className="font-bold underline underline-offset-4">
              Abrir
            </Link>
          ) : null}
        </Alert>
      ) : null}
    </div>
  );
}
