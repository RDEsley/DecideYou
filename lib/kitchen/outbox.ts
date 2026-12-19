import type { CookReport } from "@/lib/kitchen/cook-report";

/** Fila de "cozinhei" feita sem internet. Cada registro tem id próprio, então reenviar é seguro. */
const KEY = "decideyou:outbox";

export function readOutbox(): CookReport[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? (list as CookReport[]) : [];
  } catch {
    return [];
  }
}

const write = (list: CookReport[]) => localStorage.setItem(KEY, JSON.stringify(list));
const remove = (id: string) => write(readOutbox().filter((r) => r.id !== id));

type SendResult = "sent" | "queued" | "failed";

async function post(report: CookReport): Promise<SendResult> {
  try {
    const res = await fetch("/api/cook", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(report),
    });
    if (res.ok) return "sent";
    // Sessão vencida, outra conta ou servidor fora: guarda. O resto nunca vai passar.
    return res.status === 401 || res.status === 403 || res.status === 429 || res.status >= 500 ? "queued" : "failed";
  } catch {
    return "queued";
  }
}

/** Grava na fila antes de enviar: fechar o app no meio do envio não perde o registro. */
export async function sendReport(report: CookReport): Promise<SendResult> {
  write([...readOutbox().filter((r) => r.id !== report.id), report]);
  const result = await post(report);
  if (result !== "queued") remove(report.id);
  return result;
}

/** Reenvia o que é da conta atual. Devolve quantos foram. */
export async function flushOutbox(userId: string): Promise<number> {
  let sent = 0;
  for (const report of readOutbox().filter((r) => r.userId === userId)) {
    const result = await post(report);
    if (result === "queued") break;
    remove(report.id);
    if (result === "sent") sent++;
  }
  return sent;
}
