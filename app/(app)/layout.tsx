import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { ThemeSync } from "@/components/preferences/theme-sync";
import { getCurrentUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";

const nav = [
  { href: "/hoje", label: "Hoje" },
  { href: "/receitas", label: "Receitas" },
  { href: "/despensa", label: "Despensa" },
  { href: "/perfil", label: "Perfil" },
] as const;

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b-2 border-ink bg-bg">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/hoje" aria-label="DecideYou, ir para Hoje" className="rounded-xl">
            <span className="hidden sm:block">
              <Logo markClassName="h-9 w-9" />
            </span>
            <span className="sm:hidden">
              <Logo variant="mark" markClassName="h-9 w-9" />
            </span>
          </Link>
          <nav aria-label="Principal" className="flex items-center sm:gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-full px-1.5 font-display text-sm font-bold hover:bg-surface-2 max-[359px]:px-1 max-[359px]:text-xs sm:px-3 sm:text-base"
              >
                {item.label}
              </Link>
            ))}
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
      <Suspense fallback={null}>
        <SavedTheme />
      </Suspense>
    </div>
  );
}

async function SavedTheme() {
  const user = await getCurrentUser();
  if (!user) return null;
  const { theme } = await getPreferences(user.id);
  return <ThemeSync theme={theme} />;
}
