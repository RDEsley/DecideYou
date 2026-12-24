"use client";

import { Download, ShieldOff, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { revokeHealthConsentAction } from "@/app/(app)/actions";
import { attempt } from "@/lib/attempt";
import { Alert } from "@/components/ui/alert";
import { forgetDevice } from "@/components/pwa/pwa";
import { Button, buttonClasses } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Field } from "@/components/ui/field";
import { authCall, authClient, authErrorMessage } from "@/lib/auth/client";

export function PrivacyPanel({
  hasHealthConsent,
  email,
  emailReady,
}: {
  hasHealthConsent: boolean;
  email: string;
  emailReady: boolean;
}) {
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
            <ConfirmButton
              label="Revogar consentimento"
              ask="Revogar e apagar alergias?"
              variant="outline"
              disabled={pending}
              onConfirm={() =>
                startTransition(async () => {
                  const r = await attempt(revokeHealthConsentAction);
                  setStatus(
                    r.ok
                      ? { tone: "success", text: "Consentimento revogado e alergias apagadas." }
                      : { tone: "error", text: r.error },
                  );
                })
              }
            >
              Revogar consentimento
            </ConfirmButton>
          </>
        ) : (
          <p>Nenhum dado de saúde guardado. Você pode autorizar em Perfil › Alergias, se quiser.</p>
        )}
      </Card>

      <Card title="Excluir minha conta" Icon={Trash2} danger>
        <p>
          Apagamos sua conta e todos os seus dados pessoais.{" "}
          {emailReady ? (
            <>
              Para confirmar, enviamos um link para <strong>{email}</strong>.
            </>
          ) : (
            "Para confirmar, pedimos a sua senha."
          )}{" "}
          Isso não pode ser desfeito.
        </p>
        {confirmDelete && !emailReady ? (
          <DeleteWithPassword onCancel={() => setConfirmDelete(false)} />
        ) : confirmDelete ? (
          <div className="flex flex-wrap gap-3">
            <Button
              variant="danger"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  const { error } = await authCall(() =>
                    authClient.deleteUser({ callbackURL: "/entrar?conta=excluida" }),
                  );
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

/** Deploy sem envio de e-mail: a senha confirma e a conta some na hora. */
function DeleteWithPassword({ onCancel }: { onCancel: () => void }) {
  const router = useRouter();
  const [error, setError] = useState<string | undefined>();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password") ?? "");
    if (!password) {
      setError("Digite sua senha para confirmar.");
      return;
    }
    setPending(true);
    const { error: failure } = await authCall(() => authClient.deleteUser({ password }));
    if (failure) {
      setPending(false);
      setError(authErrorMessage(failure));
      return;
    }
    await forgetDevice().catch(() => {});
    router.replace("/entrar?conta=excluida");
    router.refresh();
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      <Field label="Sua senha" name="password" type="password" autoComplete="current-password" error={error} required />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" variant="danger" disabled={pending}>
          {pending ? "Excluindo…" : "Excluir minha conta para sempre"}
        </Button>
        <Button variant="ghost" onClick={onCancel} disabled={pending}>
          Cancelar
        </Button>
      </div>
    </form>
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
        <Icon className={danger ? "h-5 w-5 text-danger" : "h-5 w-5 text-brand"} aria-hidden />
        {title}
      </h2>
      <div className="space-y-3 text-sm">{children}</div>
    </section>
  );
}
