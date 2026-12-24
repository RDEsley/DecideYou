import { beforeEach, describe, expect, it, vi } from "vitest";
import { attempt, OFFLINE } from "@/lib/attempt";
import { authCall, authErrorMessage } from "@/lib/auth/client";
import { deviceName } from "@/lib/auth/device";
import { clearAllSessions, loadSession, saveSession } from "@/lib/kitchen/cook-session";
import { changePasswordSchema, fieldErrors } from "@/lib/validators/auth";

const offline = async () => {
  throw new TypeError("Failed to fetch");
};

describe("sem internet nenhuma tela fica presa", () => {
  it("ação do servidor vira resposta de erro", async () => {
    expect(await attempt(offline)).toEqual({ ok: false, error: OFFLINE });
    expect(await attempt(async () => ({ ok: true as const, count: 2 }))).toEqual({ ok: true, count: 2 });
  });

  it("redirecionamento do Next segue o caminho dele", async () => {
    const { redirect } = await vi.importActual<typeof import("next/navigation")>("next/navigation");
    await expect(attempt(async () => redirect("/entrar"))).rejects.toThrow("NEXT_REDIRECT");
  });

  it("chamada de conta também, com mensagem que diz o que fazer", async () => {
    const { error } = await authCall(offline);
    expect(authErrorMessage(error)).toBe(OFFLINE);
  });
});

describe("troca de senha", () => {
  const valid = { current: "antiga", password: "cebola-dourada-no-ponto", confirm: "cebola-dourada-no-ponto" };
  const errorsOf = (over: Partial<typeof valid>) => {
    const r = changePasswordSchema.safeParse({ ...valid, ...over });
    return r.success ? {} : fieldErrors(r.error);
  };

  it("aceita senha forte repetida igual", () => expect(errorsOf({})).toEqual({}));
  it.each([
    [{ current: "" }, "current"],
    [{ confirm: "outra" }, "confirm"],
    [{ password: "curta", confirm: "curta" }, "password"],
    [{ current: valid.password }, "password"],
  ])("%o → erro em %s", (over, field) => expect(Object.keys(errorsOf(over))).toEqual([field]));
});

describe("deviceName", () => {
  const chrome = "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36";
  it.each([
    [`Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${chrome}`, "Chrome no Windows"],
    [`Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${chrome} Edg/143.0`, "Edge no Windows"],
    [`Mozilla/5.0 (Linux; Android 16) ${chrome}`, "Chrome no Android"],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) Version/19.0 Mobile Safari/604.1", "Safari no iPhone"],
    ["curl/8", "Aparelho não identificado"],
    [null, "Aparelho não identificado"],
  ])("%s → %s", (ua, name) => expect(deviceName(ua)).toBe(name));
});

describe("sair da conta", () => {
  beforeEach(() => localStorage.clear());
  it("apaga todas as receitas em andamento e só elas", () => {
    const session = { servings: 2, step: 1, swaps: {}, missing: [], timers: [] };
    saveSession("bolo", session);
    saveSession("risoto", session);
    localStorage.setItem("decideyou:theme", "dark");
    clearAllSessions();
    expect(loadSession("bolo")).toBeNull();
    expect(loadSession("risoto")).toBeNull();
    expect(localStorage.getItem("decideyou:theme")).toBe("dark");
  });
});
