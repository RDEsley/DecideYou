import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  /** Anima o vapor (respeita prefers-reduced-motion via CSS global). */
  animated?: boolean;
  title?: string;
};

/**
 * Marca do DecideYou: o Dedê, uma panelinha que levanta a tampa
 * e solta um "check" no lugar do vapor (decidido!).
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
      <rect width="64" height="64" rx="19" fill="#FF9A7B" />
      <path
        d="M25 12.5l5 5L41 7"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "animate-steam" : undefined}
      />
      {/* alças e corpo */}
      <path d="M9.5 41.5h45" stroke="#4A332A" strokeWidth="6.5" strokeLinecap="round" />
      <path
        d="M14 35.5h36V43c0 7.5-5.5 13-13 13H27c-7.5 0-13-5.5-13-13z"
        fill="#FFFAF3"
        stroke="#4A332A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* tampa levantada */}
      <path
        d="M13.5 32.5C15 25 22 21 31.5 20.5S49 24 51 30.5z"
        fill="#FFD56B"
        stroke="#4A332A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* rosto */}
      <path d="M25.5 43v.5M38.5 43v.5" stroke="#4A332A" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M28.5 48c2 2.2 5 2.2 7 0" fill="none" stroke="#4A332A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20.5 47.5h1M42.5 47.5h1" stroke="#FFB49C" strokeWidth="3.4" strokeLinecap="round" />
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
