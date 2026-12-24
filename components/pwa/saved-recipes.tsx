"use client";

import { useEffect, useState } from "react";

type Saved = { path: string; title: string };

async function listSaved(): Promise<Saved[]> {
  if (!("caches" in window)) return [];
  const out: Saved[] = [];
  for (const key of (await caches.keys()).filter((k) => k.startsWith("pages-"))) {
    const cache = await caches.open(key);
    for (const request of await cache.keys()) {
      const path = new URL(request.url).pathname;
      if (!path.startsWith("/receita/")) continue;
      const html = (await (await cache.match(request))?.text()) ?? "";
      const title = new DOMParser().parseFromString(html, "text/html").querySelector("h1")?.textContent;
      if (title) out.push({ path, title });
    }
  }
  return out;
}

export function SavedRecipes() {
  const [saved, setSaved] = useState<Saved[] | null>(null);
  useEffect(() => {
    listSaved().then(setSaved, () => setSaved([]));
  }, []);
  if (!saved) return null;
  if (!saved.length) return <p className="font-bold">Nenhuma receita guardada neste aparelho ainda.</p>;
  return (
    <ul className="w-full space-y-2">
      {saved.map((r) => (
        <li key={r.path}>
          {/* <a> de propósito: sem internet, a navegação precisa passar pelo service worker. */}
          <a
            href={r.path}
            className="flex min-h-12 items-center justify-center rounded-2xl bg-surface px-4 font-display font-bold cartoon hover:bg-surface-2"
          >
            {r.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
