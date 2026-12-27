"use client";

import { useEffect } from "react";
import { markAccount, OWNER_KEY } from "@/lib/account-hint";
import { clearAllSessions } from "@/lib/kitchen/cook-session";
import { flushOutbox } from "@/lib/kitchen/outbox";
import { flushChecks } from "@/lib/planning/check-queue";

const SAVE_DELAY_MS = 3000;

/** Apaga o que este aparelho guardou da pessoa: receitas em andamento e páginas (têm despensa e alergias). */
export async function forgetDevice(): Promise<void> {
  clearAllSessions();
  if (!("caches" in window)) return;
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k.startsWith("pages-")).map((k) => caches.delete(k)));
}

/** Pede ao service worker uma cópia nova destas páginas, para abrir sem internet. */
export async function savePages(paths: string[]): Promise<void> {
  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator) || !navigator.onLine) return;
  (await navigator.serviceWorker.ready).active?.postMessage({ type: "save-pages", paths });
}

/**
 * Liga o service worker, guarda as páginas pedidas para uso offline e reenvia a fila.
 * `userId` null = visitante.
 */
export function Pwa({ userId, savePaths }: { userId: string | null; savePaths?: string[] }) {
  const paths = savePaths?.join(" ") ?? "";

  useEffect(() => {
    const owner = userId ?? "guest";
    markAccount(userId !== null);
    let active = true;
    (async () => {
      const before = localStorage.getItem(OWNER_KEY);
      if (before !== owner) {
        // Aparelho sem dono anterior não tem o que apagar: só o preparo que esta pessoa acabou de começar.
        if (before) await forgetDevice();
        localStorage.setItem(OWNER_KEY, owner);
      }
      // Em desenvolvimento os arquivos mudam a toda hora: cache só atrapalha.
      if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
      await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
      // Antes de guardar a lista de compras, envia o que foi marcado sem sinal.
      if (userId) await flushChecks(userId);
      // As cópias baixam a receita de novo: espera a tela terminar de carregar para não disputar a rede.
      await new Promise((resolve) => setTimeout(resolve, SAVE_DELAY_MS));
      if (active && paths) await savePages(paths.split(" "));
    })().catch(() => {
      // Sem service worker o app funciona igual, só não abre offline.
    });
    return () => {
      active = false;
    };
  }, [userId, paths]);

  useEffect(() => {
    if (!userId) return;
    const flush = () => {
      void flushOutbox(userId);
      void flushChecks(userId);
    };
    flush();
    window.addEventListener("online", flush);
    return () => window.removeEventListener("online", flush);
  }, [userId]);

  return null;
}
