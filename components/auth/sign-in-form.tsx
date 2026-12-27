"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { authCall, authClient, authErrorMessage } from "@/lib/auth/client";
import { safeNext } from "@/lib/auth/safe-next";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { fieldErrors, signInSchema, type FieldErrors } from "@/lib/validators/auth";
import { OrDivider } from "./auth-card";
import { GoogleButton } from "./google-button";

type Values = { email: string; password: string };

export function SignInForm({ googleEnabled, emailReady }: { googleEnabled: boolean; emailReady: boolean }) {
  const hydrated = useHydrated();
  const next = safeNext(hydrated ? (new URLSearchParams(window.location.search).get("next") ?? undefined) : undefined);
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors<Values>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  useResetOnHide(setPending, false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = signInSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);
    const { error } = await authCall(() => authClient.signIn.email({ ...parsed.data, callbackURL: next }));
    if (error) {
      setPending(false);
      setFormError(authErrorMessage(error));
      return;
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <>
      {formError ? (
        <Alert tone="error" className="mb-5">
          {formError}
        </Alert>
      ) : null}
      <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
        <Field
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="voce@exemplo.com"
          error={errors.email}
          required
        />
        <Field
          label="Senha"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Sua senha"
          error={errors.password}
          required
          trailing={
            // Sem envio de e-mail não há como recuperar a senha: o link só levaria a um aviso.
            emailReady ? (
              <Link href="/recuperar-senha" className="text-sm font-bold text-brand underline-offset-4 hover:underline">
                Esqueci a senha
              </Link>
            ) : null
          }
        />
        <Button type="submit" size="lg" block disabled={pending || !hydrated} className="mt-2">
          {pending ? "Entrando…" : "Entrar"}
        </Button>
      </form>
      {googleEnabled ? (
        <>
          <OrDivider />
          <GoogleButton callbackURL={next} onError={setFormError} />
        </>
      ) : null}
    </>
  );
}
