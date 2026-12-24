"use client";

import { KeyRound, MonitorSmartphone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { PasswordMeter } from "@/components/auth/password-meter";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Field } from "@/components/ui/field";
import { Panel } from "@/components/ui/panel";
import { authCall, authClient, authErrorMessage } from "@/lib/auth/client";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth/password-policy";
import { changePasswordSchema, fieldErrors, type FieldErrors } from "@/lib/validators/auth";

type Device = { id: string; name: string; lastSeen: string; current: boolean };

export function SecurityPanel({ hasPassword, devices }: { hasPassword: boolean; devices: Device[] }) {
  return (
    <div className="space-y-6">
      <Panel title="Trocar senha" Icon={KeyRound}>
        {hasPassword ? (
          <PasswordForm />
        ) : (
          <p>Você entra com o Google, então não há senha do DecideYou para trocar. A segurança fica na conta Google.</p>
        )}
      </Panel>
      <Devices devices={devices} />
    </div>
  );
}

type Values = { current: string; password: string; confirm: string };

function PasswordForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors<Values>>({});
  const [status, setStatus] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus(null);
    const parsed = changePasswordSchema.safeParse(Object.fromEntries(new FormData(form)));
    setErrors(parsed.success ? {} : fieldErrors(parsed.error));
    if (!parsed.success) return;
    setPending(true);
    const { error } = await authCall(() =>
      authClient.changePassword({
        currentPassword: parsed.data.current,
        newPassword: parsed.data.password,
        revokeOtherSessions: true,
      }),
    );
    setPending(false);
    if (error?.code === "INVALID_PASSWORD") {
      setErrors({ current: authErrorMessage(error) });
      return;
    }
    if (error) {
      setStatus({ tone: "error", text: authErrorMessage(error) });
      return;
    }
    form.reset();
    setPassword("");
    setStatus({ tone: "success", text: "Senha trocada. Os outros aparelhos vão precisar entrar de novo." });
    router.refresh();
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      {status ? <Alert tone={status.tone}>{status.text}</Alert> : null}
      <Field
        label="Senha atual"
        name="current"
        type="password"
        autoComplete="current-password"
        error={errors.current}
        required
      />
      <div className="space-y-2">
        <Field
          label="Nova senha"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder={`Pelo menos ${MIN_PASSWORD_LENGTH} caracteres`}
          error={errors.password}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <PasswordMeter password={password} />
      </div>
      <Field
        label="Repita a nova senha"
        name="confirm"
        type="password"
        autoComplete="new-password"
        error={errors.confirm}
        required
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Salvando…" : "Trocar senha"}
      </Button>
    </form>
  );
}

function Devices({ devices }: { devices: Device[] }) {
  const router = useRouter();
  const [status, setStatus] = useState<{ tone: "success" | "error"; text: string } | null>(null);
  const [pending, start] = useTransition();
  const others = devices.filter((d) => !d.current).length;

  return (
    <Panel title="Onde sua conta está aberta" Icon={MonitorSmartphone}>
      {status ? <Alert tone={status.tone}>{status.text}</Alert> : null}
      <ul className="divide-y-2 divide-ink/10">
        {devices.map((d) => (
          <li key={d.id} className="py-2.5">
            <p className="font-bold">{d.name}</p>
            <p className="text-sm text-muted">{d.current ? "Este aparelho" : `Usado por último em ${d.lastSeen}`}</p>
          </li>
        ))}
      </ul>
      {others ? (
        <ConfirmButton
          label="Sair dos outros aparelhos"
          ask="Sair de todos os outros?"
          variant="outline"
          disabled={pending}
          onConfirm={() =>
            start(async () => {
              const { error } = await authCall(() => authClient.revokeOtherSessions());
              setStatus(
                error
                  ? { tone: "error", text: authErrorMessage(error) }
                  : { tone: "success", text: "Pronto. Os outros aparelhos saem da conta em até 5 minutos." },
              );
              if (!error) router.refresh();
            })
          }
        >
          Sair dos outros aparelhos
        </ConfirmButton>
      ) : (
        <p className="text-sm text-muted">Só este aparelho está conectado.</p>
      )}
    </Panel>
  );
}
