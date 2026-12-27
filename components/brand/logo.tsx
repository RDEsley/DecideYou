import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  /** Anima o "check" (respeita prefers-reduced-motion via CSS global). */
  animated?: boolean;
  title?: string;
};

/**
 * Marca do DecideYou: o Dedê, uma panelinha sorrindo de tampa levantada,
 * com um "check" no lugar do puxador (decidido!). Sem contornos, para continuar legível em 16 px.
 * Mesmo desenho de app/icon.svg.
 */
export function LogoMark({ className, animated = false, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className ?? "h-10 w-10"}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="64" height="64" rx="17" fill="#F0704A" />
      <path
        d="M25 11l5.5 5.5L41 6"
        fill="none"
        stroke="#FFD166"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "animate-steam" : undefined}
      />
      <path d="M12 30C13 21.5 20.5 18 32 18s19 3.5 20 12z" fill="#FFD166" />
      <path d="M9 40h46" stroke="#FFF8EE" strokeWidth="6" strokeLinecap="round" />
      <path d="M13 33.5h38V42c0 8.5-6 14.5-14.5 14.5h-9C19 56.5 13 50.5 13 42z" fill="#FFF8EE" />
      <circle cx="25" cy="42" r="2.8" fill="#43291F" />
      <circle cx="39" cy="42" r="2.8" fill="#43291F" />
      <path
        d="M27.5 47c1.2 2 2.7 3 4.5 3s3.3-1 4.5-3"
        fill="none"
        stroke="#43291F"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  markClassName?: string;
  animated?: boolean;
  /** "full" mostra marca + nome; "mark" só a marca. */
  variant?: "full" | "mark";
  /** Cores fixas da marca (para fundos claros fixos, independente do tema). */
  fixedColors?: boolean;
};

export function Logo({ className, markClassName, animated, variant = "full", fixedColors }: LogoProps) {
  if (variant === "mark") {
    return <LogoMark className={markClassName} animated={animated} title="DecideYou" />;
  }
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={markClassName} animated={animated} />
      <span className="font-display text-2xl leading-none font-extrabold tracking-tight">
        <span className={fixedColors ? "text-[#3D3029]" : "text-ink"}>Decide</span>
        <span className={fixedColors ? "text-[#A8402A]" : "text-brand"}>You</span>
      </span>
    </span>
  );
}
