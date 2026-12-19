"use client";

import { useEffect } from "react";

/** Aplica o tema salvo no perfil (classe .light/.dark no <html>). "system" segue o aparelho. */
export function ThemeSync({ theme }: { theme: "light" | "dark" | "system" }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    if (theme !== "system") root.classList.add(theme);
  }, [theme]);
  return null;
}
