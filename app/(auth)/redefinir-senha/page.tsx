import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetPasswordForm } from "@/components/auth/recovery-forms";

export const metadata: Metadata = { title: "Nova senha", robots: { index: false } };

export default function ResetPasswordPage({ searchParams }: PageProps<"/redefinir-senha">) {
  return (
    <AuthCard title="Crie uma senha nova" subtitle="Escolha algo que você lembre, mas que ninguém adivinhe.">
      <Suspense fallback={<p className="text-muted">Carregando…</p>}>
        <ResetWithToken searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function ResetWithToken({ searchParams }: Pick<PageProps<"/redefinir-senha">, "searchParams">) {
  const { token, error } = await searchParams;
  const valid = typeof token === "string" && token.length > 0 && !error;
  return <ResetPasswordForm token={valid ? token : null} />;
}
