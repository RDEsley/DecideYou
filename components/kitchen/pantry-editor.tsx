"use client";

import { ChevronDown, Search, Undo2 } from "lucide-react";
import Image from "next/image";
import { useMemo, useState, useTransition } from "react";
import { savePantryItemAction, savePantryItemsAction } from "@/app/(app)/despensa/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { control } from "@/components/ui/control";
import { expiryOf } from "@/lib/engine/validade";
import { useServerUpdate } from "@/lib/hooks/use-server-update";
import { cn } from "@/lib/utils";

export type PantryEntry = {
  id: string;
  name: string;
  section: string;
  basic: boolean;
  hasIt: boolean;
  alwaysHave: boolean;
  expiresOn: string | null;
  custom: boolean;
};

const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const inHouse = (i: PantryEntry) => i.hasIt || i.alwaysHave;

/** Gavetas em grade, só uma aberta por vez (ocupa a linha toda): cabe no celular sem rolagem longa. A busca abre todas. */
export function PantryEditor({
  entries,
  today,
}: {
  entries: PantryEntry[];
  /** AAAA-MM-DD no Brasil. */ today: string;
}) {
  const [items, setItems] = useState(entries);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** Como estavam os itens antes da última marcação em lote. */
  const [undo, setUndo] = useState<PantryEntry[] | null>(null);
  const [busy, start] = useTransition();
  // Compras guardadas ou "acabou" marcado no fim do preparo mudam a despensa fora daqui.
  useServerUpdate(entries, busy, (fresh) => {
    setItems(fresh);
    setUndo(null);
  });

  function save(next: PantryEntry, reset = false) {
    const before = items.find((i) => i.id === next.id);
    setItems((list) => list.map((i) => (i.id === next.id ? next : i)));
    setError(null);
    setUndo(null);
    start(async () => {
      const r = await attempt(() =>
        savePantryItemAction({
          ingredientId: next.id,
          hasIt: next.hasIt,
          alwaysHave: next.alwaysHave,
          expiresOn: next.expiresOn,
          reset,
        }),
      );
      if (!r.ok) {
        // Desfaz só este item: outros podem ter mudado enquanto salvava.
        if (before) setItems((list) => list.map((i) => (i.id === next.id ? before : i)));
        setError(r.error);
      }
    });
  }

  /** Grava vários de uma vez; se falhar, volta ao que era. */
  function saveMany(next: PantryEntry[], undoable: boolean) {
    if (!next.length) return;
    const ids = new Map(next.map((i) => [i.id, i]));
    const before = items.filter((i) => ids.has(i.id));
    const put = (from: Map<string, PantryEntry>) => setItems((list) => list.map((i) => from.get(i.id) ?? i));
    put(ids);
    setError(null);
    setUndo(undoable ? before : null);
    start(async () => {
      const r = await attempt(() =>
        savePantryItemsAction(
          next.map((i) => ({ ingredientId: i.id, hasIt: i.hasIt, alwaysHave: i.alwaysHave, expiresOn: i.expiresOn })),
        ),
      );
      if (r.ok) return;
      put(new Map(before.map((i) => [i.id, i])));
      setUndo(null);
      setError(r.error);
    });
  }

  /** Só mexe no que muda: quem já estava marcado mantém a validade. */
  function mark(list: PantryEntry[], on: boolean) {
    saveMany(
      list
        .filter((i) => inHouse(i) !== on)
        .map((i) => ({ ...i, hasIt: on && !i.basic, alwaysHave: on && i.basic, expiresOn: null, custom: true })),
      true,
    );
  }

  function toggle(i: PantryEntry) {
    const on = !inHouse(i);
    if (i.basic) save({ ...i, alwaysHave: on, hasIt: false, expiresOn: null, custom: !on }, on);
    else save({ ...i, hasIt: on, alwaysHave: false, expiresOn: null });
  }

  const q = fold(query.trim());
  const groups = useMemo(() => {
    const map = new Map<string, PantryEntry[]>();
    for (const i of items) {
      if (q && !fold(i.name).includes(q)) continue;
      const key = i.basic ? BASICS : i.section;
      map.set(key, [...(map.get(key) ?? []), i]);
    }
    return [...map.entries()].sort(([a], [b]) => (a === BASICS ? -1 : b === BASICS ? 1 : a.localeCompare(b, "pt-BR")));
  }, [items, q]);
  const visible = groups.flatMap(([, list]) => list);
  const count = items.filter(inHouse).length;
  const perishable = items.filter((i) => i.hasIt && !i.basic);
  const expired = perishable.filter((i) => expiryOf(i.expiresOn, today) === "expired").length;

  return (
    <div className="space-y-4">
      {!q && !perishable.length ? <Welcome /> : null}
      <div className="space-y-3">
        <label className="relative block">
          <span className="sr-only">Buscar ingrediente</span>
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ingrediente"
            className={cn(control, "pl-11!")}
          />
        </label>
        <div className="flex min-h-11 flex-wrap items-center gap-x-1 gap-y-2">
          <p className="mr-auto text-sm font-bold" aria-live="polite">
            {count} de {items.length} em casa
          </p>
          {undo ? (
            <Button variant="ghost" size="sm" disabled={busy} onClick={() => saveMany(undo, false)}>
              <Undo2 className="h-4 w-4" aria-hidden /> Desfazer
            </Button>
          ) : null}
          <div className="flex">
            <Button
              variant="ghost"
              size="sm"
              className="px-2!"
              disabled={busy || !visible.length}
              onClick={() => mark(visible, true)}
            >
              Marcar tudo
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="px-2!"
              disabled={busy || !visible.length}
              onClick={() => mark(visible, false)}
            >
              Desmarcar tudo
            </Button>
          </div>
        </div>
      </div>
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div className="grid [grid-auto-flow:dense] grid-cols-2 gap-3 md:grid-cols-3">
        {groups.map(([group, list]) => (
          <Drawer
            key={group}
            title={group}
            note={`${list.filter(inHouse).length} de ${list.length}`}
            open={Boolean(q) || open === group}
            onToggle={() => setOpen(open === group ? null : group)}
          >
            {group === BASICS ? (
              <p className="mb-3 text-sm text-muted">Contam como “sempre tenho”. Desmarque o que acabou.</p>
            ) : null}
            <button
              type="button"
              disabled={busy}
              onClick={() => mark(list, !list.every(inHouse))}
              className="mb-2 min-h-11 font-display text-sm font-bold text-brand underline underline-offset-4"
            >
              {list.every(inHouse) ? "Desmarcar" : "Marcar"} {list.length === 1 ? "este" : `estes ${list.length}`}
            </button>
            <ul className="flex flex-wrap gap-2">
              {list.map((i) => (
                <li key={i.id}>
                  <Chip on={inHouse(i)} onClick={() => toggle(i)} className="px-3 text-sm">
                    {i.name}
                  </Chip>
                </li>
              ))}
            </ul>
          </Drawer>
        ))}

        {perishable.length && !q ? (
          <Drawer
            title="Validade"
            note={expired ? `${expired} ${expired > 1 ? "vencidos" : "vencido"}` : "opcional"}
            open={open === EXPIRY}
            onToggle={() => setOpen(open === EXPIRY ? null : EXPIRY)}
          >
            <p className="mb-3 text-sm text-muted">O que vence antes ganha preferência nas sugestões.</p>
            <ul className="space-y-2">
              {perishable.map((i) => (
                <li key={i.id}>
                  <label className="flex items-center justify-between gap-3 font-semibold">
                    <span className="min-w-0">
                      <span className="block truncate">{i.name}</span>
                      {expiryOf(i.expiresOn, today) ? (
                        <span
                          className={cn(
                            "block text-sm font-bold",
                            expiryOf(i.expiresOn, today) === "expired" ? "text-danger" : "text-muted",
                          )}
                        >
                          {expiryOf(i.expiresOn, today) === "expired" ? "Passou da validade" : "Vence logo"}
                        </span>
                      ) : null}
                    </span>
                    <ExpiryInput value={i.expiresOn} onSave={(expiresOn) => save({ ...i, expiresOn })} />
                  </label>
                </li>
              ))}
            </ul>
          </Drawer>
        ) : null}
      </div>

      {!groups.length ? <p className="text-center text-muted">Nenhum ingrediente com esse nome.</p> : null}
    </div>
  );
}

/** Despensa ainda sem nada marcado além dos básicos. */
function Welcome() {
  return (
    <div className="flex items-center gap-4 overflow-hidden rounded-card bg-surface cartoon">
      <Image
        src="/images/marca/empty-pantry.webp"
        alt=""
        width={112}
        height={112}
        className="h-28 w-28 shrink-0 object-cover"
      />
      <p className="py-3 pr-4">
        <strong className="block font-display text-lg leading-tight font-extrabold">Por enquanto, só o básico</strong>
        <span className="text-muted">Abra uma gaveta e marque o que você tem.</span>
      </p>
    </div>
  );
}

const BASICS = "Básicos da casa";
const EXPIRY = "validade";

function Drawer({
  title,
  note,
  open,
  onToggle,
  children,
}: {
  title: string;
  note: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("rounded-card bg-surface cartoon", open && "col-span-full")}>
      <h2>
        <button
          type="button"
          aria-expanded={open}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center gap-2 rounded-card px-3 text-left font-display font-extrabold sm:px-4"
        >
          <span className="min-w-0 flex-1 leading-tight">
            {title}
            <span className="block text-sm font-bold text-muted">{note}</span>
          </span>
          <ChevronDown className={cn("h-5 w-5 shrink-0 transition-transform", open && "rotate-180")} aria-hidden />
        </button>
      </h2>
      {open ? <div className="px-4 pb-4">{children}</div> : null}
    </section>
  );
}

/** Ano com dedo a mais ou a menos não é validade de comida. */
const plausible = (date: string) => date >= "2000" && date < "2100";

/** O navegador avisa a cada número digitado ("0002-12-23"): só grava data completa, e só apaga ao sair do campo. */
function ExpiryInput({ value, onSave }: { value: string | null; onSave: (date: string | null) => void }) {
  const [draft, setDraft] = useState(value ?? "");
  useServerUpdate(value, false, (fresh) => setDraft(fresh ?? ""));
  return (
    <input
      type="date"
      value={draft}
      onChange={(e) => {
        const next = e.target.value;
        setDraft(next);
        if (plausible(next) && next !== value) onSave(next);
      }}
      onBlur={(e) => {
        if (!e.target.value && !e.target.validity.badInput && value) onSave(null);
        else if (e.target.value && !plausible(e.target.value)) setDraft(value ?? "");
      }}
      className={cn(control, "w-auto! shrink-0 px-3")}
    />
  );
}
