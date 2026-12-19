"use client";

import { Download, ShieldOff, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { revokeHealthConsentAction } from "@/app/(app)/actions";
import { Alert } from "@/components/ui/alert";
import { Button, buttonClasses } from "@/components/ui/button";
import { authClient, authErrorMessage } from "@/lib/auth/client";

export function PrivacyPanel({ hasHealthConsent, email }: { hasHealthConsent: boolean; email: string }) {
  const [status, setStatus] = useState<{ tone: "success" | "error" | "info"; text: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <div className="space-y-6">
      {status ? <Alert tone={status.tone}>{status.text}</Alert> : null}

      <Card title="Baixar meus dados" Icon={Download}>
        <p>
          Um arquivo JSON com tudo que guardamos sobre você: conta, preferências, despensa, favoritos, histórico,
          consentimentos e sessões.
        </p>
        <a href="/api/me/export" className={buttonClasses({ variant: "outline" })} download>
          Baixar JSON
        </a>
      </Card>

      <Card title="Consentimento de dados de saúde" Icon={ShieldOff}>
        {hasHealthConsent ? (
          <>
            <p>Você autorizou guardar suas alergias. Ao revogar, apagamos essas informações na hora.</p>
            <Button
              variant="outline"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  await revokeHealthConsentAction();
                  setStatus({ tone: "success", text: "Consentimento revogado e alergias apagadas." });
                })
              }
            >
              Revogar consentimento
            </Button>
          </>
        ) : (
          <p>Nenhum dado de saúde guardado. Você pode autorizar em Perfil › Alergias, se quiser.</p>
        )}
      </Card>

      <Card title="Excluir minha conta" Icon={Trash2} danger>
        <p>
          Apagamos sua conta e todos os seus dados pessoais. Para confirmar, enviamos um link para{" "}
          <strong>{email}</strong>. Isso não pode ser desfeito.
        </p>
        {confirmDelete ? (
          <div className="flex flex-wrap gap-3">
            <Button
              variant="danger"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  const { error } = await authClient.deleteUser({ callbackURL: "/?conta=excluida" });
                  setConfirmDelete(false);
                  setStatus(
                    error
                      ? { tone: "error", text: authErrorMessage(error) }
                      : { tone: "info", text: `Enviamos o link de confirmação para ${email}.` },
                  );
                })
              }
            >
              Sim, enviar o link
            </Button>
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              Cancelar
            </Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setConfirmDelete(true)}>
            Quero excluir minha conta
          </Button>
        )}
      </Card>
    </div>
  );
}

function Card({
  title,
  Icon,
  danger,
  children,
}: {
  title: string;
  Icon: typeof Download;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="cartoon space-y-3 rounded-card bg-surface p-5 sm:p-6">
      <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
        <Icon className={danger ? "h-5 w-5 text-danger" : "h-5 w-5 text-primary"} aria-hidden />
        {title}
      </h2>
      <div className="space-y-3 text-sm">{children}</div>
    </section>
  );
}
