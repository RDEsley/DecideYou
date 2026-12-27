/*
 * Service worker do DecideYou.
 * Guarda: receitas e modo cozinha já abertos, arquivos do app e a tela "sem internet".
 * As páginas guardadas têm dados da pessoa (despensa, trocas por alergia): o cache de
 * páginas é apagado ao sair da conta ou trocar de conta (ver components/pwa/pwa.tsx).
 */
const VERSION = "v2";
const PAGES = `pages-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const OFFLINE = "/offline";
const MAX_PAGES = 40;
const MAX_ASSETS = 400;

const isSavable = (path) => path === "/compras" || /^\/(receita|cozinhar)\/[a-z0-9-]+$/.test(path);
const isAsset = (url) =>
  url.pathname.startsWith("/_next/static/") ||
  url.pathname.startsWith("/_next/image") ||
  /^\/(brand|images)\//.test(url.pathname);

self.addEventListener("install", (event) => {
  event.waitUntil(savePage(OFFLINE, ASSETS).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== PAGES && k !== ASSETS).map((k) => caches.delete(k))))
      // O pedido da página sai junto com o despertar deste arquivo, sem esperar por ele: abre mais rápido no celular.
      .then(() => self.registration.navigationPreload?.enable())
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "save-pages") return;
  const paths = event.data.paths.filter(isSavable);
  event.waitUntil(Promise.all(paths.map((p) => savePage(p, PAGES).catch(() => {}))));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") event.respondWith(navigate(event, url));
  else if (isAsset(url)) event.respondWith(assetFirst(event));
});

/** Rede primeiro; sem rede, a página guardada; sem ela, a tela "sem internet". */
async function navigate(event, url) {
  try {
    return (await event.preloadResponse) ?? (await fetch(event.request));
  } catch {
    const saved = isSavable(url.pathname) ? await caches.match(url.pathname, { cacheName: PAGES }) : null;
    return saved ?? (await caches.match(OFFLINE, { cacheName: ASSETS })) ?? Response.error();
  }
}

/** Responde assim que o arquivo chega; guardar a cópia fica para depois, sem segurar a tela. */
async function assetFirst(event) {
  const { request } = event;
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) {
    const copy = response.clone();
    event.waitUntil(
      cache
        .put(request, copy)
        .then(() => trim(cache, MAX_ASSETS))
        .catch(() => {}),
    );
  }
  return response;
}

/** Guarda a página e os arquivos que ela cita, para abrir inteira mesmo sem ter sido visitada. */
async function savePage(path, cacheName) {
  const response = await fetch(path, { credentials: "same-origin" });
  if (!response.ok || response.redirected) return;
  const html = await response.clone().text();
  const assets = await caches.open(ASSETS);
  const files = new Set(html.match(/\/_next\/static\/[^"'\\\s)<>]+/g) ?? []);
  await Promise.all(
    [...files].map(async (file) => {
      if (!(await assets.match(file))) await assets.add(file).catch(() => {});
    }),
  );
  const cache = await caches.open(cacheName);
  await cache.delete(path);
  await cache.put(path, response);
  if (cacheName === PAGES) await trim(cache, MAX_PAGES);
}

async function trim(cache, max) {
  const keys = await cache.keys();
  // Os mais antigos primeiro; a tela "sem internet" nunca sai.
  const old = keys.filter((k) => new URL(k.url).pathname !== OFFLINE).slice(0, Math.max(0, keys.length - max));
  await Promise.all(old.map((k) => cache.delete(k)));
}
