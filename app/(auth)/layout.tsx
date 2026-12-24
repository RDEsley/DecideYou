import Link from "next/link";
import { FoodPattern } from "@/components/brand/food-pattern";
import { Logo } from "@/components/brand/logo";
import { AuthHero } from "@/components/auth/auth-hero";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      <AuthHero />

      <main className="relative flex min-h-dvh flex-col overflow-hidden bg-bg">
        <FoodPattern className="text-ink opacity-[var(--pattern-opacity)] lg:hidden" />
        <header className="relative z-10 flex items-center justify-center px-6 pt-8 lg:hidden">
          <Link href="/" aria-label="DecideYou, página inicial" className="rounded-xl">
            <Logo animated markClassName="h-12 w-12" />
          </Link>
        </header>
        <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
          <div className="w-full max-w-md">{children}</div>
        </div>
        <footer className="relative z-10 px-6 pb-6 text-center text-xs text-muted">
          <Link href="/termos" className="inline-flex min-h-9 items-center px-1 underline-offset-4 hover:underline">
            Termos de uso
          </Link>
          <span aria-hidden> · </span>
          <Link
            href="/privacidade"
            className="inline-flex min-h-9 items-center px-1 underline-offset-4 hover:underline"
          >
            Privacidade
          </Link>
        </footer>
      </main>
    </div>
  );
}
