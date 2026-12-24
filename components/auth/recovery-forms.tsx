"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { authCall, authClient, authErrorMessage } from "@/lib/auth/client";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { fieldErrors, forgotSchema, resetSchema, type FieldErrors } from "@/lib/validators/auth";
import { PasswordMeter } from "./password-meter";

export function ForgotPasswordForm() {
  const hydrated = useHydrated();
  const [error, setError] = useState<string | undefined>();
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = forgotSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!parsed.success) {
      setError(fieldErrors(parsed.error).email);
      return;
    }
    setError(undefined);
    setPending(true);
    // A resposta é sempre a mesma, exista ou não a conta (evita descobrir e-mails cadastrados).
    const { error: failure } = await authCall(() =>
      authClient.requestPasswordReset({ email: parsed.data.email, redirectTo: "/redefinir-senha" }),
    );
    setPending(false);
    // Falha de rede e excesso de pedidos não dizem nada sobre a conta: aí sim avisa.
    if (failure?.code === "OFFLINE" || failure?.status === 429) {
      setError(authErrorMessage(failure));
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div className="space-y-5">
        <Alert tone="success">
          Se existir uma conta com esse e-mail, você vai receber um link para criar uma senha nova em instantes.
        </Alert>
        <ButtonLink href="/entrar" variant="outline" block>
          Voltar para entrar
        </ButtonLink>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
      <Field
        label="E-mail da conta"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="voce@exemplo.com"
        error={error}
        required
      />
      <Button type="submit" size="lg" block disabled={pending || !hydrated}>
        {pending ? "Enviando…" : "Enviar link"}
      </Button>
    </form>
  );
}

type ResetValues = { password: string; confirm: string };

export function ResetPasswordForm({ token }: { token: string | null }) {
  const hydrated = useHydrated();
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors<ResetValues>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);

  if (!token) {
    return (
      <div className="space-y-5">
        <Alert tone="error">Esse link não é válido ou já expirou. Peça um novo para continuar.</Alert>
        <ButtonLink href="/recuperar-senha" block>
          Pedir novo link
        </ButtonLink>
      </div>
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const parsed = resetSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);
    const { error } = await authCall(() =>
      authClient.resetPassword({ newPassword: parsed.data.password, token: token! }),
    );
    setPending(false);
    if (error) {
      setFormError(authErrorMessage(error));
      return;
    }
    router.replace("/entrar?senha=nova");
  }

  return (
    <>
      {formError ? (
        <Alert tone="error" className="mb-5">
          {formError}{" "}
          <Link href="/recuperar-senha" className="underline">
            Pedir novo link
          </Link>
        </Alert>
      ) : null}
      <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
        <div className="space-y-2">
          <Field
            label="Nova senha"
            name="password"
            type="password"
            autoComplete="new-password"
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
        <Button type="submit" size="lg" block disabled={pending || !hydrated}>
          {pending ? "Salvando…" : "Salvar nova senha"}
        </Button>
      </form>
    </>
  );
}
