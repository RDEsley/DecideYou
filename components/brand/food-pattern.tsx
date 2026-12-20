import { cn } from "@/lib/utils";

/**
 * Padrão de fundo com rabiscos de comida. Puramente decorativo, na cor do texto.
 * É um SVG único em cache usado como máscara: não cria elementos na página.
 */
export function FoodPattern({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      <div className="h-full w-full bg-current [mask-image:url(/brand/pattern.svg)] [mask-size:260px]" />
    </div>
  );
}
