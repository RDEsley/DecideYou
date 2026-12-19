import Link from "next/link";
import { AppNav } from "@/components/app-nav";
import { Pwa } from "@/components/pwa/pwa";
import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { ThemeSync } from "@/components/preferences/theme-sync";
import { getCurrentUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";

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
          <div className="flex items-center gap-1">
            <AppNav />
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-24 sm:pb-8">{children}</main>
      <Suspense fallback={null}>
        <UserSync />
      </Suspense>
    </div>
  );
}

async function UserSync() {
  const user = await getCurrentUser();
  if (!user) return null;
  const { theme } = await getPreferences(user.id);
  return (
    <>
      <ThemeSync theme={theme} />
      <Pwa userId={user.id} />
    </>
  );
}
