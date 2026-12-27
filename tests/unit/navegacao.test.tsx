import { act, cleanup, render, screen } from "@testing-library/react";
import { Activity, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UpdateCheck } from "@/components/pwa/update-check";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { parseOrigin } from "@/lib/navigation/origin";

vi.mock("@/lib/version", () => ({ APP_VERSION: "v1" }));
afterEach(cleanup);

describe("parseOrigin", () => {
  it("volta para a lista de onde a pessoa veio, com os filtros", () => {
    expect(parseOrigin("/hoje?refeicao=jantar")).toEqual({ href: "/hoje?refeicao=jantar", label: "Hoje" });
  });
  it.each([null, "", "/admin", "//site.com", "constructor"])("usa Receitas quando a origem é %o", (href) => {
    expect(parseOrigin(href)).toEqual({ href: "/receitas", label: "Receitas" });
  });
});

function Busy() {
  const [busy, setBusy] = useState(false);
  useResetOnHide(setBusy, false);
  return <button onClick={() => setBusy(true)}>{busy ? "Decidindo…" : "Decide"}</button>;
}

it("botão volta ao normal quando a tela sai e volta", async () => {
  const page = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <Busy />
    </Activity>
  );
  const { rerender } = render(page("visible"));
  await act(async () => screen.getByText("Decide").click());
  expect(screen.getByText("Decidindo…")).toBeTruthy();
  await act(async () => rerender(page("hidden")));
  await act(async () => rerender(page("visible")));
  expect(screen.getByText("Decide")).toBeTruthy();
});

describe("UpdateCheck", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    sessionStorage.clear();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  async function comeBack(version: string) {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ version })),
    );
    render(<UpdateCheck />);
    document.dispatchEvent(new Event("input"));
    vi.advanceTimersByTime(61_000);
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      await vi.advanceTimersByTimeAsync(10);
    });
  }

  it("avisa, sem recarregar, quem já digitou algo", async () => {
    await comeBack("v2");
    expect(screen.getByText("Saiu uma versão nova do app.")).toBeTruthy();
  });

  it("fica quieto quando já está em dia", async () => {
    await comeBack("v1");
    expect(screen.queryByText("Saiu uma versão nova do app.")).toBeNull();
  });
});
