import { DENSITY_KEY } from "@/lib/kitchen/density";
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
  /** `missing` ainda é o padrão: troca pelo da despensa quando os dados da conta chegarem. */
  autoMissing?: boolean;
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
 * Liga os botões da prévia antes de o React chegar. Roda junto do HTML, dentro do elemento da prévia:
 * abre no passo guardado, troca de passo ao toque e guarda a posição, que a tela completa lê ao assumir.
 * A prévia é a do Iniciante. Outra porção ou outro modo mudaria o texto: aí a prévia se esconde em vez de mostrar a quantidade errada.
 */
export function previewScript(slug: string, fresh: Pick<CookSession, "servings" | "missing">): string {
  const start = JSON.stringify({
    ...fresh,
    autoMissing: true,
    density: "beginner",
    step: 0,
    swaps: {},
    timers: [],
  }).replace(/</g, "\\u003c");
  return `(function(r){var k=${JSON.stringify(PREFIX + slug)},f=${start},s=null,d=null;
try{d=localStorage.getItem("${DENSITY_KEY}");s=JSON.parse(localStorage.getItem(k))}catch(e){}
if(!s||!(Date.now()-s.savedAt<=${MAX_AGE}))s=null;
var q=r.querySelectorAll("[data-step]"),n=q.length,i=0,b=r.querySelector('[data-go="-1"]'),p=r.querySelector("[data-bar]");
if((s&&s.density||d||"beginner")!=="beginner"||s&&(s.servings!==f.servings||s.step>=n)){r.setAttribute("data-resume","");return}
function show(j){i=j;for(var x=0;x<n;x++)q[x].hidden=x!==j;b.disabled=!j;p.style.width=100*j/n+"%"}
if(s&&s.step>0)show(s.step);
r.addEventListener("click",function(e){var g=e.target.closest("[data-go]"),j=g?i+Number(g.getAttribute("data-go")):-1;
if(j<0||j>=n)return;show(j);s=s||f;s.density="beginner";s.step=j;s.savedAt=Date.now();
try{localStorage.setItem(k,JSON.stringify(s))}catch(x){}scrollTo(0,0)})})(document.currentScript.parentElement)`;
}

/** Os modos têm números de passos diferentes: ao trocar, volta para o ponto equivalente, nunca adiante dele. */
export function stepInOtherMode(step: number, from: number, to: number): number {
  if (from === to || !from) return Math.min(step, to);
  return step >= from ? to : Math.floor((step / from) * to);
}

export function clearSession(slug: string): void {
  try {
    localStorage.removeItem(PREFIX + slug);
  } catch {
    // armazenamento bloqueado: não havia nada guardado
  }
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
