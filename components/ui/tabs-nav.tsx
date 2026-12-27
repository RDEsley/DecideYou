import Link from "next/link";
import { LinkPending } from "./link-pending";
import { cn } from "@/lib/utils";

export type TabLink = { href: string; label: string; on: boolean };

/**
 * Filtros em grade de colunas iguais: todas as opções à vista, sem rolar para o lado.
 * No celular usa `cols` colunas; a partir de 640 px, uma linha só.
 */
export function TabsNav({
  label,
  tabs,
  cols,
  onSelect,
}: {
  label: string;
  tabs: TabLink[];
  cols: 4 | 5;
  /** Filtro resolvido no navegador: troca de aba sem ir ao servidor. */
  onSelect?: (href: string) => void;
}) {
  return (
    <nav aria-label={label}>
      <ul
        className={cn(
          "grid gap-1.5 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none sm:gap-2",
          cols === 5 ? "grid-cols-5" : "grid-cols-4",
        )}
      >
        {tabs.map((t) => (
          <li key={t.label}>
            <Link
              href={t.href}
              scroll={false}
              prefetch={onSelect ? false : undefined}
              onNavigate={
                onSelect &&
                ((e) => {
                  e.preventDefault();
                  onSelect(t.href);
                })
              }
              aria-current={t.on ? "page" : undefined}
              className={cn(
                "relative flex min-h-11 items-center justify-center rounded-2xl border-2 border-line px-1 text-center font-display text-sm font-bold sm:text-base",
                t.on ? "bg-accent text-accent-ink" : "bg-surface hover:bg-surface-2",
              )}
            >
              {t.label}
              <LinkPending />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
