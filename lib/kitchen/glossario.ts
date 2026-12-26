/** Palavras de cozinha que quem está começando pode não conhecer. O app explica no próprio passo. */
export type Term = { term: string; meaning: string };

const GLOSSARY: (Term & { match: RegExp })[] = [
  {
    term: "Refogar",
    match: /\brefog/i,
    meaning: "Cozinhar em um pouco de óleo ou manteiga, mexendo sempre, até murchar e soltar cheiro bom.",
  },
  {
    term: "Dourar",
    match: /\bdour(e|ar)\b/i,
    meaning: "Deixar no calor até ficar cor de caramelo claro. Mexa pouco: é o contato com a panela que dá cor.",
  },
  {
    term: "Fogo baixo, médio e alto",
    match: /\bfogo (mínimo|baixo|médio|alto)/i,
    meaning:
      "Baixo: a menor chama que não apaga. Médio: botão na metade. Alto: botão todo aberto. Médio-baixo e médio-alto ficam no meio do caminho entre dois deles.",
  },
  {
    term: "Untar",
    match: /\bunt(e|ar|ada|ando)\b/i,
    meaning: "Passar uma camada fina de óleo ou manteiga, para a comida não grudar.",
  },
  {
    term: "Sovar",
    match: /\bsov(e|ar)\b/i,
    meaning: "Amassar o pão com força: empurre com a base da mão, dobre, gire e repita até a massa ficar lisa.",
  },
  { term: "Peneirar", match: /\bpeneir(e|ar)\b/i, meaning: "Passar pela peneira para tirar as bolinhas do pó." },
  {
    term: "Desfiar",
    match: /\bdesfi(e|ar)\b/i,
    meaning: "Separar a carne em fios com dois garfos: um segura, o outro puxa.",
  },
  {
    term: "Pincelar",
    match: /\bpincel(e|ar)\b/i,
    meaning: "Passar com um pincel de cozinha. Sem pincel, use as costas de uma colher ou um papel-toalha.",
  },
  {
    term: "Uma pitada",
    match: /\bpitadas?\b/i,
    meaning: "O que cabe entre a ponta do polegar e do indicador.",
  },
  {
    term: "Um fio",
    match: /\b(um|em) fio\b/i,
    meaning: "Bem pouco líquido, despejado devagar e fininho.",
  },
  {
    term: "Concha",
    match: /\bconchas?\b/i,
    meaning: "A colher funda de servir feijão. Uma cheia tem mais ou menos ½ xícara.",
  },
  {
    term: "Dedos de água",
    match: /\b(um|dois|dois ou três|\d) dedos?\b(?! livre)/i,
    meaning: "A grossura do dedo deitado. Um dedo tem uns 2 cm.",
  },
  {
    term: "Raspar o fundo",
    match: /\braspa(ndo)? (bem )?(o|do) fundo|raspe (bem )?o fundo/i,
    meaning: "Passar a colher no fundo da panela para soltar o que grudou e dourou. É ali que está o sabor.",
  },
  {
    term: "Ralo fino e ralo grosso",
    match: /\bralo (mais )?(fino|grosso)/i,
    meaning: "Os lados do ralador: o fino tem furinhos pequenos e quase vira pó; o grosso faz tirinhas.",
  },
  {
    term: "Refratário",
    match: /\brefratário/i,
    meaning: "Travessa de vidro grosso ou cerâmica que pode ir ao forno.",
  },
  {
    term: "Escumadeira",
    match: /\bescumadeira/i,
    meaning: "Colher grande e furada, que tira a comida e deixa o líquido na panela.",
  },
  {
    term: "Tampa com uma fresta",
    match: /\btampa com uma fresta|tampe deixando uma fresta|tampa pela metade/i,
    meaning: "Deixar a tampa um pouco torta, com uma abertura para o vapor sair.",
  },
  {
    term: "Quando a panela chiar",
    match: /\bquando (a válvula )?chiar/i,
    meaning: "Quando o vapor começa a sair pelo pino da panela de pressão, fazendo barulho. Só aí conte o tempo.",
  },
  {
    term: "Talhar",
    match: /\btalh(a|ar)\b/i,
    meaning: "Quando o creme se separa em gruminhos e água. Acontece se ferver.",
  },
];

/** Termos que aparecem no texto, sem repetir os que já foram explicados (`seen`). */
export function termsIn(text: string, seen: ReadonlySet<string> = new Set()): Term[] {
  return GLOSSARY.filter((g) => !seen.has(g.term) && g.match.test(text)).map(({ term, meaning }) => ({
    term,
    meaning,
  }));
}

/** Uma lista por passo; cada termo é explicado só na primeira vez que aparece na receita. */
export function termsByStep(texts: readonly string[]): Term[][] {
  const seen = new Set<string>();
  return texts.map((text) => {
    const found = termsIn(text, seen);
    for (const f of found) seen.add(f.term);
    return found;
  });
}
