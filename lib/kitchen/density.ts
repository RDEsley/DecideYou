/** Modo de leitura guardado no aparelho: vale para visitante e, na conta, até o perfil chegar do servidor. */
export type Density = "beginner" | "expert";

export const DENSITY_KEY = "decideyou:density";

export function readStoredDensity(): Density | null {
  try {
    const saved = localStorage.getItem(DENSITY_KEY);
    return saved === "beginner" || saved === "expert" ? saved : null;
  } catch {
    return null; // armazenamento bloqueado no navegador
  }
}

export function storeDensity(density: Density): void {
  try {
    localStorage.setItem(DENSITY_KEY, density);
  } catch {
    // sem espaço: vale só nesta tela
  }
}

/** Para useSyncExternalStore: avisa quando muda em outra aba. */
export function onStoredDensity(listener: () => void) {
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}
