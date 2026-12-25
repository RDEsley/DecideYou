import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cookReportSchema, type CookReport } from "@/lib/kitchen/cook-report";
import { clearSession, formatClock, loadSession, saveSession, stepInOtherMode } from "@/lib/kitchen/cook-session";
import { flushOutbox, readOutbox, sendReport } from "@/lib/kitchen/outbox";

const ANA = "0198f0a0-0000-7000-8000-000000000001";
const BIA = "0198f0a0-0000-7000-8000-000000000002";
const report = (n: number, userId = ANA): CookReport => ({
  id: `0198f0a0-0000-7000-8000-0000000001${String(n).padStart(2, "0")}`,
  userId,
  recipeId: "0198f0a0-0000-7000-8000-000000000003",
  cookedAt: "2026-12-19T12:00:00.000Z",
  servings: 2,
  rating: 4,
  wouldRepeat: true,
  notes: "",
  substitutions: [],
  usedUp: [],
});

const respond = (status: number) => vi.fn(async () => new Response("{}", { status }));
const offline = () =>
  vi.fn(async () => {
    throw new TypeError("offline");
  });

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe("fila offline", () => {
  it("enviado sai da fila; sem rede ou sessão vencida fica", async () => {
    vi.stubGlobal("fetch", respond(200));
    expect(await sendReport(report(1))).toBe("sent");
    expect(readOutbox()).toEqual([]);

    vi.stubGlobal("fetch", offline());
    expect(await sendReport(report(2))).toBe("queued");
    vi.stubGlobal("fetch", respond(401));
    expect(await sendReport(report(3))).toBe("queued");
    expect(readOutbox()).toHaveLength(2);
  });

  it("recusa definitiva não trava a fila", async () => {
    vi.stubGlobal("fetch", respond(404));
    expect(await sendReport(report(1))).toBe("failed");
    expect(readOutbox()).toEqual([]);
  });

  it("reenvia só o que é da conta atual", async () => {
    vi.stubGlobal("fetch", offline());
    await sendReport(report(1));
    await sendReport(report(2, BIA));
    vi.stubGlobal("fetch", respond(200));
    expect(await flushOutbox(ANA)).toBe(1);
    expect(readOutbox().map((r) => r.userId)).toEqual([BIA]);
  });

  it("fila corrompida não derruba o app", () => {
    localStorage.setItem("decideyou:outbox", "{oops");
    expect(readOutbox()).toEqual([]);
  });
});

describe("sessão do modo cozinha", () => {
  const session = { servings: 4, step: 2, swaps: {}, missing: ["x"], timers: [] };

  it("lembra o passo por 12 horas", () => {
    saveSession("strogonoff", session, 1000);
    expect(loadSession("strogonoff", 2000)).toMatchObject(session);
    expect(loadSession("strogonoff", 1000 + 13 * 3_600_000)).toBeNull();
    expect(loadSession("outra")).toBeNull();
    clearSession("strogonoff");
    expect(loadSession("strogonoff", 2000)).toBeNull();
  });

  it("ignora dados estragados", () => {
    localStorage.setItem("decideyou:cook:x", "não é json");
    expect(loadSession("x")).toBeNull();
    localStorage.setItem("decideyou:cook:x", '{"step":1}');
    expect(loadSession("x")).toBeNull();
  });

  it("formata o relógio", () => {
    expect([formatClock(65), formatClock(3725), formatClock(0.2), formatClock(-5)]).toEqual([
      "1:05",
      "1:02:05",
      "0:01",
      "0:00",
    ]);
  });
});

describe("cookReportSchema", () => {
  it("aceita o registro do app e recusa valores fora da faixa", () => {
    expect(cookReportSchema.safeParse(report(1)).success).toBe(true);
    expect(cookReportSchema.safeParse({ ...report(1), rating: 6 }).success).toBe(false);
    expect(cookReportSchema.safeParse({ ...report(1), servings: 0 }).success).toBe(false);
  });
});

describe("trocar de modo no meio da receita", () => {
  it("volta para o ponto equivalente, sem pular passo", () => {
    expect(stepInOtherMode(0, 4, 10)).toBe(0);
    expect(stepInOtherMode(2, 4, 10)).toBe(5);
    expect(stepInOtherMode(9, 10, 4)).toBe(3);
  });
  it("quem já terminou continua no fim", () => {
    expect(stepInOtherMode(4, 4, 10)).toBe(10);
    expect(stepInOtherMode(12, 10, 10)).toBe(10);
  });
});
