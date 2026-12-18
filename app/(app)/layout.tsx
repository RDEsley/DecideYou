import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b-2 border-ink bg-bg">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/hoje" aria-label="DecideYou, ir para Hoje" className="rounded-xl">
            <Logo markClassName="h-9 w-9" />
          </Link>
          <SignOutButton />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
    </div>
  );
}
