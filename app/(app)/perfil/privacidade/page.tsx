import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PrivacyPanel } from "@/components/preferences/privacy-panel";
import { isEmailReady } from "@/lib/env";
import { requireUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Privacidade" };

export default function PrivacySettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/perfil" className="inline-flex items-center gap-2 font-display font-bold hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Perfil
      </Link>
      <header>
        <h1 className="font-display text-3xl font-extrabold">Privacidade e dados</h1>
        <p className="text-muted">
          Seus direitos pela LGPD, a um toque. Detalhes na{" "}
          <Link href="/privacidade" className="font-bold underline">
            Política de Privacidade
          </Link>
          .
        </p>
      </header>
      <Suspense fallback={<Skeleton className="h-80" />}>
        <Panel />
      </Suspense>
    </div>
  );
}

async function Panel() {
  const user = await requireUser();
  const prefs = await getPreferences(user.id);
  return <PrivacyPanel hasHealthConsent={prefs.healthConsent} email={user.email} emailReady={isEmailReady()} />;
}
