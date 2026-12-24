import { describe, expect, it } from "vitest";
import { expiryOf, idsByExpiry } from "@/lib/engine/validade";

const TODAY = "2026-12-30";

describe("validade da despensa", () => {
  it.each([
    [null, null],
    ["2026-12-29", "expired"],
    ["2026-12-30", "soon"],
    ["2027-01-02", "soon"],
    ["2027-01-03", null],
  ])("%s → %s", (date, kind) => {
    expect(expiryOf(date, TODAY)).toBe(kind);
  });

  it("vencido não entra em 'use logo', e o que acabou é ignorado", () => {
    const row = (ingredientId: string, expiresOn: string | null, hasIt = true) => ({ ingredientId, expiresOn, hasIt });
    const r = idsByExpiry(
      [row("leite", "2026-12-10"), row("queijo", "2026-12-31"), row("arroz", null), row("creme", "2026-12-31", false)],
      TODAY,
    );
    expect([...r.soon]).toEqual(["queijo"]);
    expect([...r.expired]).toEqual(["leite"]);
  });
});
