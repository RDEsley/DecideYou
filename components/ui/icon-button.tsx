import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const iconButtonClasses = (outline = false, className?: string) =>
  cn(
    "grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-surface-2 disabled:opacity-40",
    outline && "border-2 border-line bg-surface",
    className,
  );

type Look = { label: string; outline?: boolean };

/** Botão só de ícone: o nome é obrigatório para leitor de tela. */
export function IconButton({ label, outline, className, ...props }: ComponentProps<"button"> & Look) {
  return <button type="button" aria-label={label} className={iconButtonClasses(outline, className)} {...props} />;
}

export function IconLink({ label, outline, className, ...props }: ComponentProps<typeof Link> & Look) {
  return <Link aria-label={label} className={iconButtonClasses(outline, className)} {...props} />;
}
