import { passwordStrength } from "@/lib/auth/password-policy";
import { cn } from "@/lib/utils";

const LABELS = ["", "Fraca", "Ok", "Boa", "Ótima"] as const;
const COLORS = ["", "bg-danger", "bg-accent", "bg-secondary-soft", "bg-secondary"] as const;

export function PasswordMeter({ password }: { password: string }) {
  const score = passwordStrength(password);
  if (!password) return null;
  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <div className="flex flex-1 gap-1.5" aria-hidden>
        {[1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={cn(
              "h-2 flex-1 rounded-full border border-ink/40 transition-colors",
              i <= score ? COLORS[score] : "bg-surface-2",
            )}
          />
        ))}
      </div>
      <span className="w-12 text-right text-xs font-bold text-muted">
        <span className="sr-only">Força da senha: </span>
        {LABELS[score] || "Fraca"}
      </span>
    </div>
  );
}
