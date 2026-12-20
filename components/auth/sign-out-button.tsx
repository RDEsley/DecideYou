"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { forgetSavedPages } from "@/components/pwa/pwa";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  return (
    <Button
      variant="ghost"
      size="sm"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await forgetSavedPages().catch(() => {});
        // Carrega sob demanda: o botão também vai nas páginas públicas, que não precisam desse código.
        const { authClient } = await import("@/lib/auth/client");
        await authClient.signOut();
        router.replace("/entrar");
        router.refresh();
      }}
    >
      <LogOut className="h-4 w-4" aria-hidden />
      <span className="sr-only sm:not-sr-only">Sair</span>
    </Button>
  );
}
