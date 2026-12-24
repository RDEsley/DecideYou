import { describe, expect, it } from "vitest";
import { checkPassword, passwordStrength } from "@/lib/auth/password-policy";
import { safeNext } from "@/lib/auth/safe-next";
import { signUpSchema, resetSchema } from "@/lib/validators/auth";

describe("política de senha", () => {
  it("recusa senhas curtas", () => {
    expect(checkPassword("abc123")).toEqual({ ok: false, reason: expect.stringContaining("10") });
  });

  it("recusa senhas comuns, ignorando maiúsculas", () => {
    expect(checkPassword("SENHA12345").ok).toBe(false);
    expect(checkPassword("1234567890").ok).toBe(false);
  });

  it("recusa repetição de um caractere só", () => {
    expect(checkPassword("zzzzzzzzzzzz").ok).toBe(false);
  });

  it("aceita uma frase-senha", () => {
    expect(checkPassword("cebola-dourada-no-ponto")).toEqual({ ok: true });
  });

  it("recusa senhas gigantes", () => {
    expect(checkPassword("a".repeat(129) + "b").ok).toBe(false);
  });

  it("força cresce com tamanho e variedade", () => {
    expect(passwordStrength("")).toBe(0);
    expect(passwordStrength("1234567890")).toBeLessThanOrEqual(1);
    expect(passwordStrength("Cebola-Dourada-2026!")).toBe(4);
  });
});

describe("safeNext (sem open redirect)", () => {
  it.each([
    ["/hoje", "/hoje"],
    ["/receita/strogonoff?porcoes=4", "/receita/strogonoff?porcoes=4"],
    ["//evil.com", "/hoje"],
    ["/\\evil.com", "/hoje"],
    ["https://evil.com", "/hoje"],
    ["javascript:alert(1)", "/hoje"],
    ["/ok\r\nSet-Cookie: x", "/hoje"],
    ["/\t/evil.com", "/hoje"],
    ["/ok\\evil.com", "/hoje"],
    [undefined, "/hoje"],
    [["/a", "/b"], "/hoje"],
  ])("%s → %s", (input, expected) => {
    expect(safeNext(input)).toBe(expected);
  });
});

describe("validação de cadastro", () => {
  const valid = { name: "Ana", email: "  ANA@Exemplo.com ", password: "cebola-dourada-no-ponto", terms: true };

  it("normaliza o e-mail", () => {
    const r = signUpSchema.parse(valid);
    expect(r.email).toBe("ana@exemplo.com");
  });

  it("exige aceite dos termos", () => {
    expect(signUpSchema.safeParse({ ...valid, terms: false }).success).toBe(false);
  });

  it("exige senhas iguais na redefinição", () => {
    const r = resetSchema.safeParse({ password: "cebola-dourada-no-ponto", confirm: "outra-coisa-qualquer" });
    expect(r.success).toBe(false);
  });
});
