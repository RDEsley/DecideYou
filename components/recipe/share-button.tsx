"use client";

import { Check, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/** Compartilha a receita: no celular abre o menu do sistema (WhatsApp etc.); no PC copia o link. */
export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = location.href.split("#")[0]!;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: `${title}, no DecideYou`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // cancelado pela pessoa ou sem permissão: nada a fazer
    }
  }

  return (
    <Button variant="outline" size="lg" className="shrink-0 max-sm:px-5" onClick={share}>
      {copied ? <Check className="h-6 w-6" aria-hidden /> : <Share2 className="h-6 w-6" aria-hidden />}
      <span className="max-sm:sr-only" aria-live="polite">
        {copied ? "Link copiado" : "Compartilhar"}
      </span>
    </Button>
  );
}
