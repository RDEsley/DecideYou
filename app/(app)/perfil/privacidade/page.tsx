import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PrivacyPanel } from "@/components/preferences/privacy-panel";
import { BackLink, PageHeader } from "@/components/ui/page-header";
import { isEmailReady } from "@/lib/env";
import { GUEST_DAYS } from "@/lib/auth/guest";
import { requireUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Privacidade" };

export default function PrivacySettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <BackLink href="/perfil" label="Perfil" />
        <PageHeader
          title="Privacidade e dados"
          text={
            <>
              Seus direitos pela LGPD, a um toque. Detalhes na{" "}
              <Link href="/privacidade" className="font-bold underline underline-offset-4">
                Política de Privacidade
              </Link>
              .
            </>
          }
        />
      </div>
      <Suspense fallback={<Skeleton className="h-80" />}>
        <Panel />
      </Suspense>
    </div>
  );
}

async function Panel() {
  const user = await requireUser();
  const prefs = await getPreferences(user.id);
  return (
    <PrivacyPanel
      hasHealthConsent={prefs.healthConsent}
      email={user.email}
      emailReady={isEmailReady()}
      guestDays={user.isGuest ? GUEST_DAYS : undefined}
    />
  );
}
