import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Suspense } from "react";
import { InstallButton, InstallInvite } from "@/components/pwa/install-app";
import { ShareButton } from "@/components/recipe/share-button";
import { AppNavSpacer, GuestHeader, SiteHeader } from "@/components/marketing/site-header";
import { BRAND, SHARE_APP } from "@/lib/brand";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Suspense fallback={<GuestHeader />}>
        <SiteHeader />
      </Suspense>
      <div className="flex-1">{children}</div>
      <footer className="border-t-2 border-line bg-surface-2">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row">
          <div className="flex items-center gap-3">
            <Logo variant="mark" markClassName="h-8 w-8" />
            <span>
              <strong className="text-ink">{BRAND.name}</strong> — {BRAND.tagline}
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-ink">
            <InstallButton size="sm" />
            <ShareButton title={BRAND.name} text={SHARE_APP} path="/" label="Compartilhar o app" size="sm" />
          </div>
          <nav aria-label="Rodapé" className="flex gap-2">
            <Link
              prefetch={false}
              href="/termos"
              className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:text-ink hover:underline"
            >
              Termos
            </Link>
            <Link
              prefetch={false}
              href="/privacidade"
              className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:text-ink hover:underline"
            >
              Privacidade
            </Link>
          </nav>
        </div>
      </footer>
      <Suspense fallback={null}>
        <AppNavSpacer />
      </Suspense>
      <Suspense fallback={null}>
        <InstallInvite />
      </Suspense>
    </div>
  );
}
