"use client";

import { CalendarPlus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { addRecipeItemsAction } from "@/app/(app)/compras/actions";
import { planAction } from "@/app/(app)/plano/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { control } from "@/components/ui/control";
import { Labeled } from "@/components/ui/field";
import { addDays, dateIn, shortDay, TIMEZONE } from "@/lib/engine/datas";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { MEALS, type MealCode } from "@/lib/preferences/options";

type Message = { tone: "error" | "success"; text: string; href?: string };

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
  useResetOnHide(setMessage, null);
  useResetOnHide(setDays, null);
  const meals = MEALS.filter((m) => mealTypes.includes(m.code));

  function run(action: () => Promise<Message>) {
    setMessage(null);
    start(async () => {
      setMessage(await action());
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
                const r = await attempt(() => addRecipeItemsAction({ recipeId, servings, lines: toBuy }));
                if (!r.ok) return { tone: "error", text: r.error };
                const n = ("count" in r && r.count) || 0;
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
          className="grid items-end gap-3 rounded-card bg-surface p-4 cartoon sm:grid-cols-[1fr_1fr_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const date = String(data.get("date"));
            const meal = String(data.get("meal")) as MealCode;
            run(async () => {
              const r = await attempt(() => planAction({ type: "add", date, meal, recipeId, servings }));
              if (!r.ok) return { tone: "error", text: r.error };
              setDays(null);
              return { tone: "success", text: "Está no plano.", href: `/plano?semana=${date}` };
            });
          }}
        >
          <Labeled label="Dia">
            <select name="date" className={control}>
              {days.map((d) => (
                <option key={d} value={d}>
                  {shortDay(d)}
                </option>
              ))}
            </select>
          </Labeled>
          <Labeled label="Refeição">
            <select name="meal" className={control}>
              {meals.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.label}
                </option>
              ))}
            </select>
          </Labeled>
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
