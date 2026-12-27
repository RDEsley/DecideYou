"use client";

import Link from "next/link";
import { MailCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { authCall, authClient, authErrorMessage } from "@/lib/auth/client";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { useResetOnHide } from "@/lib/hooks/use-reset-on-hide";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth/password-policy";
import { fieldErrors, signUpSchema, type FieldErrors } from "@/lib/validators/auth";
import { OrDivider } from "./auth-card";
import { GoogleButton } from "./google-button";
import { PasswordMeter } from "./password-meter";

type Values = { name: string; email: string; password: string; terms: boolean };

export function SignUpForm({ googleEnabled, emailReady }: { googleEnabled: boolean; emailReady: boolean }) {
  const hydrated = useHydrated();
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors<Values>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  useResetOnHide(setPending, false);
  const [password, setPassword] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const fd = new FormData(event.currentTarget);
    const parsed = signUpSchema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      password: fd.get("password"),
      terms: fd.get("terms") === "on",
    });
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setPending(true);
    const { name, email, password: pw } = parsed.data;
    const { error } = await authCall(() =>
      authClient.signUp.email({ name, email, password: pw, callbackURL: "/boas-vindas" }),
    );
    if (error) {
      setPending(false);
      setFormError(authErrorMessage(error));
      return;
    }
    if (!emailReady) {
      // Sem confirmação por e-mail, a conta já nasce com a sessão aberta.
      router.replace("/boas-vindas");
      router.refresh();
      return;
    }
    setPending(false);
    setSentTo(email);
  }

  if (sentTo) {
    return (
      <div className="text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-line bg-accent text-accent-ink shadow-cartoon-sm">
          <MailCheck className="h-8 w-8" aria-hidden />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold">Confira seu e-mail</h2>
        <p className="mt-2 text-muted">
          Mandamos um link de confirmação para <strong className="text-ink">{sentTo}</strong>. Abra no celular ou no
          computador e pronto, você já entra direto.
        </p>
        <p className="mt-4 text-sm text-muted">Não chegou? Olhe a caixa de spam ou promoções.</p>
        <ResendVerification email={sentTo} />
      </div>
    );
  }

  return (
    <>
      {formError ? (
        <Alert tone="error" className="mb-5">
          {formError}
        </Alert>
      ) : null}
      {googleEnabled ? (
        <>
          <GoogleButton callbackURL="/boas-vindas" onError={setFormError} />
          <OrDivider />
        </>
      ) : null}
      <form method="post" onSubmit={onSubmit} noValidate className="space-y-4">
        <Field
          label="Como quer ser chamado(a)?"
          name="name"
          autoComplete="given-name"
          placeholder="Seu nome ou apelido"
          error={errors.name}
          required
        />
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
        <div className="space-y-2">
          <Field
            label="Senha"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder={`Pelo menos ${MIN_PASSWORD_LENGTH} caracteres`}
            hint="Dica: uma frase curta é forte e fácil de lembrar."
            error={errors.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <PasswordMeter password={password} />
          {emailReady ? null : <Alert tone="info">Guarde bem a senha: ainda não dá para recuperar por e-mail.</Alert>}
        </div>
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              name="terms"
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border-2 border-line accent-[var(--brand)]"
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <span>
              Li e aceito os{" "}
              <Link href="/termos" className="font-bold text-brand underline underline-offset-2" target="_blank">
                Termos de uso
              </Link>{" "}
              e a{" "}
              <Link href="/privacidade" className="font-bold text-brand underline underline-offset-2" target="_blank">
                Política de privacidade
              </Link>
              .
            </span>
          </label>
          {errors.terms ? (
            <p id="terms-error" role="alert" className="mt-1.5 text-sm font-semibold text-danger">
              {errors.terms}
            </p>
          ) : null}
        </div>
        <Button type="submit" size="lg" block disabled={pending || !hydrated} className="mt-2">
          {pending ? "Criando sua conta…" : "Criar minha conta"}
        </Button>
      </form>
    </>
  );
}

export function ResendVerification({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "pending" | "sent" | "error">("idle");
  return (
    <div className="mt-5" aria-live="polite">
      {state === "sent" ? (
        <p className="text-sm font-bold text-success">Link reenviado!</p>
      ) : (
        <Button
          variant="outline"
          size="sm"
          disabled={state === "pending"}
          onClick={async () => {
            setState("pending");
            const { error } = await authCall(() =>
              authClient.sendVerificationEmail({ email, callbackURL: "/boas-vindas" }),
            );
            setState(error ? "error" : "sent");
          }}
        >
          {state === "pending" ? "Reenviando…" : "Reenviar link"}
        </Button>
      )}
      {state === "error" ? (
        <p className="mt-2 text-sm font-semibold text-danger">Não deu para reenviar agora. Tente em 1 minuto.</p>
      ) : null}
    </div>
  );
}
