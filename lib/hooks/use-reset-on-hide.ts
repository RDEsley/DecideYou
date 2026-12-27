import { useLayoutEffect } from "react";

/**
 * Devolve um estado passageiro ("Entrando…") ao normal quando a tela sai de cena.
 * O Next guarda as últimas telas vivas em segundo plano: sem isto, quem volta encontra o botão ainda trabalhando.
 */
export function useResetOnHide<T>(set: (value: T) => void, value: T): void {
  useLayoutEffect(() => () => set(value), [set, value]);
}
