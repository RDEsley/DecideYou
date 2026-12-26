"use client";

import { Download, EllipsisVertical, Share, SquarePlus, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Button, type ButtonStyleProps } from "@/components/ui/button";
import { iconButtonClasses } from "@/components/ui/icon-button";
import { Sheet } from "@/components/ui/sheet";
import {
  installState,
  isInstallSnoozed,
  onInstallChange,
  promptInstall,
  snoozeInstall,
  type InstallState,
} from "@/lib/install";

const INVITE_DELAY_MS = 6000;

const useInstall = () => useSyncExternalStore<InstallState | null>(onInstallChange, installState, () => null);

/** Botão fixo (perfil e rodapé). Some quando o app já está instalado e aberto como app. */
export function InstallButton({ size, className }: Pick<ButtonStyleProps, "size"> & { className?: string }) {
  const state = useInstall();
  const [help, setHelp] = useState(false);
  if (!state || state === "installed") return null;
  return (
    <>
      <Button
        variant="secondary"
        size={size}
        className={className}
        onClick={() => (state === "ready" ? void promptInstall() : setHelp(true))}
      >
        <Download className="h-5 w-5" aria-hidden /> Instalar o app
      </Button>
      {help ? <InstallHelp ios={state === "ios"} onClose={() => setHelp(false)} /> : null}
    </>
  );
}

/** Convite no celular, alguns segundos depois de abrir. "Agora não" vale por 14 dias. */
export function InstallInvite() {
  const state = useInstall();
  const pathname = usePathname();
  const [due, setDue] = useState(false);
  const [closed, setClosed] = useState(false);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: coarse)").matches || isInstallSnoozed()) return;
    const timer = setTimeout(() => setDue(true), INVITE_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  function close() {
    snoozeInstall();
    setClosed(true);
  }

  if (help) return <InstallHelp ios onClose={() => setHelp(false)} />;
  // Sem aviso do navegador, o app pode já estar instalado: aí não convido, só o botão fixo ajuda.
  // As boas-vindas são um passo a passo: nada por cima.
  if (!due || closed || pathname === "/boas-vindas" || (state !== "ready" && state !== "ios")) return null;
  return (
    <section
      aria-label="Instalar o app"
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-card bg-surface p-4 cartoon"
    >
      <div className="flex items-start gap-3">
        <LogoMark className="h-12 w-12 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg leading-tight font-extrabold">Deixe o DecideYou na tela inicial</p>
          <p className="text-sm text-muted">
            Abre com um toque, não ocupa quase nada e as receitas vistas abrem sem internet.
          </p>
        </div>
        <button type="button" aria-label="Fechar convite" onClick={close} className={iconButtonClasses()}>
          <X className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Button variant="outline" className="px-3" onClick={close}>
          Agora não
        </Button>
        <Button
          className="px-3"
          onClick={() => {
            close();
            if (state === "ready") void promptInstall();
            else setHelp(true);
          }}
        >
          <Download className="h-5 w-5" aria-hidden /> Instalar
        </Button>
      </div>
    </section>
  );
}

function InstallHelp({ ios, onClose }: { ios: boolean; onClose: () => void }) {
  const icon = "mx-1 inline h-5 w-5 align-text-bottom";
  return (
    <Sheet title="Instalar o app" onClose={onClose}>
      <ol className="list-decimal space-y-3 pl-6 text-lg marker:font-display marker:font-extrabold">
        {ios ? (
          <>
            <li>
              Toque em Compartilhar
              <Share className={icon} aria-hidden /> no menu do navegador.
            </li>
            <li>
              Role e escolha <strong>Adicionar à Tela de Início</strong>
              <SquarePlus className={icon} aria-hidden />.
            </li>
            <li>
              Toque em <strong>Adicionar</strong>. Pronto!
            </li>
          </>
        ) : (
          <>
            <li>
              Abra o menu do navegador
              <EllipsisVertical className={icon} aria-hidden />.
            </li>
            <li>
              Escolha <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.
            </li>
            <li>Confirme. O ícone aparece junto dos outros apps.</li>
          </>
        )}
      </ol>
      <p className="text-sm text-muted">
        Não achou a opção? Se você abriu o link dentro do WhatsApp ou do Instagram, abra primeiro no{" "}
        {ios ? "Safari" : "Chrome"}.
      </p>
      <Button block onClick={onClose}>
        Entendi
      </Button>
    </Sheet>
  );
}
