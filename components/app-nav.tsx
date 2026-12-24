"use client";

import { BookOpen, CalendarDays, Heart, Refrigerator, ShoppingCart, User, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/hoje", label: "Hoje", Icon: UtensilsCrossed },
  { href: "/plano", label: "Plano", Icon: CalendarDays },
  { href: "/compras", label: "Compras", Icon: ShoppingCart },
  { href: "/despensa", label: "Despensa", Icon: Refrigerator },
  // No celular cabem cinco abas: estas duas ficam no Perfil e no Hoje.
  { href: "/receitas", label: "Receitas", Icon: BookOpen, wide: true },
  { href: "/favoritos", label: "Favoritos", Icon: Heart, wide: true },
  { href: "/perfil", label: "Perfil", Icon: User },
] as const;

/** Barra de abas embaixo no celular; links no cabeçalho a partir de 640 px. */
export function AppNav() {
  const pathname = usePathname();
  // Nas boas-vindas todo link voltaria para cá mesmo: só o passo a passo importa.
  if (pathname === "/boas-vindas") return null;
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-line bg-bg pb-[env(safe-area-inset-bottom)] sm:static sm:border-0 sm:pb-0"
    >
      <ul className="grid grid-cols-5 sm:flex sm:items-center sm:gap-1">
        {ITEMS.map(({ href, label, Icon, ...item }) => {
          const on = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className={cn("wide" in item && "hidden lg:block")}>
              <Link
                href={href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 font-display text-xs font-bold hover:bg-surface-2 sm:min-h-11 sm:rounded-full sm:px-3 sm:text-base",
                  on && "text-brand sm:bg-surface-2 sm:text-ink",
                )}
              >
                <Icon className="h-5 w-5 sm:hidden" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
