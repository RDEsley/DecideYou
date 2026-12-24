import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { ForgotPasswordForm } from "@/components/auth/recovery-forms";

import { Alert } from "@/components/ui/alert";
import { isEmailReady } from "@/lib/env";

export const metadata: Metadata = { title: "Recuperar senha" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Esqueceu a senha?"
      subtitle={
        isEmailReady()
          ? "Acontece nas melhores cozinhas. Mandamos um link para você criar outra."
          : "Acontece nas melhores cozinhas."
      }
      footer={
        <Link
          href="/entrar"
          className="inline-flex min-h-11 items-center font-bold text-brand underline-offset-4 hover:underline"
        >
          Lembrei! Voltar para entrar
        </Link>
      }
    >
      {isEmailReady() ? (
        <ForgotPasswordForm />
      ) : (
        <Alert tone="info">
          Ainda não enviamos e-mails, então não dá para recuperar a senha por aqui. Se não lembrar, crie uma conta nova
          com outro e-mail.
        </Alert>
      )}
    </AuthCard>
  );
}
