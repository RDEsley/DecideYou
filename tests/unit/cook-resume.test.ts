import { beforeEach, describe, expect, it } from "vitest";
import { resumeScript, saveSession } from "@/lib/kitchen/cook-session";

const session = { servings: 2, step: 0, swaps: {}, missing: [], timers: [] };
const hidesPreview = () => {
  new Function(resumeScript("carbonara", 2, "beginner"))();
  return "resume" in document.documentElement.dataset;
};

describe("resumeScript", () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.resume;
  });

  it("mostra a prévia para quem está começando", () => {
    expect(hidesPreview()).toBe(false);
    saveSession("carbonara", { ...session, density: "beginner" });
    expect(hidesPreview()).toBe(false);
  });

  it.each([{ step: 3 }, { servings: 4 }, { density: "expert" as const }])(
    "esconde a prévia ao retomar %o",
    (change) => {
      saveSession("carbonara", { ...session, ...change });
      expect(hidesPreview()).toBe(true);
    },
  );

  it("ignora sessão vencida e dado estragado", () => {
    saveSession("carbonara", { ...session, step: 3 }, Date.now() - 13 * 60 * 60 * 1000);
    expect(hidesPreview()).toBe(false);
    localStorage.setItem("decideyou:cook:carbonara", "{");
    expect(hidesPreview()).toBe(false);
  });
});
