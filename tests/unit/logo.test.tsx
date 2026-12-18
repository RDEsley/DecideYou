import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "@/components/brand/logo";
import { PasswordMeter } from "@/components/auth/password-meter";

describe("Logo", () => {
  it("variante só marca tem nome acessível", () => {
    render(<Logo variant="mark" />);
    expect(screen.getByRole("img", { name: "DecideYou" })).toBeInTheDocument();
  });

  it("variante completa mostra o nome", () => {
    render(<Logo />);
    expect(screen.getByText("Decide")).toBeInTheDocument();
    expect(screen.getByText("You")).toBeInTheDocument();
  });
});

describe("PasswordMeter", () => {
  it("anuncia a força para leitor de tela", () => {
    render(<PasswordMeter password="Cebola-Dourada-2026!" />);
    expect(screen.getByText(/Força da senha/)).toBeInTheDocument();
    expect(screen.getByText("Ótima")).toBeInTheDocument();
  });

  it("não renderiza com senha vazia", () => {
    const { container } = render(<PasswordMeter password="" />);
    expect(container).toBeEmptyDOMElement();
  });
});
