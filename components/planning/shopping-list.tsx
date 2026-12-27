"use client";

import { ArrowDown, ArrowUp, Check, Plus, Refrigerator, Settings2, Share2, Trash2 } from "lucide-react";
import { useEffect, useState, useSyncExternalStore, useTransition } from "react";
import {
  addItemAction,
  moveItemAction,
  orderSectionsAction,
  removeItemsAction,
  renameSectionAction,
  storeBoughtAction,
} from "@/app/(app)/compras/actions";
import { savePages } from "@/components/pwa/pwa";
import { attempt, OFFLINE } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { Button, ButtonLink } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { control } from "@/components/ui/control";
import { EmptyState } from "@/components/ui/empty-state";
import { IconButton } from "@/components/ui/icon-button";
import { shareText, type ShoppingLine, type ShoppingSection } from "@/lib/engine/compras";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { flushChecks, queueChecks, readChecks } from "@/lib/planning/check-queue";
import { cn } from "@/lib/utils";

type Message = { tone: "error" | "success" | "info"; text: string };
const noop = () => () => {};

export function ShoppingList({
  userId,
  sections: saved,
  titles,
}: {
  userId: string;
  sections: ShoppingSection[];
  titles: Record<string, string>;
}) {
  // Marcações que ainda não chegaram ao servidor (a página pode ter aberto sem internet).
  // Lê uma vez só: depois de enviadas elas saem da fila, mas a tela ainda precisa mostrá-las.
  const [readPending] = useState(() => {
    let first: string | undefined;
    return () => (first ??= JSON.stringify(readChecks(userId)));
  });
  const pending = useSyncExternalStore(noop, readPending, () => "{}");
  const [local, setLocal] = useState<Record<string, boolean>>({});
  const [organizing, setOrganizing] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);
  const [text, setText] = useState("");
  const [busy, start] = useTransition();
  useResetOnHide(setMessage, null);

  const overlay: Record<string, boolean> = { ...(JSON.parse(pending) as Record<string, boolean>), ...local };
  const sections = saved.map((s) => ({
    ...s,
    lines: s.lines.map((l) => ({ ...l, checked: overlay[l.ids[0]!] ?? l.checked })),
  }));
  const lines = sections.flatMap((s) => s.lines);
  const bought = lines.filter((l) => l.checked).length;

  async function toggle(line: ShoppingLine) {
    const checked = !line.checked;
    setLocal((m) => ({ ...m, ...Object.fromEntries(line.ids.map((id) => [id, checked])) }));
    queueChecks(userId, line.ids, checked);
    const synced = await flushChecks(userId);
    setMessage(synced ? null : { tone: "info", text: "Sem conexão: suas marcações estão guardadas neste aparelho." });
    if (synced) void savePages(["/compras"]);
  }

  // A internet voltou: envia e tira o aviso.
  useEffect(() => {
    const retry = () =>
      void flushChecks(userId).then((synced) => {
        if (!synced) return;
        setMessage((m) => (m?.tone === "info" ? null : m));
        void savePages(["/compras"]);
      });
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [userId]);

  /** Roda uma ação do servidor e mostra o erro, se houver. */
  function run(action: () => Promise<{ ok: boolean; error?: string; count?: number }>, done?: (n: number) => Message) {
    setMessage(null);
    start(async () => {
      const r: { ok: boolean; error?: string; count?: number } = await attempt(action);
      if (!r.ok) setMessage({ tone: "error", text: r.error ?? OFFLINE });
      else {
        if (done) setMessage(done(r.count ?? 0));
        void savePages(["/compras"]);
      }
    });
  }

  async function share() {
    const content = shareText(sections);
    try {
      if (navigator.share) await navigator.share({ text: content });
      else {
        await navigator.clipboard.writeText(content);
        setMessage({ tone: "success", text: "Lista copiada. É só colar na conversa." });
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        setMessage({ tone: "error", text: "Não consegui compartilhar neste aparelho." });
    }
  }

  function moveSection(index: number, delta: number) {
    const names = sections.map((s) => s.name);
    const [name] = names.splice(index, 1);
    names.splice(index + delta, 0, name!);
    run(() => orderSectionsAction(names));
  }

  return (
    <div className="space-y-5">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const value = text.trim();
          if (!value) return;
          run(async () => {
            const r = await addItemAction(value);
            if (r.ok) setText("");
            return r;
          });
        }}
      >
        <input
          aria-label="Adicionar item"
          placeholder="Ex.: papel-toalha"
          value={text}
          maxLength={80}
          onChange={(e) => setText(e.target.value)}
          className={cn(control, "flex-1")}
        />
        <Button type="submit" disabled={busy} aria-label="Adicionar">
          <Plus className="h-5 w-5" aria-hidden />
        </Button>
      </form>

      {message ? <Alert tone={message.tone}>{message.text}</Alert> : null}

      {lines.length ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold" aria-live="polite">
              {bought} de {lines.length} no carrinho
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={share} disabled={bought === lines.length}>
                <Share2 className="h-4 w-4" aria-hidden /> Compartilhar
              </Button>
              <Button variant="outline" size="sm" aria-pressed={organizing} onClick={() => setOrganizing(!organizing)}>
                <Settings2 className="h-4 w-4" aria-hidden /> {organizing ? "Pronto" : "Organizar"}
              </Button>
            </div>
          </div>

          {sections.map((section, index) => (
            <section key={section.name} aria-label={section.name} className="rounded-card bg-surface p-4 cartoon">
              {organizing ? (
                <div className="mb-2 flex items-center gap-2">
                  <input
                    aria-label={`Nome da seção ${section.name}`}
                    defaultValue={section.name}
                    maxLength={40}
                    onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                    onBlur={(e) => {
                      const to = e.currentTarget.value.trim();
                      if (!to) e.currentTarget.value = section.name;
                      else if (to !== section.name) run(() => renameSectionAction({ from: section.name, to }));
                    }}
                    className="min-h-11 min-w-0 flex-1 rounded-xl border-2 border-line bg-bg px-3 font-display text-lg font-extrabold"
                  />
                  <IconButton
                    label={`Subir ${section.name}`}
                    disabled={busy || index === 0}
                    onClick={() => moveSection(index, -1)}
                  >
                    <ArrowUp className="h-5 w-5" aria-hidden />
                  </IconButton>
                  <IconButton
                    label={`Descer ${section.name}`}
                    disabled={busy || index === sections.length - 1}
                    onClick={() => moveSection(index, 1)}
                  >
                    <ArrowDown className="h-5 w-5" aria-hidden />
                  </IconButton>
                </div>
              ) : (
                <h2 className="mb-1 font-display text-xl font-extrabold">{section.name}</h2>
              )}
              <ul>
                {section.lines.map((line) => (
                  <li key={line.key} className="border-b-2 border-line/10 py-1 last:border-0">
                    <div className="flex items-center gap-2">
                      <label className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-xl px-1 hover:bg-surface-2">
                        <input
                          type="checkbox"
                          checked={line.checked}
                          onChange={() => void toggle(line)}
                          className="h-6 w-6 shrink-0 accent-[var(--brand)]"
                        />
                        <span className="min-w-0">
                          <span className={cn("font-bold", line.checked && "text-muted line-through")}>
                            {line.name}
                            {line.amount ? (
                              <span className="font-normal whitespace-nowrap"> · {line.amount}</span>
                            ) : null}
                          </span>
                          {line.recipeIds.some((id) => titles[id]) ? (
                            <span className="block text-sm text-muted">{recipesOf(line.recipeIds, titles)}</span>
                          ) : null}
                        </span>
                      </label>
                      <ConfirmButton
                        label={`Tirar ${line.name} da lista`}
                        ask="Tirar?"
                        disabled={busy}
                        icon={<Trash2 className="h-4 w-4" aria-hidden />}
                        onConfirm={() => run(() => removeItemsAction(line.ids))}
                      />
                    </div>
                    {organizing ? (
                      <MoveForm
                        key={section.name}
                        line={line}
                        current={section.name}
                        options={sections.map((s) => s.name)}
                        onMove={(to) =>
                          run(() => moveItemAction({ ids: line.ids, ingredientId: line.ingredientId, section: to }))
                        }
                      />
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {bought ? (
            <Button
              block
              size="lg"
              disabled={busy}
              onClick={() =>
                run(
                  async () => ((await flushChecks(userId)) ? storeBoughtAction() : { ok: false, error: OFFLINE }),
                  (n) => ({
                    tone: "success",
                    text: n ? `Guardei ${n} ${n > 1 ? "itens" : "item"} na despensa.` : "Comprados fora da lista.",
                  }),
                )
              }
            >
              <Refrigerator className="h-5 w-5" aria-hidden /> Guardar comprados na despensa
            </Button>
          ) : null}
        </>
      ) : (
        <EmptyState
          title="Nada para comprar"
          text="Monte a semana e eu junto tudo que falta, ou adicione pela página da receita."
          icon={<Check className="h-10 w-10 text-success" aria-hidden />}
        >
          <ButtonLink href="/plano" variant="outline">
            Planejar a semana
          </ButtonLink>
        </EmptyState>
      )}
    </div>
  );
}

/** "Risoto, Omelete e mais 3": a lista de mercado precisa caber na tela. */
function recipesOf(ids: readonly string[], titles: Record<string, string>) {
  const names = ids.map((id) => titles[id]).filter(Boolean);
  return names.slice(0, 2).join(", ") + (names.length > 2 ? ` e mais\u00a0${names.length - 2}` : "");
}

const NEW = "__nova";

function MoveForm({
  line,
  current,
  options,
  onMove,
}: {
  line: ShoppingLine;
  current: string;
  options: string[];
  onMove: (section: string) => void;
}) {
  const [creating, setCreating] = useState(false);
  if (creating)
    return (
      <form
        className="flex gap-2 pb-2"
        onSubmit={(e) => {
          e.preventDefault();
          const name = String(new FormData(e.currentTarget).get("name")).trim();
          if (name) onMove(name);
        }}
      >
        <input name="name" aria-label={`Nova seção para ${line.name}`} maxLength={40} required className={control} />
        <Button type="submit" size="sm">
          Mover
        </Button>
      </form>
    );
  return (
    <select
      aria-label={`Seção de ${line.name}`}
      value={current}
      onChange={(e) => (e.target.value === NEW ? setCreating(true) : onMove(e.target.value))}
      className={cn(control, "mb-2")}
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
      <option value={NEW}>Nova seção…</option>
    </select>
  );
}
