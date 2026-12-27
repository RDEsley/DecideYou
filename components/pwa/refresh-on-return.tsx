"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AWAY_MS = 10 * 60_000;

/** App aberto de novo depois de um tempo: busca os dados de agora, sem mostrar a sugestão de ontem. */
export function RefreshOnReturn() {
  const router = useRouter();
  useEffect(() => {
    let left = document.visibilityState === "hidden" ? Date.now() : null;
    const onChange = () => {
      if (document.visibilityState === "hidden") left = Date.now();
      else {
        const away = left === null ? 0 : Date.now() - left;
        left = null;
        if (away >= AWAY_MS && navigator.onLine) router.refresh();
      }
    };
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, [router]);
  return null;
}
