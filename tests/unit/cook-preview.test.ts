import { beforeEach, describe, expect, it } from "vitest";
import { loadSession, previewScript, saveSession } from "@/lib/kitchen/cook-session";

const session = { servings: 2, step: 0, swaps: {}, missing: [], timers: [] };

function open() {
  document.body.innerHTML = `<div id="r"><i data-bar></i>${[0, 1, 2]
    .map((i) => `<p data-step="${i}" ${i ? "hidden" : ""}></p>`)
    .join("")}<button data-go="-1" disabled></button><button data-go="1"><span></span></button></div>`;
  const root = document.getElementById("r")!;
  const code = previewScript("carbonara", { servings: 2, missing: ["sal"] });
  new Function("root", code.replace("document.currentScript.parentElement", "root"))(root);
  return {
    hidden: root.hasAttribute("data-resume"),
    step: () => [...root.querySelectorAll<HTMLElement>("[data-step]")].findIndex((s) => !s.hidden),
    next: () => root.querySelector<HTMLElement>('[data-go="1"] span')!.click(),
    back: () => root.querySelector<HTMLElement>('[data-go="-1"]')!.click(),
  };
}

describe("previewScript", () => {
  beforeEach(() => {
    localStorage.clear();
    window.scrollTo = () => {};
  });

  it("avança, volta e guarda o passo que a tela completa vai ler", () => {
    const page = open();
    expect(page.step()).toBe(0);
    page.next();
    page.next();
    expect(page.step()).toBe(2);
    page.back();
    expect(page.step()).toBe(1);
    expect(loadSession("carbonara")).toMatchObject({ step: 1, servings: 2, missing: ["sal"] });
  });

  it("não passa do último passo: concluir é com a tela completa", () => {
    const page = open();
    for (let i = 0; i < 5; i++) page.next();
    expect(page.step()).toBe(2);
  });

  it("abre no passo guardado e mantém o resto da sessão", () => {
    saveSession("carbonara", { ...session, step: 1, missing: ["ovo"] });
    const page = open();
    expect(page.step()).toBe(1);
    page.next();
    expect(loadSession("carbonara")).toMatchObject({ step: 2, missing: ["ovo"] });
  });

  it.each([{ servings: 4 }, { density: "expert" as const }, { step: 3 }])("se esconde ao retomar %o", (change) => {
    saveSession("carbonara", { ...session, ...change });
    expect(open().hidden).toBe(true);
  });

  it("se esconde quando o aparelho usa o modo Já cozinho", () => {
    localStorage.setItem("decideyou:density", "expert");
    expect(open().hidden).toBe(true);
  });

  it("ignora sessão vencida e dado estragado", () => {
    saveSession("carbonara", { ...session, step: 2 }, Date.now() - 13 * 60 * 60 * 1000);
    expect(open().step()).toBe(0);
    localStorage.setItem("decideyou:cook:carbonara", "{");
    expect(open().step()).toBe(0);
  });
});
