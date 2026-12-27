import { act, cleanup, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RefreshOnReturn } from "@/components/pwa/refresh-on-return";
import { useServerUpdate } from "@/lib/hooks/use-server-update";
import type { CookReport } from "@/lib/kitchen/cook-report";
import { sendReport } from "@/lib/kitchen/outbox";
import { flushChecks, queueChecks, readChecks } from "@/lib/planning/check-queue";
import { changedFields } from "@/lib/preferences/changed-fields";

const refresh = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function Copy({ data, busy }: { data: string[]; busy: boolean }) {
  const [items, setItems] = useState(data);
  useServerUpdate(data, busy, setItems);
  return <button onClick={() => setItems(["edição"])}>{items.join()}</button>;
}

describe("useServerUpdate", () => {
  it("mantém a edição até chegar dado novo, e espera o que está salvando", () => {
    const first = ["a"];
    const { rerender } = render(<Copy data={first} busy={false} />);
    act(() => screen.getByRole("button").click());
    rerender(<Copy data={first} busy={false} />);
    expect(screen.getByRole("button").textContent).toBe("edição");
    const second = ["b"];
    rerender(<Copy data={second} busy />);
    expect(screen.getByRole("button").textContent).toBe("edição");
    rerender(<Copy data={second} busy={false} />);
    expect(screen.getByRole("button").textContent).toBe("b");
  });
});

it("changedFields devolve só o que o servidor mudou, para não regravar alergia revogada", () => {
  const before = { name: "Ana", allergens: ["egg"], consent: true };
  expect(changedFields(before, { name: "Ana", allergens: [], consent: false })).toEqual({
    allergens: [],
    consent: false,
  });
  expect(changedFields(before, { ...before, allergens: ["egg"] })).toEqual({});
});

describe("RefreshOnReturn", () => {
  const show = (state: "visible" | "hidden") => {
    vi.spyOn(document, "visibilityState", "get").mockReturnValue(state);
    document.dispatchEvent(new Event("visibilitychange"));
  };
  it("só busca de novo depois de um bom tempo fora", () => {
    vi.useFakeTimers();
    refresh.mockClear();
    render(<RefreshOnReturn />);
    show("hidden");
    vi.advanceTimersByTime(60_000);
    show("visible");
    expect(refresh).not.toHaveBeenCalled();
    show("hidden");
    vi.advanceTimersByTime(11 * 60_000);
    show("visible");
    expect(refresh).toHaveBeenCalledTimes(1);
  });
});

describe("aparelho sem espaço para guardar", () => {
  const report = { id: "r1", userId: "ana" } as CookReport;
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("cheio", "QuotaExceededError");
    });
  });

  it("com internet o registro é enviado; sem internet avisa que falhou em vez de dizer que guardou", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}")));
    expect(await sendReport(report)).toBe("sent");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    expect(await sendReport(report)).toBe("failed");
  });

  it("a marcação da lista de compras ainda chega ao servidor", async () => {
    const send = vi.fn().mockResolvedValue(new Response("{}"));
    vi.stubGlobal("fetch", send);
    queueChecks("ana", ["1"], true);
    expect(readChecks("ana")).toEqual({ 1: true });
    expect(await flushChecks("ana")).toBe(true);
    expect(send).toHaveBeenCalledTimes(1);
    expect(readChecks("ana")).toEqual({});
  });
});
