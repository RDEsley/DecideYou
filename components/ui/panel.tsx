import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Card de configuração: ícone, título e o que dá para fazer ali. */
export function Panel({
  title,
  Icon,
  danger,
  children,
}: {
  title: string;
  Icon: LucideIcon;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3 rounded-card bg-surface p-5 cartoon sm:p-6">
      <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
        <Icon className={danger ? "h-5 w-5 shrink-0 text-danger" : "h-5 w-5 shrink-0 text-brand"} aria-hidden />
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
