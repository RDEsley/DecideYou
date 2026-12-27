"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useSyncExternalStore } from "react";
import { BackLink } from "@/components/ui/page-header";
import { parseOrigin, rememberOrigin, savedOrigin } from "@/lib/navigation/origin";

/** Fica nas telas que listam receitas: a receita aberta a partir daqui volta para cá, com os mesmos filtros. */
export function RememberList() {
  return (
    <Suspense fallback={null}>
      <Remember />
    </Suspense>
  );
}

function Remember() {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  useEffect(() => rememberOrigin(query ? `${pathname}?${query}` : pathname), [pathname, query]);
  return null;
}

const subscribe = () => () => {};

export function RecipeBackLink() {
  return <BackLink {...parseOrigin(useSyncExternalStore(subscribe, savedOrigin, () => null))} />;
}
