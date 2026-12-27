import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CookMode, type CookModeProps } from "@/components/cook/cook-mode";
import { PersonalData, PersonalProvider, type Personal } from "@/components/recipe/personal";
import type { RecipeIngredientView, RecipeStepView } from "@/lib/catalog/queries";
import { loadSession, saveSession } from "@/lib/kitchen/cook-session";

vi.mock("@/lib/kitchen/outbox", () => ({ sendReport: vi.fn() }));

const step = (id: string, text: string) =>
  ({
    id,
    text,
    sensoryCue: null,
    timerSeconds: null,
    warning: null,
    commonMistake: null,
    technique: null,
    lineIds: ["l1"],
  }) as RecipeStepView;
const props: CookModeProps = {
  recipe: {
    id: "r1",
    slug: "omelete",
    title: "Omelete",
    baseServings: 2,
    items: [
      { id: "l1", name: "Ovo", namePlural: "Ovos", quantity: 2, unit: "un", quantityG: 100, slug: "ovo" },
    ] as unknown as RecipeIngredientView[],
    steps: {
      beginner: [step("a", "Quebre os ovos."), step("b", "Bata."), step("c", "Frite.")],
      expert: [step("d", "Faça.")],
    },
    platingTip: null,
  },
  swapPlan: { initialMissing: [], outcomes: {}, conflicts: {} },
  basicIds: [],
};
const account: Personal = {
  userId: "ana",
  density: "expert",
  favorite: false,
  diaryMeal: null,
  swapPlan: { initialMissing: ["l1"], outcomes: {}, conflicts: { l1: "contém ovo" } },
};
const page = (data?: Personal | "failed") => (
  <PersonalProvider>
    <CookMode {...props} />
    {data ? <PersonalData data={data} /> : null}
  </PersonalProvider>
);
const next = () => act(() => screen.getByRole("button", { name: /Próximo|Terminei/ }).click());

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = () => {};
});
afterEach(cleanup);

it("alergia que chega com o preparo em andamento avisa no passo atual, sem trocar de passo", () => {
  const { rerender } = render(page());
  expect(screen.queryByText(/precisa de ajuste/)).toBeNull();
  next();
  rerender(page(account));
  expect(screen.getByText(/Passo 2 de 3/)).toBeTruthy();
  expect(screen.getByText(/precisa de ajuste/)).toBeTruthy();
  expect(loadSession("omelete")).toMatchObject({ step: 1, density: "beginner", missing: ["l1"] });
});

it("não apaga o que a pessoa já marcou", () => {
  saveSession("omelete", { servings: 2, step: 0, swaps: {}, missing: [], timers: [] });
  render(page(account));
  expect(loadSession("omelete")).toMatchObject({ missing: [] });
});

it("no fim, espera a conta antes de convidar a criar uma", () => {
  saveSession("omelete", { servings: 2, step: 3, density: "beginner", swaps: {}, missing: [], timers: [] });
  const { rerender } = render(page());
  expect(screen.getByText(/Abrindo sua conta/)).toBeTruthy();
  rerender(page("failed"));
  expect(screen.getByText(/Não consegui abrir sua conta/)).toBeTruthy();
  rerender(page({ ...account, userId: null, swapPlan: null }));
  expect(screen.getByText("Criar conta")).toBeTruthy();
});
