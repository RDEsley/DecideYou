import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  /** Anima o vapor (respeita prefers-reduced-motion via CSS global). */
  animated?: boolean;
  title?: string;
};

/**
 * Marca do DecideYou: o Dedê, uma panelinha com tampa-chapéu,
 * de onde sai um vapor em forma de "check" (decidido!).
 */
export function LogoMark({ className, animated = false, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-10 w-10", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {/* sombra cartoon */}
      <rect x="5" y="5" width="56" height="56" rx="16" fill="#2B2118" />
      {/* fundo tomate */}
      <rect x="2" y="2" width="56" height="56" rx="16" fill="#C93A17" stroke="#2B2118" strokeWidth="2.5" />
      {/* vapor-check */}
      <path
        d="M24 10.5l4 4L37 5.5"
        fill="none"
        stroke="#FFF8EE"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "animate-steam" : undefined}
      />
      <g transform="translate(0 2)">
        {/* alças */}
        <rect x="7" y="33" width="8" height="5" rx="2.5" fill="#FFF8EE" stroke="#2B2118" strokeWidth="2.2" />
        <rect x="45" y="33" width="8" height="5" rx="2.5" fill="#FFF8EE" stroke="#2B2118" strokeWidth="2.2" />
        {/* corpo da panela */}
        <path
          d="M13 31h34v8.5c0 6-4.5 10.5-10.5 10.5h-13C17.5 50 13 45.5 13 39.5z"
          fill="#FFF8EE"
          stroke="#2B2118"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* tampa (chapéu) */}
        <path
          d="M12 31c1.5-7.5 9-11.5 18-11.5S46.5 23.5 48 31z"
          fill="#FFC145"
          stroke="#2B2118"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="18.5" r="2.6" fill="#FFC145" stroke="#2B2118" strokeWidth="2.2" />
        {/* rosto */}
        <circle cx="24.5" cy="38.5" r="2.1" fill="#2B2118" />
        <circle cx="35.5" cy="38.5" r="2.1" fill="#2B2118" />
        <circle cx="25.2" cy="37.8" r="0.6" fill="#FFF8EE" />
        <circle cx="36.2" cy="37.8" r="0.6" fill="#FFF8EE" />
        <path d="M27 43.2c1.8 1.8 4.2 1.8 6 0" fill="none" stroke="#2B2118" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="20.5" cy="42.5" rx="2" ry="1.2" fill="#F2542D" opacity="0.55" />
        <ellipse cx="39.5" cy="42.5" rx="2" ry="1.2" fill="#F2542D" opacity="0.55" />
      </g>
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
        <span className={fixedColors ? "text-[#2B2118]" : "text-ink"}>Decide</span>
        <span className={fixedColors ? "text-[#C93A17]" : "text-primary"}>You</span>
      </span>
    </span>
  );
}
