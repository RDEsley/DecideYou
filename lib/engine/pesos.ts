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

/** Quanto cada sinal move o gosto a partir do neutro (0,5). Recusa pesa pouco e perde força com o tempo. */
export const GOSTO = {
  favorito: 0.3,
  nota: 0.3,
  fariaDeNovo: 0.1,
  aceite: 0.05,
  recusa: 0.1,
  cozinha: 0.3,
  meiaVidaDias: 14,
} as const;

/** Ajustes do "Montar semana" sobre a pontuação de cada receita. */
export const SEMANA = {
  /** A cada vez que o prato já aparece na semana. */
  repetir: 0.3,
  /** Prato igual na véspera ou no dia seguinte. */
  vizinho: 0.4,
  mesmaProteina: 0.1,
  /** Por ingrediente fresco em comum com o que já está planejado. */
  reuso: 0.04,
  reusoMaximo: 0.12,
  acaso: 0.08,
} as const;
