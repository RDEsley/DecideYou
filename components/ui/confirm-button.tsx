"use client";

import { useEffect, useState, type ReactNode } from "react";
import { buttonClasses } from "./button";
import { iconButtonClasses } from "./icon-button";

const ASK_MS = 4000;

/**
 * Ação que apaga algo: o primeiro toque pergunta no próprio botão, o segundo confirma.
 * Sem resposta em 4 segundos (ou ao sair do botão), volta ao normal.
 */
export function ConfirmButton({
  label,
  ask,
  onConfirm,
  disabled,
  icon,
  children,
  variant = "ghost",
}: {
  /** Nome da ação para leitor de tela, ex.: "Tirar arroz da lista". */
  label: string;
  /** Pergunta curta mostrada no lugar, ex.: "Tirar?". */
  ask: string;
  onConfirm: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  /** Texto do botão; sem ele, aparece só o ícone. */
  children?: ReactNode;
  variant?: "ghost" | "outline";
}) {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!asking) return;
    const timer = setTimeout(() => setAsking(false), ASK_MS);
    return () => clearTimeout(timer);
  }, [asking]);

  return (
    <>
      <button
        type="button"
        aria-label={asking ? `${label}: toque de novo para confirmar` : label}
        disabled={disabled}
        onBlur={() => setAsking(false)}
        onClick={() => {
          setAsking(!asking);
          if (asking) onConfirm();
        }}
        className={
          asking || children ? buttonClasses({ variant: asking ? "danger" : variant, size: "sm" }) : iconButtonClasses()
        }
      >
        {asking ? (
          ask
        ) : (
          <>
            {icon}
            {children}
          </>
        )}
      </button>
      <span role="status" className="sr-only">
        {asking ? "Toque de novo para confirmar." : ""}
      </span>
    </>
  );
}
