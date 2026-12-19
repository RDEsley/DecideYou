import { BookOpen, Heart, ShieldCheck, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProfileForm } from "@/components/preferences/profile-form";
import { requireUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";

export const metadata: Metadata = { title: "Perfil" };

const LINKS = [
  { href: "/receitas", label: "Receitas", Icon: BookOpen },
  { href: "/favoritos", label: "Favoritos e histórico", Icon: Heart },
  { href: "/metas", label: "Diário de metas", Icon: Target },
] as const;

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
      <nav aria-label="Mais" className="grid grid-cols-3 gap-3">
        {LINKS.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className="cartoon flex min-h-20 flex-col items-center justify-center gap-1 rounded-card bg-surface p-2 text-center font-display text-sm font-bold hover:bg-surface-2"
          >
            <Icon className="h-6 w-6 text-primary" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
      <ProfileForm initial={prefs} />
    </>
  );
}
