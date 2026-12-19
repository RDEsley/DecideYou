import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LogoMark } from "@/components/brand/logo";
import { requireUser } from "@/lib/auth/session";
import { MEALS, labelOf } from "@/lib/preferences/options";
import { clockIn, nextMeal } from "@/lib/preferences/next-meal";
import { getPreferences } from "@/lib/preferences/repo";

export const metadata: Metadata = { title: "Hoje" };

export default function TodayPage() {
  return (
    <Suspense fallback={<div className="h-40 animate-pulse rounded-card bg-surface-2" />}>
      <Greeting />
    </Suspense>
  );
}

async function Greeting() {
  const user = await requireUser();
  const prefs = await getPreferences(user.id);
  if (!prefs.onboardingDone) redirect("/boas-vindas");

  const name = prefs.displayName || user.name.split(" ")[0];
  const upcoming = nextMeal(prefs.meals, clockIn("America/Sao_Paulo"));
  return (
    <section className="cartoon flex items-center gap-5 rounded-card bg-surface p-6">
      <LogoMark className="h-16 w-16 shrink-0" animated />
      <div>
        <h1 className="font-display text-3xl font-extrabold">Oi, {name}!</h1>
        <p className="mt-1 text-lg">
          {upcoming ? (
            <>
              Próxima refeição: <strong>{labelOf(MEALS, upcoming)}</strong>.
            </>
          ) : (
            "Marque suas refeições no perfil para eu saber a próxima."
          )}
        </p>
        <p className="mt-1 text-muted">
          Em breve: 3 sugestões para essa refeição e o botão “Decide pra mim”. Enquanto isso,{" "}
          <Link href="/receitas" className="font-bold text-ink underline underline-offset-4">
            veja as receitas
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
