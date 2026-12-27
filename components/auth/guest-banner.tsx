"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { forgetDevice } from "@/components/pwa/pwa";
import { Button } from "@/components/ui/button";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { authCall, authClient } from "@/lib/auth/client";

/** Aviso fixo do modo visitante. Criar conta encerra a visita: o que foi mexido aqui não vai junto. */
export function GuestBanner({ days }: { days: number }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "pending" | "failed">("idle");
  useResetOnHide(setState, "idle");

  async function createAccount() {
    setState("pending");
    const { error } = await authCall(() => authClient.signOut());
    if (error) {
      setState("failed");
      return;
    }
    await forgetDevice().catch(() => {});
    router.replace("/cadastrar");
    router.refresh();
  }

  return (
    <aside aria-label="Modo visitante" className="border-b-2 border-line bg-accent text-accent-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2">
        <p className="text-sm font-semibold">
          <strong>Modo visitante.</strong> A despensa é de exemplo e tudo some em até {days} dias.
        </p>
        <Button variant="outline" size="sm" disabled={state === "pending"} onClick={createAccount}>
          {state === "pending" ? "Abrindo…" : state === "failed" ? "Não deu. Tentar de novo" : "Criar minha conta"}
        </Button>
      </div>
    </aside>
  );
}
