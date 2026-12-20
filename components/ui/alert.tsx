import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "error" | "success" | "info";

const tones: Record<Tone, { cls: string; Icon: typeof Info }> = {
  error: { cls: "bg-[color-mix(in_srgb,var(--danger)_14%,var(--surface))] text-ink", Icon: AlertTriangle },
  success: { cls: "bg-[color-mix(in_srgb,var(--success)_14%,var(--surface))] text-ink", Icon: CheckCircle2 },
  info: { cls: "bg-[color-mix(in_srgb,var(--info)_14%,var(--surface))] text-ink", Icon: Info },
};

/** Mensagem com ícone + texto (nada transmitido só por cor). */
export function Alert({
  tone = "info",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  const { cls, Icon } = tones[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2.5 rounded-2xl border-2 border-line px-4 py-3 text-sm font-semibold",
        cls,
        className,
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <div>{children}</div>
    </div>
  );
}
