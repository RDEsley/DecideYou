import type { Metadata } from "next";
import { Suspense } from "react";
import { ShoppingList } from "@/components/planning/shopping-list";
import { PageHeader } from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { Pwa } from "@/components/pwa/pwa";
import { requireUser } from "@/lib/auth/session";
import { getShoppingList } from "@/lib/planning/shopping";

export const metadata: Metadata = { title: "Compras" };

export default function ShoppingPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Lista de compras" />
      <Suspense fallback={<Skeleton />}>
        <List />
      </Suspense>
    </div>
  );
}

async function List() {
  const user = await requireUser();
  const { sections, titles } = await getShoppingList(user.id);
  return (
    <>
      <Pwa userId={user.id} savePaths={["/compras"]} />
      <ShoppingList userId={user.id} sections={sections} titles={titles} />
    </>
  );
}
