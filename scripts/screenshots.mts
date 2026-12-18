/**
 * Tira screenshots das telas para o README (servidor precisa estar rodando).
 * Uso: pnpm start -p 3100  &&  pnpm screenshots
 */
import { chromium, devices } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const out = join(process.cwd(), "docs/screenshots");
mkdirSync(out, { recursive: true });

const shots = [
  { name: "landing-desktop", path: "/", device: "desktop" as const, fullPage: false },
  { name: "entrar-desktop", path: "/entrar", device: "desktop" as const },
  { name: "cadastrar-desktop", path: "/cadastrar", device: "desktop" as const },
  { name: "entrar-mobile", path: "/entrar", device: "mobile" as const },
  { name: "cadastrar-mobile", path: "/cadastrar", device: "mobile" as const },
  { name: "landing-mobile", path: "/", device: "mobile" as const },
  { name: "entrar-mobile-dark", path: "/entrar", device: "mobile" as const, dark: true },
];

const browser = await chromium.launch();
for (const s of shots) {
  const context = await browser.newContext({
    ...(s.device === "mobile" ? devices["iPhone 15"] : { viewport: { width: 1440, height: 900 } }),
    colorScheme: s.dark ? "dark" : "light",
    locale: "pt-BR",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(base + s.path, { waitUntil: "networkidle" });
  await page.screenshot({ path: join(out, `${s.name}.png`), fullPage: s.fullPage ?? false });
  await context.close();
  console.log("✓", s.name);
}
await browser.close();
