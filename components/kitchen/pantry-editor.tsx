"use client";

import { Check, Search } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import { savePantryItemAction } from "@/app/(app)/despensa/actions";
import { Alert } from "@/components/ui/alert";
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

export function PantryEditor({ entries }: { entries: PantryEntry[] }) {
  const [items, setItems] = useState(entries);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [, start] = useTransition();

  function save(next: PantryEntry, reset = false) {
    const before = items.find((i) => i.id === next.id);
    setItems((list) => list.map((i) => (i.id === next.id ? next : i)));
    setError(null);
    start(async () => {
      const r = await savePantryItemAction({
        ingredientId: next.id,
        hasIt: next.hasIt,
        alwaysHave: next.alwaysHave,
        expiresOn: next.expiresOn,
        reset,
      });
      if (!r.ok) {
        // Desfaz só este item: outros podem ter mudado enquanto salvava.
        if (before) setItems((list) => list.map((i) => (i.id === next.id ? before : i)));
        setError(r.error);
      }
    });
  }

  const q = fold(query.trim());
  const visible = q ? items.filter((i) => fold(i.name).includes(q)) : items;
  const basics = visible.filter((i) => i.basic);
  const sections = useMemo(() => {
    const map = new Map<string, PantryEntry[]>();
    for (const i of visible.filter((x) => !x.basic)) map.set(i.section, [...(map.get(i.section) ?? []), i]);
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b, "pt-BR"));
  }, [visible]);
  const count = items.filter((i) => i.hasIt || i.alwaysHave).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex-1">
          <span className="sr-only">Buscar ingrediente</span>
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ingrediente"
            className="min-h-12 w-full rounded-2xl border-2 border-ink bg-surface pr-3 pl-10"
          />
        </label>
        <p className="font-bold" aria-live="polite">
          {count} {count === 1 ? "item" : "itens"} em casa
        </p>
      </div>
      {error ? <Alert tone="error">{error}</Alert> : null}

      {basics.length ? (
        <section className="cartoon rounded-card bg-surface p-5" aria-labelledby="basicos">
          <h2 id="basicos" className="font-display text-xl font-extrabold">
            Básicos da casa
          </h2>
          <p className="mb-3 text-sm text-muted">Contam como “sempre tenho”. Desmarque o que acabou.</p>
          <ul className="flex flex-wrap gap-2">
            {basics.map((i) => (
              <li key={i.id}>
                <Toggle
                  on={i.alwaysHave || i.hasIt}
                  label={i.name}
                  onClick={() => {
                    const on = !(i.alwaysHave || i.hasIt);
                    save({ ...i, alwaysHave: on, hasIt: false, expiresOn: null, custom: !on }, on);
                  }}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {sections.map(([section, list]) => (
        <section key={section} className="cartoon rounded-card bg-surface p-5" aria-label={section}>
          <h2 className="mb-3 font-display text-xl font-extrabold">{section}</h2>
          <ul className="space-y-2">
            {list.map((i) => {
              const on = i.hasIt || i.alwaysHave;
              return (
                <li key={i.id} className="flex flex-wrap items-center gap-3">
                  <Toggle
                    on={on}
                    label={i.name}
                    onClick={() => save({ ...i, hasIt: !on, alwaysHave: false, expiresOn: null })}
                  />
                  {on && !i.alwaysHave ? (
                    <label className="flex items-center gap-2 text-sm">
                      <span className="text-muted">Vence em</span>
                      <input
                        type="date"
                        value={i.expiresOn ?? ""}
                        onChange={(e) => save({ ...i, expiresOn: e.target.value || null })}
                        className="min-h-11 rounded-xl border-2 border-ink bg-surface px-2"
                      />
                    </label>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {!visible.length ? <p className="text-center text-muted">Nenhum ingrediente com esse nome.</p> : null}
    </div>
  );
}

function Toggle({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink px-4 font-bold",
        on ? "bg-secondary text-bg" : "bg-surface hover:bg-surface-2",
      )}
    >
      {on ? <Check className="h-4 w-4" aria-hidden /> : null}
      {label}
    </button>
  );
}
