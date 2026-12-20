import type { SeedSubstitution } from "./substituicoes";

/** Trocas dos ingredientes das massas. */
export const SUBSTITUTIONS_3: SeedSubstitution[] = [
  { from: "fettuccine", to: "espaguete", ratio: 1, flavor: "Fio mais fino, mesmo sabor.", quality: 3 },
  { from: "espaguete", to: "fettuccine", ratio: 1, flavor: "Mais largo, segura mais molho.", quality: 3 },
  { from: "macarrao-yakisoba", to: "espaguete", ratio: 1, flavor: "Menos elástico.", quality: 2 },
  {
    from: "massa-de-lasanha",
    to: "berinjela",
    ratio: 2,
    flavor: "Sem massa, mais leve.",
    step: "Asse as fatias antes.",
    quality: 2,
  },
  { from: "anchova", to: "azeitona-preta", ratio: 1.5, flavor: "Salgado parecido, sem peixe.", quality: 2 },
  { from: "azeitona-preta", to: "alcaparra", ratio: 0.4, flavor: "Mais ácida e salgada.", quality: 2 },
  { from: "alcaparra", to: "azeitona-preta", ratio: 1.5, flavor: "Menos ácida.", quality: 2 },
  { from: "ricota", to: "queijo-coalho", ratio: 0.7, flavor: "Mais firme e salgado.", quality: 2 },
  { from: "gorgonzola", to: "parmesao", ratio: 0.8, flavor: "Sem o picante do queijo azul.", quality: 2 },
  { from: "presunto", to: "frango-cozido", ratio: 1, flavor: "Menos salgado.", step: "Prove o sal.", quality: 2 },
  {
    from: "presunto",
    to: "linguica-calabresa",
    ratio: 0.8,
    flavor: "Mais defumado.",
    step: "Doure antes.",
    quality: 2,
  },
  { from: "repolho", to: "couve", ratio: 0.8, flavor: "Mais terrosa.", quality: 2 },
  { from: "pao-de-hamburguer", to: "pao-frances", ratio: 1, flavor: "Casca mais crocante.", quality: 2 },
];
