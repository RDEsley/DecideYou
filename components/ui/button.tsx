import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-display font-bold select-none " +
  "transition-[transform,box-shadow,background-color] duration-150 ease-out " +
  "disabled:pointer-events-none disabled:opacity-60 min-h-11";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-ink border-2 border-line shadow-cartoon hover:bg-primary-hover " +
    "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
  secondary:
    "bg-accent text-accent-ink border-2 border-line shadow-cartoon " +
    "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
  outline:
    "bg-surface text-ink border-2 border-line shadow-cartoon-sm hover:bg-surface-2 " +
    "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
  ghost: "text-ink hover:bg-surface-2",
  danger:
    "bg-danger text-bg border-2 border-line shadow-cartoon " +
    "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

export type ButtonStyleProps = { variant?: Variant; size?: Size; block?: boolean };

export function buttonClasses({ variant = "primary", size = "md", block }: ButtonStyleProps = {}) {
  return cn(base, variants[variant], sizes[size], block && "w-full");
}

export function Button({
  variant,
  size,
  block,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyleProps) {
  return <button type={type} className={cn(buttonClasses({ variant, size, block }), className)} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  block,
  className,
  ...props
}: ComponentProps<typeof Link> & ButtonStyleProps) {
  return <Link className={cn(buttonClasses({ variant, size, block }), className)} {...props} />;
}
