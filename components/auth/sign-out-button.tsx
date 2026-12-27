"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { forgetDevice } from "@/components/pwa/pwa";
import { Button } from "@/components/ui/button";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";

/** No cabeçalho aparece a partir de 640 px; no celular, sair fica no Perfil. */
export function SignOutButton({ className }: { className?: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "pending" | "failed">("idle");
  useResetOnHide(setState, "idle");

  async function signOut() {
    setState("pending");
    // Carrega sob demanda: o botão também vai nas páginas públicas, que não precisam desse código.
    const auth = await import("@/lib/auth/client").catch(() => null);
    const result = auth && (await auth.authCall(() => auth.authClient.signOut()));
    if (!result || result.error) {
      setState("failed");
      return;
    }
    await forgetDevice().catch(() => {});
    router.replace("/entrar");
    router.refresh();
  }

  return (
    <>
      <Button variant="ghost" size="sm" className={className} disabled={state === "pending"} onClick={signOut}>
        <LogOut className="h-4 w-4" aria-hidden />
        {state === "pending" ? "Saindo…" : state === "failed" ? "Não saiu. Tentar de novo" : "Sair"}
      </Button>
      <span role="status" className="sr-only">
        {state === "failed" ? "Não consegui sair. Confira a internet e tente de novo." : ""}
      </span>
    </>
  );
}
