"use client";

import { Check, ChevronDown, Search, Undo2 } from "lucide-react";
import Image from "next/image";
import { useMemo, useState, useTransition } from "react";
import { savePantryItemAction, savePantryItemsAction } from "@/app/(app)/despensa/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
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
export function PantryEditor({ entries }: { entries: PantryEntry[] }) {
  const [items, setItems] = useState(entries);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** Como estavam os itens antes da última marcação em lote. */
  const [undo, setUndo] = useState<PantryEntry[] | null>(null);
  const [busy, start] = useTransition();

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
            className="min-h-12 w-full rounded-2xl border-2 border-line bg-surface pr-3 pl-10"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <p className="mr-auto text-sm font-bold" aria-live="polite">
            {count} de {items.length} em casa
          </p>
          {undo ? (
            <Button variant="ghost" size="sm" disabled={busy} onClick={() => saveMany(undo, false)}>
              <Undo2 className="h-4 w-4" aria-hidden /> Desfazer
            </Button>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" disabled={busy || !visible.length} onClick={() => mark(visible, true)}>
            Selecionar tudo
          </Button>
          <Button variant="outline" size="sm" disabled={busy || !visible.length} onClick={() => mark(visible, false)}>
            Desmarcar tudo
          </Button>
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
              {list.every(inHouse) ? "Desmarcar" : "Selecionar"} {list.length === 1 ? "este" : `estes ${list.length}`}
            </button>
            <ul className="flex flex-wrap gap-2">
              {list.map((i) => (
                <li key={i.id}>
                  <Toggle on={inHouse(i)} label={i.name} onClick={() => toggle(i)} />
                </li>
              ))}
            </ul>
          </Drawer>
        ))}

        {perishable.length && !q ? (
          <Drawer
            title="Validade"
            note="opcional"
            open={open === EXPIRY}
            onToggle={() => setOpen(open === EXPIRY ? null : EXPIRY)}
          >
            <p className="mb-3 text-sm text-muted">O que vence antes ganha preferência nas sugestões.</p>
            <ul className="space-y-2">
              {perishable.map((i) => (
                <li key={i.id}>
                  <label className="flex items-center justify-between gap-3 font-semibold">
                    <span className="min-w-0 truncate">{i.name}</span>
                    <input
                      type="date"
                      value={i.expiresOn ?? ""}
                      onChange={(e) => save({ ...i, expiresOn: e.target.value || null })}
                      className="min-h-11 shrink-0 rounded-xl border-2 border-line bg-surface px-2 text-sm"
                    />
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
    <div className="cartoon flex items-center gap-4 overflow-hidden rounded-card bg-surface">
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
    <section className={cn("cartoon rounded-card bg-surface", open && "col-span-full")}>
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

function Toggle({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-line px-3 text-sm font-bold",
        on ? "bg-secondary text-bg" : "bg-surface hover:bg-surface-2",
      )}
    >
      {on ? <Check className="h-4 w-4" aria-hidden /> : null}
      {label}
    </button>
  );
}
