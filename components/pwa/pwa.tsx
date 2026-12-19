"use client";

import { useEffect } from "react";
import { flushOutbox } from "@/lib/kitchen/outbox";

const OWNER_KEY = "decideyou:owner";

/** Apaga as páginas guardadas neste aparelho (elas têm despensa e alergias da pessoa). */
export async function forgetSavedPages(): Promise<void> {
  if (!("caches" in window)) return;
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k.startsWith("pages-")).map((k) => caches.delete(k)));
}

/**
 * Liga o service worker, guarda as páginas pedidas para uso offline e reenvia a fila.
 * `userId` null = visitante.
 */
export function Pwa({ userId, savePaths }: { userId: string | null; savePaths?: string[] }) {
  const paths = savePaths?.join(" ") ?? "";

  useEffect(() => {
    const owner = userId ?? "guest";
    let active = true;
    (async () => {
      if (localStorage.getItem(OWNER_KEY) !== owner) {
        await forgetSavedPages();
        localStorage.setItem(OWNER_KEY, owner);
      }
      // Em desenvolvimento os arquivos mudam a toda hora: cache só atrapalha.
      if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
      await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
      const registration = await navigator.serviceWorker.ready;
      if (active && paths && navigator.onLine)
        registration.active?.postMessage({ type: "save-pages", paths: paths.split(" ") });
    })().catch(() => {
      // Sem service worker o app funciona igual, só não abre offline.
    });
    return () => {
      active = false;
    };
  }, [userId, paths]);

  useEffect(() => {
    if (!userId) return;
    const flush = () => void flushOutbox(userId);
    flush();
    window.addEventListener("online", flush);
    return () => window.removeEventListener("online", flush);
  }, [userId]);

  return null;
}
