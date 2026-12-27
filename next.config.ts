import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { parseServerEnv } from "./lib/env.schema";

const isDev = process.env.NODE_ENV !== "production";

/**
 * CSP estática. Nonce exige renderização 100% dinâmica e é incompatível com
 * Cache Components/PPR (ver docs/DECISOES.md, D-004). Mantemos o resto bem fechado.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://lh3.googleusercontent.com",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "frame-ancestors 'none'",
  "form-action 'self' https://accounts.google.com",
  "base-uri 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Confere o banco a cada hora; sem visitas, a cópia vale 30 dias e ninguém espera o banco acordar (D-054).
  cacheLife: { catalogo: { stale: 300, revalidate: 3600, expire: 30 * 86_400 } },
  poweredByHeader: false,
  // Vai no app e em /api/versao: é assim que o app aberto descobre que ficou para trás.
  env: {
    APP_VERSION: process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.APP_VERSION ?? "",
    // Fica gravado no build: a página pronta e o servidor têm de concordar sobre a lista ter saído pronta (D-056).
    BUILD_HAS_DB: process.env.DATABASE_URL ? "1" : "",
  },
  // Padrão: 4 h. Foto de receita quase nunca muda; trocada com o mesmo nome, a nova aparece em até 7 dias.
  images: { minimumCacheTTL: 604800 },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] },
    ];
  },
};

// No deploy (Vercel), o build falha cedo se faltar variável. Localmente e no CI a validação é feita em runtime.
export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && process.env.VERCEL === "1") {
    parseServerEnv(process.env);
  }
  return nextConfig;
}
