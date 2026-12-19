import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { GoogleOnlySignUp, SignUpForm } from "@/components/auth/sign-up-form";

import { isEmailReady } from "@/lib/env";

export const metadata: Metadata = { title: "Criar conta" };

const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export default function SignUpPage() {
  return (
    <AuthCard
      title="Bora cozinhar?"
      subtitle={
        isEmailReady()
          ? "Crie sua conta em menos de 1 minuto. É grátis."
          : "As receitas já estão abertas para todo mundo."
      }
      footer={
        <>
          Já tem conta?{" "}
          <Link href="/entrar" className="font-bold text-primary underline-offset-4 hover:underline">
            Entrar
          </Link>
        </>
      }
    >
      {isEmailReady() ? (
        <SignUpForm googleEnabled={googleEnabled} />
      ) : (
        <GoogleOnlySignUp googleEnabled={googleEnabled} />
      )}
    </AuthCard>
  );
}
