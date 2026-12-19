import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Suspense } from "react";
import { AccountNav, GuestNav } from "@/components/marketing/account-nav";
import { ButtonLink } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b-2 border-ink bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" aria-label="DecideYou, página inicial" className="rounded-xl">
            <span className="hidden sm:block">
              <Logo markClassName="h-10 w-10" />
            </span>
            <span className="sm:hidden">
              <Logo variant="mark" markClassName="h-10 w-10" />
            </span>
          </Link>
          <nav aria-label="Principal" className="flex items-center gap-0.5 sm:gap-2">
            <ButtonLink href="/receitas" variant="ghost" size="sm" className="max-[359px]:px-2">
              Receitas
            </ButtonLink>
            <Suspense fallback={<GuestNav />}>
              <AccountNav />
            </Suspense>
          </nav>
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <footer className="border-t-2 border-ink bg-surface-2">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="mark" markClassName="h-8 w-8" />
            <span>
              <strong className="text-ink">{BRAND.name}</strong> — {BRAND.tagline}
            </span>
          </div>
          <nav aria-label="Rodapé" className="flex gap-4">
            <Link href="/termos" className="hover:text-ink hover:underline">
              Termos
            </Link>
            <Link href="/privacidade" className="hover:text-ink hover:underline">
              Privacidade
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
