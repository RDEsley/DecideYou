/**
 * Marcações da lista de compras feitas no mercado, onde o sinal some. Guarda só o último
 * estado de cada item e envia quando der.
 */
const KEY = "decideyou:checks";
type Queue = { userId: string; changes: Record<string, boolean> };

/** Cópia usada só quando o aparelho não deixa guardar: vale enquanto a página estiver aberta. */
let memory: Queue | null = null;

export function readChecks(userId: string): Record<string, boolean> {
  if (memory) return memory.userId === userId ? memory.changes : {};
  try {
    const q = JSON.parse(localStorage.getItem(KEY) ?? "null") as Queue | null;
    return q?.userId === userId && q.changes ? q.changes : {};
  } catch {
    return {};
  }
}

function write(userId: string, changes: Record<string, boolean>): void {
  try {
    if (Object.keys(changes).length) localStorage.setItem(KEY, JSON.stringify({ userId, changes }));
    else localStorage.removeItem(KEY);
    memory = null;
  } catch {
    memory = { userId, changes };
  }
}

export function queueChecks(userId: string, ids: readonly string[], checked: boolean): void {
  write(userId, { ...readChecks(userId), ...Object.fromEntries(ids.map((id) => [id, checked])) });
}

let running: Promise<boolean> | null = null;

/** true = nada pendente. Chamadas simultâneas dividem o mesmo envio. */
export function flushChecks(userId: string): Promise<boolean> {
  running ??= send(userId).finally(() => {
    running = null;
  });
  return running;
}

async function send(userId: string): Promise<boolean> {
  for (;;) {
    const changes = readChecks(userId);
    if (!Object.keys(changes).length) return true;
    try {
      const res = await fetch("/api/shopping/check", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ userId, changes }),
      });
      // Pedido inválido nunca vai passar: descarta em vez de travar a fila.
      if (!res.ok && res.status !== 400) return false;
    } catch {
      return false;
    }
    // Tira só o que foi enviado; o que mudou no meio do caminho vai na próxima volta.
    const now = readChecks(userId);
    write(userId, Object.fromEntries(Object.entries(now).filter(([id, v]) => changes[id] !== v)));
  }
}
