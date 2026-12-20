"use client";

import { Moon, Sun } from "lucide-react";
import { setThemeAction } from "@/app/(app)/actions";
import { applyTheme, isDark } from "@/lib/theme";

/** Alterna claro/escuro. Com conta, também grava no perfil (os ícones trocam por CSS, sem piscar). */
export function ThemeToggle({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <button
      type="button"
      aria-label="Alternar tema claro e escuro"
      title="Alternar tema"
      onClick={() => {
        const next = isDark() ? "light" : "dark";
        applyTheme(next);
        // O aparelho já guardou a escolha; sem internet, só o perfil fica para a próxima.
        if (signedIn) void setThemeAction(next).catch(() => {});
      }}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-surface-2"
    >
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden />
      <Moon className="h-5 w-5 dark:hidden" aria-hidden />
    </button>
  );
}
