import { describe, expect, it } from "vitest";
import { GUEST_PANTRY, GUEST_PREFERENCES, guestCutoff, guestEmail, guestExpiry, isGuestEmail } from "@/lib/auth/guest";
import { preferencesSchema } from "@/lib/validators/preferences";
import { INGREDIENTS } from "@/seed";

describe("modo visitante", () => {
  it("reconhece só o e-mail reservado", () => {
    expect(isGuestEmail(guestEmail("abc"))).toBe(true);
    expect(isGuestEmail(" ABC@Visitante.INVALID ")).toBe(true);
    expect(isGuestEmail("ana@exemplo.com")).toBe(false);
    expect(isGuestEmail("visitante.invalid@exemplo.com")).toBe(false);
  });

  it("a despensa de exemplo só usa ingredientes do catálogo, sem repetir", () => {
    const slugs = new Set(INGREDIENTS.map((i) => i.slug));
    expect(GUEST_PANTRY.filter((s) => !slugs.has(s))).toEqual([]);
    expect(new Set(GUEST_PANTRY).size).toBe(GUEST_PANTRY.length);
  });

  it("as preferências de exemplo são válidas e sem dado de saúde", () => {
    expect(preferencesSchema.safeParse(GUEST_PREFERENCES).success).toBe(true);
    expect(GUEST_PREFERENCES.allergens).toEqual([]);
  });

  it("validade usa o dia do Brasil", () => {
    expect(guestExpiry("tomate", new Date("2026-12-26T01:00:00Z"))).toBe("2026-12-28");
    expect(guestExpiry("cebola", new Date())).toBeNull();
  });

  it("a conta vence em 7 dias", () => {
    expect(guestCutoff(new Date("2026-12-25T12:00:00Z")).toISOString()).toBe("2026-12-18T12:00:00.000Z");
  });
});
