"use client";

import { useLinkStatus } from "next/link";
import { cn } from "@/lib/utils";

/** Traço que pulsa no pé do link enquanto a próxima tela não chega. O link precisa ser `relative`. */
export function LinkPending() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-4 bottom-1 h-1 rounded-full bg-brand opacity-0 transition-opacity delay-100",
        pending && "opacity-100 motion-safe:animate-pulse",
      )}
    />
  );
}
