import { MEALS, type MealCode } from "./options";

type Meal = { code: MealCode; time: string | null };

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

/**
 * Próxima refeição pelo horário. Uma refeição continua "atual" até 45 min depois
 * do horário habitual. Depois da última do dia, volta para a primeira.
 */
export function nextMeal(meals: readonly Meal[], now: { hours: number; minutes: number }): MealCode | null {
  const withTime = meals
    .map((m) => ({ code: m.code, at: toMinutes(m.time ?? MEALS.find((x) => x.code === m.code)!.defaultTime) }))
    .sort((a, b) => a.at - b.at);
  if (withTime.length === 0) return null;
  const current = now.hours * 60 + now.minutes;
  return (withTime.find((m) => current <= m.at + 45) ?? withTime[0]!).code;
}

/** Hora e minuto no fuso da pessoa (o servidor roda em UTC). */
export function clockIn(timezone: string, date = new Date()): { hours: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { hours: get("hour"), minutes: get("minute") };
}

/** Quantas refeições da pessoa ainda faltam hoje (com a mesma tolerância de 45 min). */
export function mealsLeft(meals: readonly Meal[], now: { hours: number; minutes: number }): number {
  const current = now.hours * 60 + now.minutes;
  return meals.filter((m) => current <= toMinutes(m.time ?? MEALS.find((x) => x.code === m.code)!.defaultTime) + 45)
    .length;
}
