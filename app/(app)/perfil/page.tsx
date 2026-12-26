import { BookOpen, Heart, KeyRound, ShieldCheck, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProfileForm } from "@/components/preferences/profile-form";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { InstallButton } from "@/components/pwa/install-app";
import { ShareButton } from "@/components/recipe/share-button";
import { PageHeader } from "@/components/ui/page-header";
import { BRAND, SHARE_APP } from "@/lib/brand";
import { requireUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Perfil" };

const LINKS = [
  { href: "/receitas", label: "Receitas", Icon: BookOpen },
  { href: "/favoritos", label: "Favoritos e histórico", Icon: Heart },
  { href: "/metas", label: "Diário de metas", Icon: Target },
  { href: "/perfil/seguranca", label: "Senha e acesso", Icon: KeyRound },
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
      <PageHeader
        title="Seu perfil"
        text={user.isGuest ? "Modo visitante" : <span className="break-words">{user.email}</span>}
      />
      <nav aria-label="Mais" className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {LINKS.filter((l) => !(user.isGuest && l.href === "/perfil/seguranca")).map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex min-h-20 flex-col items-center justify-center gap-1 rounded-card bg-surface p-2 text-center font-display text-sm font-bold cartoon hover:bg-surface-2 last:max-sm:col-span-2"
          >
            <Icon className="h-6 w-6 text-brand" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex flex-wrap gap-3">
        <InstallButton className="max-sm:grow" />
        <ShareButton
          title={BRAND.name}
          text={SHARE_APP}
          path="/"
          label="Compartilhar o app"
          size="md"
          className="max-sm:grow"
        />
      </div>
      <ProfileForm initial={prefs} />
      <div className="text-center sm:hidden">
        <SignOutButton />
      </div>
    </>
  );
}
