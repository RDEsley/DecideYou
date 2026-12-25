import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { SecurityPanel } from "@/components/preferences/security-panel";
import { BackLink, PageHeader } from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { getAccess } from "@/lib/auth/access";
import { requireUser } from "@/lib/auth/session";
import { TIMEZONE } from "@/lib/engine/datas";

export const metadata: Metadata = { title: "Senha e acesso" };

const day = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: TIMEZONE });

export default function SecurityPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <BackLink href="/perfil" label="Perfil" />
        <PageHeader title="Senha e acesso" text="Troque a senha e veja onde sua conta está aberta." />
      </div>
      <Suspense fallback={<Skeleton className="h-80" />}>
        <Panel />
      </Suspense>
    </div>
  );
}

async function Panel() {
  const user = await requireUser();
  if (user.isGuest) redirect("/perfil"); // visitante não tem senha nem outros aparelhos
  const { hasPassword, devices } = await getAccess(user.id);
  return (
    <SecurityPanel
      hasPassword={hasPassword}
      devices={devices.map((d) => ({ ...d, lastSeen: day.format(d.lastSeen) }))}
    />
  );
}
