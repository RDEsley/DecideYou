import type { ReactNode } from "react";

/** Nada para mostrar: diz o que é, por quê, e o próximo passo. */
export function EmptyState({
  title,
  text,
  icon,
  as: Title = "p",
  children,
}: {
  title: string;
  text?: ReactNode;
  icon?: ReactNode;
  as?: "p" | "h2";
  /** Ação que tira a pessoa daqui. */
  children?: ReactNode;
}) {
  return (
    <div className="cartoon flex flex-col items-center gap-3 rounded-card bg-surface p-6 text-center sm:p-8">
      {icon}
      <div className="space-y-1">
        <Title className="font-display text-xl font-extrabold text-balance">{title}</Title>
        {text ? <p className="max-w-prose text-pretty text-muted">{text}</p> : null}
      </div>
      {children}
    </div>
  );
}
