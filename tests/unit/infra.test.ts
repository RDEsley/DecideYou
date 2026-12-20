import { describe, expect, it } from "vitest";
import { uuidv7 } from "@/lib/db/uuid";
import { parseServerEnv } from "@/lib/env.schema";

describe("uuidv7", () => {
  it("gera UUID versão 7 válido", () => {
    const id = uuidv7();
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it("é ordenável pelo tempo", () => {
    const a = uuidv7(1_700_000_000_000);
    const b = uuidv7(1_700_000_000_001);
    expect(a < b).toBe(true);
  });

  it("não repete", () => {
    const set = new Set(Array.from({ length: 1000 }, () => uuidv7(1)));
    expect(set.size).toBe(1000);
  });
});

describe("validação de ambiente", () => {
  const base = {
    DATABASE_URL: "postgres://u:p@host/db",
    BETTER_AUTH_SECRET: "x".repeat(32),
    BETTER_AUTH_URL: "http://localhost:3000",
    NEXT_PUBLIC_APP_URL: "http://localhost:3000",
  };

  it("aceita o mínimo em desenvolvimento", () => {
    expect(parseServerEnv({ ...base, NODE_ENV: "development" }).EMAIL_FROM).toContain("DecideYou");
  });

  it("trata string vazia como ausente", () => {
    expect(() => parseServerEnv({ ...base, DATABASE_URL: "" })).toThrow(/DATABASE_URL/);
  });

  it("exige segredo forte", () => {
    expect(() => parseServerEnv({ ...base, BETTER_AUTH_SECRET: "curto" })).toThrow(/32/);
  });

  it("exige Resend em produção", () => {
    expect(() => parseServerEnv({ ...base, NODE_ENV: "production" })).toThrow(/RESEND_API_KEY/);
    // Na Vercel sobe sem a chave, com cadastro sem confirmação de e-mail.
    expect(() => parseServerEnv({ ...base, NODE_ENV: "production", VERCEL: "1" })).not.toThrow();
  });
});
