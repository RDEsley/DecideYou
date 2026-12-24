import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { OnboardingWizard } from "@/components/preferences/onboarding-wizard";
import { requireUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Boas-vindas" };

export default function WelcomePage() {
  return (
    <Suspense fallback={<Skeleton className="mx-auto h-96 max-w-2xl" />}>
      <Onboarding />
    </Suspense>
  );
}

async function Onboarding() {
  const user = await requireUser();
  const { onboardingDone, ...prefs } = await getPreferences(user.id);
  if (onboardingDone) redirect("/hoje");
  return <OnboardingWizard initial={prefs} firstName={user.name.split(" ")[0] ?? user.name} />;
}
