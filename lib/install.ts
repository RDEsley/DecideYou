/** Instalação do app na tela inicial: o que o navegador permite e o que a pessoa já respondeu. */

/** Evento do Chrome/Edge que abre a instalação. Ainda não está nos tipos do DOM. */
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

declare global {
  interface Window {
    __install?: InstallEvent | null;
  }
}

const CHANGED = "decideyou:install";
const SNOOZE_KEY = "decideyou:install-later";
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;

/** Vai no <head>: o navegador avisa uma vez só, muitas vezes antes de o app terminar de carregar. */
export const INSTALL_SCRIPT = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__install=e;dispatchEvent(new Event("${CHANGED}"))});addEventListener("appinstalled",function(){window.__install=null;dispatchEvent(new Event("${CHANGED}"))});`;

export type InstallState =
  /** Já está aberto como app. */
  | "installed"
  /** Um toque instala. */
  | "ready"
  /** iPhone/iPad: só pelo menu do navegador. */
  | "ios"
  /** Sem aviso do navegador: mostrar o caminho pelo menu. */
  | "manual";

export function installState(): InstallState {
  const standalone =
    matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
  if (standalone) return "installed";
  if (window.__install) return "ready";
  // iPad novo se apresenta como Mac, mas tem tela de toque.
  const ios =
    /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "manual";
}

export function onInstallChange(listener: () => void) {
  window.addEventListener(CHANGED, listener);
  return () => window.removeEventListener(CHANGED, listener);
}

/** Abre a instalação do navegador. O evento só serve uma vez. */
export async function promptInstall(): Promise<boolean> {
  const event = window.__install;
  if (!event) return false;
  await event.prompt();
  const { outcome } = await event.userChoice;
  window.__install = null;
  window.dispatchEvent(new Event(CHANGED));
  return outcome === "accepted";
}

/** "Agora não" vale por 14 dias. */
export function snoozeInstall() {
  try {
    localStorage.setItem(SNOOZE_KEY, String(Date.now()));
  } catch {
    // sem armazenamento, o convite volta na próxima visita
  }
}

export function isInstallSnoozed(now = Date.now()): boolean {
  try {
    const at = Number(localStorage.getItem(SNOOZE_KEY));
    return at > 0 && now - at < SNOOZE_MS;
  } catch {
    return false;
  }
}
