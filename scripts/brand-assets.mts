/**
 * Gera os PNGs da marca (ícones do PWA, logo para o README e imagem social)
 * a partir do SVG oficial, usando o Chromium do Playwright.
 * Ao mudar o desenho, troque também os nomes dos arquivos: o app instalado guarda `/brand/` pelo nome.
 * Uso: pnpm brand:assets
 */
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const icon = readFileSync(join(root, "app/icon.svg"), "utf8");

const fonts =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@600;700&display=block" rel="stylesheet">';

const pattern = `<svg style="position:absolute;width:0;height:0"><defs><pattern id="p" width="180" height="180" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="30" cy="34" r="15"/><path d="M23 22c3 2 5 2 7 0 2 2 4 2 7 0M30 19v-4"/><path d="M110 20c-8 0-14 14-14 22a14 14 0 0 0 28 0c0-8-6-22-14-22z"/><path d="M20 150 42 120c3-3 8 2 5 5l-25 27c-2 2-4 0-2-2z"/><path d="M100 140c0-20 18-32 34-30 2 18-12 34-34 30zM100 140l22-20"/></g></pattern></defs></svg>`;

const pages: Array<{ file: string; w: number; h: number; html: string }> = [
  { file: "public/brand/dede-192.png", w: 192, h: 192, html: `<div style="width:192px;height:192px">${icon}</div>` },
  { file: "public/brand/dede-512.png", w: 512, h: 512, html: `<div style="width:512px;height:512px">${icon}</div>` },
  {
    file: "public/brand/dede-maskable-512.png",
    w: 512,
    h: 512,
    html: `<div style="width:512px;height:512px;background:#F0704A;display:grid;place-items:center"><div style="width:400px;height:400px">${icon}</div></div>`,
  },
  {
    file: "app/apple-icon.png",
    w: 180,
    h: 180,
    html: `<div style="width:180px;height:180px;background:#F0704A;display:grid;place-items:center"><div style="width:180px;height:180px">${icon}</div></div>`,
  },
  {
    file: "public/brand/logo.png",
    w: 1200,
    h: 360,
    html: `<div style="width:1200px;height:360px;display:flex;align-items:center;justify-content:center;gap:40px;background:transparent">
      <div style="width:220px;height:220px">${icon}</div>
      <div><div style="font:800 150px/1 'Baloo 2';letter-spacing:-3px;color:#3D3029">Decide<span style="color:#A8402A">You</span></div>
      <div style="font:700 40px 'Nunito';color:#675A50;margin-top:10px">Menos dúvida, mais panela.</div></div></div>`,
  },
  {
    file: "public/brand/dede-og.png",
    w: 1200,
    h: 630,
    html: `<div style="position:relative;width:1200px;height:630px;background:#F6EDE1;color:#3D3029;overflow:hidden;display:flex;align-items:center;padding:0 90px;box-sizing:border-box;gap:70px">
      ${pattern}<svg style="position:absolute;inset:0;width:1200px;height:630px;color:#3D3029;opacity:.12"><rect width="1200" height="630" fill="url(#p)"/></svg>
      <div style="position:relative;width:300px;height:300px;flex:none">${icon}</div>
      <div style="position:relative">
        <div style="display:inline-block;font:700 28px Nunito;background:#F8DC9C;border:3px solid #8C7767;border-radius:999px;padding:6px 22px;box-shadow:4px 4px 0 #DFCDB9">Abre, decide, cozinha.</div>
        <div style="font:800 120px/1 'Baloo 2';letter-spacing:-2px;margin-top:22px">Decide<span style="color:#A8402A">You</span></div>
        <div style="font:700 44px/1.2 Nunito;color:#675A50;margin-top:14px">Menos dúvida, mais panela.</div>
      </div></div>`,
  },
];

const browser = await chromium.launch();
for (const p of pages) {
  const page = await browser.newPage({ viewport: { width: p.w, height: p.h } });
  await page.setContent(
    `<!doctype html><html><head>${fonts}<style>html,body{margin:0;background:transparent}svg{width:100%;height:100%}</style></head><body>${p.html}</body></html>`,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, p.file), omitBackground: true });
  await page.close();
  console.log("✓", p.file);
}
await browser.close();
