import { useState } from "react";

/**
 * Avisa quando chegam dados novos do servidor para uma tela que guarda uma cópia editável deles.
 * O Next guarda as últimas telas vivas: sem isto, quem volta vê a cópia antiga, mesmo com o servidor já atualizado.
 * Com `busy`, espera o que está sendo salvo terminar.
 */
export function useServerUpdate<T>(data: T, busy: boolean, onUpdate: (data: T, previous: T) => void): void {
  const [seen, setSeen] = useState(data);
  if (busy || Object.is(data, seen)) return;
  setSeen(data);
  onUpdate(data, seen);
}
