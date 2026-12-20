import { AppHeader } from "@/components/app-header";
import { Pwa } from "@/components/pwa/pwa";
import { Suspense } from "react";
import { ThemeSync } from "@/components/preferences/theme-sync";
import { getCurrentUser } from "@/lib/auth/session";
import { getPreferences } from "@/lib/preferences/repo";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-24 sm:pb-8">{children}</main>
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
