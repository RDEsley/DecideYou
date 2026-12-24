import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-2 font-display font-bold hover:underline">
      <ArrowLeft className="h-4 w-4" aria-hidden /> {label}
    </Link>
  );
}

/** Título de tela do app, com a mesma medida em todas. */
export function PageHeader({ title, text }: { title: string; text?: ReactNode }) {
  return (
    <header>
      <h1 className="font-display text-3xl font-extrabold text-balance">{title}</h1>
      {text ? <p className="mt-1 max-w-prose text-pretty text-muted">{text}</p> : null}
    </header>
  );
}
