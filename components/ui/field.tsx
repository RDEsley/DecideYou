"use client";

import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { control } from "./control";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  hint?: ReactNode;
  error?: string;
  trailing?: ReactNode;
};

/** Rótulo em cima de um select, data ou número, com a mesma medida do Field. */
export function Labeled({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={cn("grid gap-1.5 font-display text-sm font-bold text-ink", className)}>
      {label}
      {children}
    </label>
  );
}

export function Field({ label, hint, error, trailing, className, id: idProp, ...props }: FieldProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="font-display text-sm font-bold text-ink">
          {label}
        </label>
        {trailing}
      </div>
      <InputWithAddon
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        className={className}
        {...props}
      />
      {hint && !error ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm font-semibold text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function InputWithAddon({ type, className, ...props }: ComponentProps<"input">) {
  const [visible, setVisible] = useState(false);
  if (type !== "password") {
    return <input type={type} className={cn(control, className)} {...props} />;
  }
  return (
    <div className="relative">
      <input type={visible ? "text" : "password"} className={cn(control, "pr-12", className)} {...props} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="absolute inset-y-0 right-1.5 my-auto grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink"
        aria-label={visible ? "Esconder senha" : "Mostrar senha"}
        aria-pressed={visible}
      >
        {visible ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />}
      </button>
    </div>
  );
}
