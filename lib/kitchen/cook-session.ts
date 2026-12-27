import type { SwapInfo } from "@/lib/kitchen/swaps";

/** O que o modo cozinha precisa lembrar se a tela recarregar ou a internet cair. Vive só no aparelho. */
export type CookTimer = { id: string; label: string; endsAt: number; totalSeconds: number };
export type CookSession = {
  servings: number;
  step: number;
  density?: "beginner" | "expert";
  /** Trocas aceitas, por linha da receita. */
  swaps: Record<string, SwapInfo>;
  /** Linhas que a pessoa não tem. */
  missing: string[];
  timers: CookTimer[];
  savedAt: number;
};

const PREFIX = "decideyou:cook:";
const MAX_AGE = 12 * 60 * 60 * 1000;

export function loadSession(slug: string, now = Date.now()): CookSession | null {
  try {
    const raw = JSON.parse(localStorage.getItem(PREFIX + slug) ?? "null") as CookSession | null;
    if (!raw || typeof raw.step !== "number" || typeof raw.servings !== "number") return null;
    if (!Array.isArray(raw.timers) || !Array.isArray(raw.missing) || !raw.swaps) return null;
    return now - raw.savedAt > MAX_AGE ? null : raw;
  } catch {
    return null;
  }
}

export function saveSession(slug: string, session: Omit<CookSession, "savedAt">, now = Date.now()): void {
  try {
    localStorage.setItem(PREFIX + slug, JSON.stringify({ ...session, savedAt: now }));
  } catch {
    // Sem espaço ou modo privado: o modo cozinha segue, só não lembra depois de recarregar.
  }
}

/**
 * Roda junto do HTML, antes do React: se a pessoa vai retomar outro ponto, outra porção ou outro modo,
 * marca a página para esconder a prévia do primeiro passo em vez de mostrar o texto errado por um instante.
 */
export function resumeScript(slug: string, servings: number, density: "beginner" | "expert"): string {
  return `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(PREFIX + slug)}));if(s&&Date.now()-s.savedAt<=${MAX_AGE}&&(s.step>0||s.servings!==${servings}||(s.density||"${density}")!=="${density}"))document.documentElement.dataset.resume=""}catch(e){}`;
}

/** Os modos têm números de passos diferentes: ao trocar, volta para o ponto equivalente, nunca adiante dele. */
export function stepInOtherMode(step: number, from: number, to: number): number {
  if (from === to || !from) return Math.min(step, to);
  return step >= from ? to : Math.floor((step / from) * to);
}

export function clearSession(slug: string): void {
  localStorage.removeItem(PREFIX + slug);
}

/** Todas as receitas em andamento, de quem quer que estivesse usando o aparelho. */
export function clearAllSessions(): void {
  for (const key of Object.keys(localStorage)) if (key.startsWith(PREFIX)) localStorage.removeItem(key);
}

/** 65 → "1:05"; 3725 → "1:02:05". */
export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
