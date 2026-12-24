import { Clock } from "lucide-react";
import Image from "next/image";
import { FoodPattern } from "@/components/brand/food-pattern";
import { LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

export const TIER_LABEL = { classic: "Clássico", simple_special: "Simples e caprichado" } as const;

export const DIET_LABEL: Record<string, string> = {
  vegetarian: "Vegetariano",
  vegan: "Vegano",
  lactose_free: "Sem lactose",
  gluten_free: "Sem glúten",
};

export const MEAL_LABEL: Record<string, string> = {
  breakfast: "Café",
  lunch: "Almoço",
  snack: "Lanche",
  dinner: "Jantar",
  supper: "Ceia",
};

export function formatMinutes(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** Dificuldade em três barrinhas, sempre com o texto ao lado. */
export function Difficulty({ level }: { level: number }) {
  const label = ["", "Fácil", "Médio", "Desafio"][level] ?? "Fácil";
  return (
    <span className="inline-flex items-center gap-1.5" title={`Dificuldade: ${label}`}>
      <span aria-hidden className="flex gap-0.5">
        {[1, 2, 3].map((n) => (
          <span key={n} className={cn("h-3 w-1.5 rounded-full", n > level ? "bg-line/35" : "bg-brand")} />
        ))}
      </span>
      <span>{label}</span>
    </span>
  );
}

export function Duration({ minutes }: { minutes: number }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Clock className="h-4 w-4" aria-hidden />
      <span>
        <span className="sr-only">Tempo total: </span>
        {formatMinutes(minutes)}
      </span>
    </span>
  );
}

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "accent" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border-2 border-line px-2.5 py-0.5 font-display text-xs font-bold",
        tone === "accent" ? "bg-accent text-accent-ink" : "bg-surface text-ink",
      )}
    >
      {children}
    </span>
  );
}

/** Foto do prato; sem foto, um quadro ilustrado com o Dedê. */
export function RecipeImage({
  src,
  alt,
  title,
  priority,
  className,
  sizes,
}: {
  src: string | null;
  alt: string | null;
  title: string;
  priority?: boolean;
  className?: string;
  sizes: string;
}) {
  if (src)
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={src} alt={alt ?? title} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  return (
    <div
      className={cn("relative grid place-items-center overflow-hidden bg-surface-2 text-brand/20", className)}
      role="img"
      aria-label={`Foto de ${title} em breve`}
    >
      <FoodPattern />
      <LogoMark className="relative h-16 w-16 opacity-90" />
    </div>
  );
}
