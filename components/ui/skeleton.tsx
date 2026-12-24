import { cn } from "@/lib/utils";

/** Espaço reservado enquanto o conteúdo carrega. O tamanho vem de quem usa. */
export function Skeleton({ className = "h-96" }: { className?: string }) {
  return (
    <div role="status" className={cn("rounded-card bg-surface-2 motion-safe:animate-pulse", className)}>
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
