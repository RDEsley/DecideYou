import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthCard, OrDivider } from "@/components/auth/auth-card";
import { GuestButton } from "@/components/auth/guest-button";
import { SignInForm } from "@/components/auth/sign-in-form";
import { Alert } from "@/components/ui/alert";
import { isEmailReady } from "@/lib/env";

export const metadata: Metadata = { title: "Entrar" };

const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export default function SignInPage({ searchParams }: PageProps<"/entrar">) {
  return (
    <AuthCard
      title="Que bom te ver!"
      subtitle="Entre para ver o que dá pra cozinhar hoje."
      footer={
        <>
          Novo por aqui?{" "}
          <Link href="/cadastrar" className="font-bold text-brand underline-offset-4 hover:underline">
            Criar conta grátis
          </Link>
        </>
      }
    >
      {/* O formulário fica fora do Suspense: se fosse trocado ao chegar o resto da página, apagaria o que já foi digitado. */}
      <Suspense fallback={null}>
        <SignInNotices searchParams={searchParams} />
      </Suspense>
      <SignInForm googleEnabled={googleEnabled} emailReady={isEmailReady()} />
      {googleEnabled ? <div className="mt-3" /> : <OrDivider />}
      <GuestButton block />
    </AuthCard>
  );
}

async function SignInNotices({ searchParams }: Pick<PageProps<"/entrar">, "searchParams">) {
  const params = await searchParams;
  return (
    <>
      {params.senha === "nova" ? (
        <Alert tone="success" className="mb-5">
          Senha alterada! Agora é só entrar com a nova.
        </Alert>
      ) : null}
      {params.conta === "excluida" ? (
        <Alert tone="success" className="mb-5">
          Conta excluída. Apagamos seus dados pessoais do DecideYou.
        </Alert>
      ) : null}
      {params.sessao === "expirada" ? (
        <Alert tone="info" className="mb-5">
          Sua sessão terminou. Entre de novo para continuar.
        </Alert>
      ) : null}
    </>
  );
}
