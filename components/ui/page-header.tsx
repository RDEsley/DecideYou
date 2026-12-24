import type { ReactNode } from "react";

/** Título de tela do app, com a mesma medida em todas. */
export function PageHeader({ title, text }: { title: string; text?: ReactNode }) {
  return (
    <header>
      <h1 className="font-display text-3xl font-extrabold text-balance">{title}</h1>
      {text ? <p className="mt-1 max-w-prose text-pretty text-muted">{text}</p> : null}
    </header>
  );
}
