"use client";

import { Check, Copy, MessageCircle, Send, Share2 } from "lucide-react";
import { useState } from "react";
import { Button, buttonClasses, type ButtonStyleProps } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

/**
 * Compartilha uma página. No celular abre o menu do aparelho, onde já estão as conversas da pessoa.
 * No PC (ou sem esse menu) mostra WhatsApp, Telegram e copiar link.
 */
export function ShareButton({
  title,
  text,
  path,
  label = "Compartilhar",
  size = "lg",
  className,
}: {
  title: string;
  text: string;
  /** Caminho no site, ex.: "/receita/carbonara". */
  path: string;
  label?: string;
  size?: ButtonStyleProps["size"];
  className?: string;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState<"ok" | "failed" | null>(null);

  async function share() {
    const link = new URL(path, location.origin).href;
    if (typeof navigator.share === "function" && matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title, text, url: link });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // a pessoa fechou o menu
      }
    }
    setCopied(null);
    setUrl(link);
  }

  async function copy(link: string) {
    try {
      await navigator.clipboard.writeText(link);
      setCopied("ok");
    } catch {
      setCopied("failed");
    }
  }

  const option = cn(buttonClasses({ variant: "outline", size: "lg", block: true }), "justify-start");

  return (
    <>
      <Button variant="outline" size={size} className={cn("max-sm:px-4", className)} onClick={share}>
        <Share2 className="h-5 w-5 shrink-0" aria-hidden /> {label}
      </Button>
      {url ? (
        <Sheet title={label} onClose={() => setUrl(null)}>
          <p className="text-muted">{text}</p>
          <div className="space-y-3">
            <a
              className={option}
              href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
            </a>
            <a
              className={option}
              href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`}
              target="_blank"
              rel="noreferrer"
            >
              <Send className="h-5 w-5" aria-hidden /> Telegram
            </a>
            <button type="button" className={option} onClick={() => copy(url)}>
              {copied === "ok" ? <Check className="h-5 w-5" aria-hidden /> : <Copy className="h-5 w-5" aria-hidden />}
              <span aria-live="polite">{copied === "ok" ? "Link copiado" : "Copiar link"}</span>
            </button>
          </div>
          {copied === "failed" ? (
            <p className="text-sm break-all" role="status">
              Não consegui copiar. Selecione o link: <strong className="select-all">{url}</strong>
            </p>
          ) : null}
        </Sheet>
      ) : null}
    </>
  );
}
