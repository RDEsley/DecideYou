"use client";

import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { APP_VERSION } from "@/lib/version";

const MIN_GAP_MS = 60_000;
const EVERY_MS = 30 * 60_000;
const TRIED_KEY = "decideyou:atualizou";

async function newVersion(): Promise<string | null> {
  try {
    const response = await fetch("/api/versao", { cache: "no-store" });
    const { version } = (await response.json()) as { version?: string };
    return response.ok && version && version !== APP_VERSION ? version : null;
  } catch {
    return null; // sem internet: confere na próxima vez
  }
}

/** Recarregar sozinho só uma vez por versão, para nunca entrar em ciclo. */
function firstTry(version: string): boolean {
  try {
    if (sessionStorage.getItem(TRIED_KEY) === version) return false;
    sessionStorage.setItem(TRIED_KEY, version);
    return true;
  } catch {
    return false;
  }
}

/**
 * App instalado fica dias aberto em segundo plano com o código antigo. Ao voltar para ele, confere a versão no ar:
 * se a pessoa ainda não mexeu em nada, atualiza na hora; se está cozinhando ou digitando, só avisa.
 */
export function UpdateCheck() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!APP_VERSION) return;
    let typed = false;
    let touched = false;
    let last = Date.now();

    async function check(returning: boolean) {
      if (document.visibilityState !== "visible" || Date.now() - last < MIN_GAP_MS) return;
      last = Date.now();
      touched = false;
      const version = await newVersion();
      if (!version) return;
      const busy = typed || touched || location.pathname.startsWith("/cozinhar/");
      if (returning && !busy && firstTry(version)) location.reload();
      else setReady(true);
    }

    const onReturn = () => void check(true);
    const onInput = () => (typed = true);
    const onTouch = () => (touched = true);
    const timer = setInterval(() => void check(false), EVERY_MS);
    document.addEventListener("visibilitychange", onReturn);
    document.addEventListener("input", onInput);
    document.addEventListener("pointerdown", onTouch);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onReturn);
      document.removeEventListener("input", onInput);
      document.removeEventListener("pointerdown", onTouch);
    };
  }, []);

  return (
    <div role="status" className="contents">
      {ready ? (
        <div className="fixed inset-x-3 top-[calc(0.75rem+env(safe-area-inset-top))] z-50 mx-auto flex max-w-md items-center gap-3 rounded-card bg-surface p-3 cartoon">
          <p className="min-w-0 flex-1 font-display font-bold">Saiu uma versão nova do app.</p>
          <Button size="sm" onClick={() => location.reload()}>
            <RefreshCw className="h-4 w-4" aria-hidden /> Atualizar
          </Button>
        </div>
      ) : null}
    </div>
  );
}
