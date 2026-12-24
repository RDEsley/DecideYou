import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Mesmo visual de "marcado" em botões e links: fundo de destaque e o sinal de certo, nunca só a cor. */
export const chipClasses = (on: boolean, className?: string) =>
  cn(
    "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-2 border-line px-4 font-bold",
    on ? "bg-accent text-accent-ink" : "bg-surface hover:bg-surface-2",
    className,
  );

export function Chip({ on, className, children, ...props }: ComponentProps<"button"> & { on: boolean }) {
  return (
    <button type="button" aria-pressed={on} className={chipClasses(on, className)} {...props}>
      {on ? <Check className="h-4 w-4 shrink-0" aria-hidden /> : null}
      {children}
    </button>
  );
}
