import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProfileForm } from "@/components/preferences/profile-form";
import { requireUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";

export const metadata: Metadata = { title: "Perfil" };

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface-2" />}>
        <Profile />
      </Suspense>
    </div>
  );
}

async function Profile() {
  const user = await requireUser();
  const { onboardingDone, ...prefs } = await getPreferences(user.id);
  void onboardingDone;
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">Seu perfil</h1>
          <p className="text-muted">{user.email}</p>
        </div>
        <Link
          href="/perfil/privacidade"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-display font-bold underline-offset-4 hover:underline"
        >
          <ShieldCheck className="h-5 w-5 text-primary" aria-hidden />
          Privacidade e dados
        </Link>
      </header>
      <ProfileForm initial={prefs} />
    </>
  );
}
