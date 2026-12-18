import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { ForgotPasswordForm } from "@/components/auth/recovery-forms";

export const metadata: Metadata = { title: "Recuperar senha" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Esqueceu a senha?"
      subtitle="Acontece nas melhores cozinhas. Mandamos um link para você criar outra."
      footer={
        <Link href="/entrar" className="font-bold text-primary underline-offset-4 hover:underline">
          Lembrei! Voltar para entrar
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
