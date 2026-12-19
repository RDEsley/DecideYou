/** Datas de calendário como "AAAA-MM-DD", sem hora nem fuso. O meio-dia UTC evita virar o dia na conta. */

export const TIMEZONE = "America/Sao_Paulo";

const at = (iso: string) => new Date(`${iso}T12:00:00Z`);
const toIso = (d: Date) => d.toISOString().slice(0, 10);

/** Dia em que a pessoa está, no fuso dela (o servidor roda em UTC). */
export function dateIn(timezone: string, date: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: timezone, dateStyle: "short" }).format(date);
}

export function addDays(iso: string, days: number): string {
  const d = at(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return toIso(d);
}

/** Segunda-feira da semana de `iso`. */
export function weekStart(iso: string): string {
  return addDays(iso, -((at(iso).getUTCDay() + 6) % 7));
}

export const weekDays = (start: string): string[] => Array.from({ length: 7 }, (_, i) => addDays(start, i));

/** Aceita só datas reais: "2026-02-31" volta null. */
export function parseDate(value: unknown): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const d = at(value);
  return !Number.isNaN(d.getTime()) && toIso(d) === value ? value : null;
}

const format = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", ...options });
  return (iso: string) => f.format(at(iso));
};
/** "sáb., 19 de dez." */
export const shortDay = format({ weekday: "short", day: "numeric", month: "short" });
export const weekdayName = format({ weekday: "long" });
/** "19/12" */
export const dayMonth = format({ day: "2-digit", month: "2-digit" });
