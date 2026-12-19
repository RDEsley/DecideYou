import type { Metadata } from "next";
import { Suspense } from "react";
import { ShoppingList } from "@/components/planning/shopping-list";
import { Pwa } from "@/components/pwa/pwa";
import { requireUser } from "@/lib/auth/session";
import { getShoppingList } from "@/lib/planning/shopping";

export const metadata: Metadata = { title: "Compras" };

export default function ShoppingPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="font-display text-3xl font-extrabold">Lista de compras</h1>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-card bg-surface-2" />}>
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
