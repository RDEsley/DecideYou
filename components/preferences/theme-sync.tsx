"use client";

import { useEffect } from "react";
import { applyTheme, savedTheme, type Theme } from "@/lib/theme";

/** Num aparelho novo, usa o tema do perfil. Depois vale a escolha feita no próprio aparelho. */
export function ThemeSync({ theme }: { theme: Theme }) {
  useEffect(() => {
    if (!savedTheme()) applyTheme(theme);
  }, [theme]);
  return null;
}
