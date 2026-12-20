import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** false no HTML do servidor e true quando o React assume a página. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
