export type Theme = "light" | "dark" | "system";

export const THEME_KEY = "decideyou:theme";
export const THEME_COLOR = { light: "#f6ede1", dark: "#1e1914" } as const;

/** Roda no <head>, antes da primeira pintura: sem isso a página piscaria no tema errado. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.classList.add(t)}catch(e){}`;

/** Tema escolhido neste aparelho (null = nunca escolheu). */
export function savedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" || t === "system" ? t : null;
  } catch {
    return null; // armazenamento bloqueado
  }
}

/** Aplica e guarda no aparelho. "system" segue a preferência do sistema. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  if (theme !== "system") root.classList.add(theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // sem armazenamento, vale só até recarregar
  }
  window.dispatchEvent(new Event(THEME_KEY));
}

/** Para useSyncExternalStore: avisa quando o tema muda (botão do cabeçalho, perfil ou outra aba). */
export function onThemeChange(listener: () => void) {
  window.addEventListener(THEME_KEY, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(THEME_KEY, listener);
    window.removeEventListener("storage", listener);
  };
}

export function isDark(): boolean {
  const { classList } = document.documentElement;
  if (classList.contains("dark")) return true;
  return !classList.contains("light") && matchMedia("(prefers-color-scheme: dark)").matches;
}
