import { BookOpen, Heart, ShieldCheck, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProfileForm } from "@/components/preferences/profile-form";
import { requireUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Perfil" };

const LINKS = [
  { href: "/receitas", label: "Receitas", Icon: BookOpen },
  { href: "/favoritos", label: "Favoritos e histórico", Icon: Heart },
  { href: "/metas", label: "Diário de metas", Icon: Target },
  { href: "/perfil/privacidade", label: "Privacidade e dados", Icon: ShieldCheck },
] as const;

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Suspense fallback={<Skeleton />}>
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
      <header>
        <h1 className="font-display text-3xl font-extrabold">Seu perfil</h1>
        <p className="break-words text-muted">{user.email}</p>
      </header>
      <nav aria-label="Mais" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {LINKS.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className="cartoon flex min-h-20 flex-col items-center justify-center gap-1 rounded-card bg-surface p-2 text-center font-display text-sm font-bold hover:bg-surface-2"
          >
            <Icon className="h-6 w-6 text-brand" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
      <ProfileForm initial={prefs} />
    </>
  );
}
