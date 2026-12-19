/** Pesos do motor de recomendação (seção 7.3). Ajuste aqui, não no código do motor. */
export const PESOS = {
  despensa: 0.3,
  metas: 0.2,
  gosto: 0.2,
  novidade: 0.1,
  dificuldade: 0.1,
  /** Sobra para humor/filtros escolhidos na hora. */
  humor: 0.1,
} as const;

/** Chance de sugerir um degrau acima do nível da pessoa (marcado "Desafio"). */
export const CHANCE_DESAFIO = 0.15;

/** "Decide pra mim" sorteia entre os N primeiros, ponderado pela pontuação. */
export const TOP_SORTEIO = 5;
