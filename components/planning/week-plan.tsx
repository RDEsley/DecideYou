"use client";

import { CheckCircle2, Dices, Plus, ShoppingCart, Soup, Trash2, Wand2, X } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, useTransition } from "react";
import { fillWeekAction, planAction, shopWeekAction, type PlanCommand } from "@/app/(app)/plano/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses, ButtonLink } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { control } from "@/components/ui/control";
import { Labeled } from "@/components/ui/field";
import { IconButton } from "@/components/ui/icon-button";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { shortDay } from "@/lib/engine/datas";
import { MAX_SERVINGS, MIN_SERVINGS } from "@/lib/engine/porcoes";
import type { PlanEntry, RecipeOption } from "@/lib/planning/plan";
import type { MealCode } from "@/lib/preferences/options";
import { cn } from "@/lib/utils";

type Cell = { date: string; meal: MealCode };
type Message = { tone: "error" | "success" | "info"; text: string; link?: { href: string; label: string } };

export function WeekPlan({
  start,
  today,
  days,
  meals,
  entries,
  recipes,
}: {
  start: string;
  today: string;
  days: string[];
  meals: { code: MealCode; label: string }[];
  entries: PlanEntry[];
  recipes: RecipeOption[];
}) {
  const [cell, setCell] = useState<Cell | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [message, setMessage] = useState<Message | null>(null);
  const [busy, startTransition] = useTransition();
  const dialog = useRef<HTMLDialogElement>(null);
  const dragged = useRef<string | null>(null);
  useResetOnHide(setMessage, null);
  // A tela fica guardada ao sair: sem fechar, a janela reaparece aberta na volta.
  useLayoutEffect(() => {
    const el = dialog.current;
    return () => el?.close();
  }, []);

  const entryAt = (c: Cell) => entries.find((e) => e.date === c.date && e.meal === c.meal);
  const planned = entries.filter((e) => e.status === "planned" && e.date >= today && !e.leftoverOf);

  function run(action: () => Promise<Message | null>) {
    setMessage(null);
    startTransition(async () => {
      setMessage(await action());
    });
  }

  const send = (command: PlanCommand) => {
    dialog.current?.close();
    run(async () => {
      const r = await attempt(() => planAction(command));
      return r.ok ? null : { tone: "error", text: r.error };
    });
  };

  function open(c: Cell) {
    setCell(c);
    dialog.current?.showModal();
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:flex">
        <Button
          className="max-sm:px-2"
          disabled={busy || days[6]! < today}
          onClick={() =>
            run(async () => {
              const r = await attempt(() => fillWeekAction(start));
              if (!r.ok) return { tone: "error", text: r.error };
              return r.count
                ? { tone: "success", text: `${r.count} ${r.count > 1 ? "pratos escolhidos" : "prato escolhido"}.` }
                : {
                    tone: "info",
                    text: "Não achei o que preencher: a semana está cheia ou faltam receitas publicadas.",
                  };
            })
          }
        >
          <Wand2 className="h-5 w-5" aria-hidden /> Montar semana
        </Button>
        <Button
          variant="outline"
          className="max-sm:px-2"
          disabled={busy || !planned.length}
          onClick={() =>
            run(async () => {
              const r = await attempt(() => shopWeekAction(start));
              if (!r.ok) return { tone: "error", text: r.error };
              return {
                tone: "success",
                text: r.count
                  ? `${r.count} ${r.count > 1 ? "itens foram" : "item foi"} para a lista.`
                  : "Você já tem tudo em casa ou no carrinho.",
                link: { href: "/compras", label: "Abrir a lista" },
              };
            })
          }
        >
          <ShoppingCart className="h-5 w-5" aria-hidden /> Gerar compras
        </Button>
      </div>

      {message ? (
        <Alert tone={message.tone}>
          {message.text}{" "}
          {message.link ? (
            <Link href={message.link.href} className="font-bold underline underline-offset-4">
              {message.link.label}
            </Link>
          ) : null}
        </Alert>
      ) : null}

      <ol className={cn("grid gap-3 lg:grid-cols-7 lg:gap-2", busy && "opacity-60")} aria-busy={busy}>
        {days.map((date) => (
          <li
            key={date}
            className={cn(
              "rounded-card border-2 border-line p-3 lg:p-2",
              // No celular, dia que já passou sem nada planejado só ocuparia espaço.
              days.includes(today) && date < today && !entries.some((e) => e.date === date) && "max-lg:hidden",
              date === today ? "bg-surface-2" : "bg-surface",
            )}
          >
            <h2 className="mb-2 font-display font-extrabold">
              {shortDay(date)}
              {date === today ? <span className="ml-1 text-sm text-brand">hoje</span> : null}
            </h2>
            <ul className="space-y-2">
              {meals.map((m) => {
                const c = { date, meal: m.code };
                const key = `${date}:${m.code}`;
                const entry = entryAt(c);
                return (
                  <li
                    key={key}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setOver(key);
                    }}
                    onDragLeave={() => setOver(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setOver(null);
                      if (dragged.current) send({ type: "move", id: dragged.current, ...c });
                      dragged.current = null;
                    }}
                  >
                    <button
                      type="button"
                      disabled={busy}
                      draggable={Boolean(entry)}
                      onDragStart={() => {
                        dragged.current = entry?.id ?? null;
                      }}
                      onClick={() => open(c)}
                      className={cn(
                        "flex min-h-11 w-full items-center gap-2 rounded-xl border-2 px-3 py-1.5 text-left lg:min-h-14 lg:flex-col lg:items-start lg:justify-center lg:gap-0 lg:p-2",
                        entry
                          ? "border-line bg-bg hover:bg-surface-2"
                          : "border-dashed border-line/40 hover:border-line",
                        over === key && "outline-3 outline-accent",
                      )}
                    >
                      <span className="w-24 shrink-0 text-xs font-bold text-muted lg:w-auto">{m.label}</span>
                      {entry ? (
                        <span className="min-w-0">
                          <span
                            className={cn(
                              "block leading-tight font-bold break-words",
                              entry.status === "skipped" && "text-muted line-through",
                            )}
                          >
                            {entry.title}
                          </span>
                          <span className="flex flex-wrap items-center gap-1 text-xs text-muted">
                            {entry.status === "cooked" ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden /> feito ·{" "}
                              </>
                            ) : null}
                            {entry.leftoverOf ? "sobra · " : ""}
                            {entry.servings} {entry.servings > 1 ? "porções" : "porção"}
                          </span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-sm font-semibold">
                          <Plus className="h-4 w-4" aria-hidden /> Escolher
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
      <p className="hidden text-sm text-muted lg:block">
        Arraste um prato para mudar o dia. Se cair em outro, eles trocam.
      </p>

      <dialog
        ref={dialog}
        aria-labelledby="celula"
        onClose={() => setCell(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-card bg-surface p-0 text-ink cartoon backdrop:bg-black/50"
      >
        {cell ? (
          <CellEditor
            key={`${cell.date}:${cell.meal}:${entryAt(cell)?.id}`}
            cell={cell}
            entry={entryAt(cell)}
            days={days}
            meals={meals}
            recipes={recipes}
            send={send}
            close={() => dialog.current?.close()}
          />
        ) : null}
      </dialog>
    </div>
  );
}

function CellEditor({
  cell,
  entry,
  days,
  meals,
  recipes,
  send,
  close,
}: {
  cell: Cell;
  entry: PlanEntry | undefined;
  days: string[];
  meals: { code: MealCode; label: string }[];
  recipes: RecipeOption[];
  send: (c: PlanCommand) => void;
  close: () => void;
}) {
  const options = recipes.filter((r) => r.meals.includes(cell.meal));
  const [recipeId, setRecipeId] = useState(entry?.recipeId ?? options[0]?.id ?? "");
  const [servings, setServings] = useState(entry?.servings ?? 2);
  const [date, setDate] = useState(cell.date);
  const [meal, setMeal] = useState(cell.meal);
  const mealLabel = meals.find((m) => m.code === cell.meal)?.label;
  const changed = entry && (recipeId !== entry.recipeId || servings !== entry.servings);
  const moved = date !== cell.date || meal !== cell.meal;

  return (
    <div className="space-y-4 p-5">
      <div className="flex items-start justify-between gap-2">
        <h2 id="celula" className="font-display text-xl font-extrabold">
          {mealLabel} · {shortDay(cell.date)}
        </h2>
        <IconButton label="Fechar" onClick={close}>
          <X className="h-5 w-5" aria-hidden />
        </IconButton>
      </div>

      {entry ? (
        <Link
          href={`/receita/${entry.slug}${entry.leftoverOf ? "" : `?porcoes=${entry.servings}`}`}
          className={buttonClasses({ block: true })}
        >
          Abrir {entry.leftoverOf ? "receita" : "e cozinhar"}
        </Link>
      ) : (
        <Button block onClick={() => send({ type: "decide", ...cell })}>
          <Dices className="h-5 w-5" aria-hidden /> Decide pra mim
        </Button>
      )}

      {entry?.leftoverOf ? (
        <p className="text-muted">É a sobra de outro prato: já sai pronta das porções extras dele.</p>
      ) : options.length || entry ? (
        <>
          <Labeled label="Prato">
            <select value={recipeId} onChange={(e) => setRecipeId(e.target.value)} className={control}>
              {entry && !options.some((o) => o.id === entry.recipeId) ? (
                <option value={entry.recipeId}>{entry.title}</option>
              ) : null}
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title}
                </option>
              ))}
            </select>
          </Labeled>
          <Labeled label="Porções">
            <select value={servings} onChange={(e) => setServings(Number(e.target.value))} className={control}>
              {Array.from({ length: MAX_SERVINGS - MIN_SERVINGS + 1 }, (_, i) => (
                <option key={i}>{i + MIN_SERVINGS}</option>
              ))}
            </select>
          </Labeled>
          {entry ? (
            <Button
              variant="outline"
              block
              disabled={!changed}
              onClick={() =>
                send({
                  type: "update",
                  id: entry.id,
                  servings,
                  recipeId: recipeId === entry.recipeId ? undefined : recipeId,
                })
              }
            >
              Salvar mudanças
            </Button>
          ) : (
            <Button variant="outline" block onClick={() => send({ type: "add", ...cell, recipeId, servings })}>
              Colocar no plano
            </Button>
          )}
        </>
      ) : (
        <p className="text-muted">Nenhuma receita publicada para essa refeição ainda.</p>
      )}

      {entry ? (
        <>
          <fieldset className="grid grid-cols-2 gap-2 border-t-2 border-line/10 pt-3">
            <legend className="sr-only">Mover para</legend>
            <select aria-label="Dia" value={date} onChange={(e) => setDate(e.target.value)} className={control}>
              {days.map((d) => (
                <option key={d} value={d}>
                  {shortDay(d)}
                </option>
              ))}
            </select>
            <select
              aria-label="Refeição"
              value={meal}
              onChange={(e) => setMeal(e.target.value as MealCode)}
              className={control}
            >
              {meals.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.label}
                </option>
              ))}
            </select>
            <Button
              variant="outline"
              className="col-span-2"
              disabled={!moved}
              onClick={() => send({ type: "move", id: entry.id, date, meal })}
            >
              Mover
            </Button>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            {!entry.leftoverOf && entry.status === "planned" ? (
              <Button variant="ghost" size="sm" onClick={() => send({ type: "leftover", id: entry.id })}>
                <Soup className="h-4 w-4" aria-hidden /> Render o almoço seguinte
              </Button>
            ) : null}
            {entry.status !== "cooked" ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  send({ type: "status", id: entry.id, status: entry.status === "skipped" ? "planned" : "skipped" })
                }
              >
                {entry.status === "skipped" ? "Vou fazer, sim" : "Não vou fazer"}
              </Button>
            ) : null}
            <ConfirmButton
              label={`Tirar ${entry.title} do plano`}
              ask="Tirar mesmo?"
              icon={<Trash2 className="h-4 w-4" aria-hidden />}
              onConfirm={() => send({ type: "remove", id: entry.id })}
            >
              Tirar do plano
            </ConfirmButton>
          </div>
        </>
      ) : (
        <ButtonLink href={`/decidir?refeicao=${cell.meal}`} variant="ghost" size="sm" block>
          Ver sugestões nas cartas
        </ButtonLink>
      )}
    </div>
  );
}
