/** Evita open redirect: só aceita caminhos internos ("/algo"), nunca "//host" ou URLs absolutas. */
export function safeNext(value: unknown, fallback = "/hoje"): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  // O navegador ignora tab e quebra de linha na URL: "/<tab>/host" viraria "//host".
  if (/[\u0000-\u001f\u007f\\]/.test(value)) return fallback;
  return value;
}
