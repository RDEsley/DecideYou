/**
 * Converte as fotos originais (pesadas, fora do git) em WebP leve para o site.
 *
 *   public/images/pratos/<slug>.jpg  →  public/images/receitas/<slug>.webp  (1200 × 900)
 *   auth-hero, landing-hero, empty-pantry  →  public/images/marca/<nome>.webp
 *
 * Depois de converter, rode `pnpm db:seed` para ligar as fotos novas às receitas.
 * Uso: pnpm images:build
 */
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { RECIPES } from "../seed";

const SOURCES = ["public/images/pratos", "public/images/marca"];
const BRAND: Record<string, [number, number]> = {
  "auth-hero": [1200, 1500],
  "landing-hero": [1200, 900],
  "empty-pantry": [700, 700],
};
const recipes = new Set(RECIPES.map((r) => r.slug));
mkdirSync("public/images/receitas", { recursive: true });
mkdirSync("public/images/marca", { recursive: true });

const jobs: Array<{ from: string; to: string; size: [number, number] }> = [];
for (const dir of SOURCES.filter((d) => existsSync(d)))
  for (const file of readdirSync(dir)) {
    const m = /^(.+)\.(jpe?g|png)$/i.exec(file);
    if (!m) continue;
    const name = m[1]!;
    if (recipes.has(name))
      jobs.push({ from: join(dir, file), to: `public/images/receitas/${name}.webp`, size: [1200, 900] });
    else if (BRAND[name])
      jobs.push({ from: join(dir, file), to: `public/images/marca/${name}.webp`, size: BRAND[name] });
    else console.log(`  ignorado: ${file}`);
  }

let bytes = 0;
await Promise.all(
  jobs.map(async (j) => {
    const info = await sharp(j.from)
      .resize(...j.size, { fit: "cover" })
      .webp({ quality: 74, effort: 5 })
      .toFile(j.to);
    bytes += info.size;
  }),
);
console.log(`✓ ${jobs.length} imagens, ${Math.round(bytes / 1024 / Math.max(1, jobs.length))} KB em média.`);
const missing = RECIPES.filter((r) => !existsSync(`public/images/receitas/${r.slug}.webp`)).map((r) => r.slug);
if (missing.length) console.log(`Sem foto (${missing.length}): ${missing.join(", ")}`);
