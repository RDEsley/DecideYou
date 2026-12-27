"use client";

import { ChefHat } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, type ButtonStyleProps } from "@/components/ui/button";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { cn } from "@/lib/utils";

/** Entra com uma conta temporária, já com despensa e preferências de exemplo. */
export function GuestButton({ className, ...style }: ButtonStyleProps & { className?: string }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const [pending, setPending] = useState(false);
  useResetOnHide(setPending, false);
  const [error, setError] = useState<string | null>(null);

  async function enter() {
    setError(null);
    setPending(true);
    // Carrega sob demanda: o botão também fica na página inicial, que não precisa desse código.
    const auth = await import("@/lib/auth/client").catch(() => null);
    const failure = auth
      ? (await auth.authCall(() => auth.authClient.$fetch("/sign-in/guest", { method: "POST" }))).error
      : {};
    if (failure) {
      setPending(false);
      setError(auth ? auth.authErrorMessage(failure) : "Não deu para abrir agora. Confira a internet e tente de novo.");
      return;
    }
    router.replace("/hoje");
    router.refresh();
  }

  return (
    <div className={cn("space-y-2", className)}>
      <Button variant="outline" {...style} disabled={pending || !hydrated} onClick={enter}>
        <ChefHat className="h-5 w-5" aria-hidden />
        {pending ? "Montando a cozinha…" : "Experimentar sem conta"}
      </Button>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
