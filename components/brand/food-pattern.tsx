import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Padrão de fundo com rabiscos de comida (tomate, ovo, cenoura, alho,
 * manjericão, pimenta, queijo, colher de pau, fouet e panela).
 * Puramente decorativo: aria-hidden e cor herdada do tema.
 */
export function FoodPattern({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={`food-${id}`} width="260" height="260" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {/* tomate */}
            <g transform="translate(18 20)">
              <circle cx="18" cy="20" r="15" />
              <path d="M11 8c3 2 5 2 7 0 2 2 4 2 7 0M18 5v-4" />
              <path d="M10 22c1 4 4 6 7 7" />
            </g>
            {/* ovo */}
            <g transform="translate(110 14)">
              <path d="M16 2C8 2 2 16 2 24a14 14 0 0 0 28 0C30 16 24 2 16 2z" />
              <path d="M9 24a7 7 0 0 0 5 6" />
            </g>
            {/* cenoura */}
            <g transform="translate(190 24)">
              <path d="M8 40 30 10c3-3 8 2 5 5L10 42c-2 2-4 0-2-2z" />
              <path d="M31 9c0-5 3-8 6-8M33 11c4-2 8-1 10 1M20 22l4 3M15 29l4 3" />
            </g>
            {/* alho */}
            <g transform="translate(28 108)">
              <path d="M18 2c-2 6-14 12-14 24a14 14 0 0 0 28 0C32 14 20 8 18 2z" />
              <path d="M18 14v24M11 20c-2 6-2 12 1 18M25 20c2 6 2 12-1 18" />
            </g>
            {/* folha de manjericão */}
            <g transform="translate(112 102)">
              <path d="M4 34C4 14 22 2 38 4c2 18-12 34-34 30z" />
              <path d="M4 34 26 14M14 24l-2-8M20 19l6 2" />
            </g>
            {/* pimenta */}
            <g transform="translate(196 104)">
              <path d="M8 10c10 0 26 10 30 28-14-6-30-14-30-28z" />
              <path d="M8 10C6 6 6 3 9 1M6 12c-3-1-5 0-6 2" />
            </g>
            {/* queijo */}
            <g transform="translate(20 196)">
              <path d="M2 30 34 8l10 10v20H2z" />
              <circle cx="14" cy="28" r="3" />
              <circle cx="30" cy="24" r="2.5" />
              <circle cx="36" cy="32" r="2" />
            </g>
            {/* colher de pau */}
            <g transform="translate(104 188)">
              <ellipse cx="10" cy="12" rx="8" ry="11" />
              <path d="M14 22 40 54" />
            </g>
            {/* fouet */}
            <g transform="translate(150 186)">
              <path d="M6 56 18 36" />
              <path d="M18 36c-8-8-6-30 8-34 10 4 6 26-8 34z" />
              <path d="M18 36c2-10 4-22 8-34" />
            </g>
            {/* panela */}
            <g transform="translate(196 196)">
              <path d="M4 14h40v14c0 7-5 12-12 12H16C9 40 4 35 4 28z" />
              <path d="M4 18H0M44 18h6M10 14c2-6 8-9 14-9s12 3 14 9M24 5V2" />
            </g>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#food-${id})`} />
    </svg>
  );
}
