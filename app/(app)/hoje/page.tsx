import type { Metadata } from "next";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { requireUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Hoje" };

export default function TodayPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse rounded-card bg-surface-2" />}>
      <Greeting />
    </Suspense>
  );
}

async function Greeting() {
  const user = await requireUser();
  const firstName = user.name.split(" ")[0];
  return (
    <section className="cartoon flex items-center gap-5 rounded-card bg-surface p-6">
      <LogoMark className="h-16 w-16 shrink-0" animated />
      <div>
        <h1 className="font-display text-3xl font-extrabold">Oi, {firstName}!</h1>
        <p className="mt-1 text-muted">
          Sua tela “Hoje” chega na próxima entrega: 3 sugestões para a próxima refeição e o botão “Decide pra mim”.
        </p>
      </div>
    </section>
  );
}
