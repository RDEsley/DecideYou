/**
 * Medidas de casa: "200 g de espaguete" vira "uns 2 punhados da grossura de uma moeda de 1 real".
 * São aproximações para quem não tem balança. A quantidade exata continua na tela.
 */
import { kitchenFraction, type Unit } from "@/lib/engine/porcoes";

/** Peso de 1 unidade (g), nome no singular e no plural. `half`: dá para usar metade. */
type House = { g: number; one: string; many: string; half?: boolean };

const h = (g: number, one: string, many: string, half = false): House => ({ g, one, many, half });
/** Gramas em 1 xícara (240 ml) do que se mede em xícara ou colher. 1 xícara = 16 colheres de sopa. */
const cup = (g: number): { cup: number } => ({ cup: g });

const PALM = (g = 120) => h(g, "pedaço do tamanho da palma da mão", "pedaços do tamanho da palma da mão");
const CAN = (g: number) => h(g, "lata", "latas", true);
const SLICE = (g: number) => h(g, "fatia", "fatias");

const HOUSE: Record<string, House | { cup: number }> = {
  // Vêm em embalagem
  "leite-condensado": h(395, "lata ou caixinha", "latas ou caixinhas", true),
  "creme-de-leite": h(200, "caixinha", "caixinhas", true),
  "iogurte-natural": h(170, "potinho", "potinhos", true),
  "leite-de-coco": h(200, "vidro pequeno", "vidros pequenos", true),
  "tomate-pelado": CAN(400),
  "atum-em-conserva": CAN(170),
  "milho-verde": CAN(170),
  "carne-moida": h(500, "bandeja de 500 g", "bandejas de 500 g", true),
  "cogumelo-paris": h(200, "bandeja", "bandejas", true),
  shitake: h(200, "bandeja", "bandejas", true),
  "fermento-biologico": h(10, "envelope", "envelopes", true),
  "chocolate-meio-amargo": h(100, "barra", "barras", true),
  espaguete: h(
    100,
    "punhado da grossura de uma moeda de 1 real",
    "punhados, cada um da grossura de uma moeda de 1 real",
  ),
  "massa-de-lasanha": h(20, "folha", "folhas"),
  fettuccine: h(40, "ninho", "ninhos"),
  "macarrao-yakisoba": h(500, "pacote de 500 g", "pacotes de 500 g", true),
  // Contados
  cenoura: h(125, "cenoura média", "cenouras médias", true),
  batata: h(200, "batata média", "batatas médias"),
  "batata-doce": h(250, "batata-doce média", "batatas-doces médias"),
  mandioca: h(250, "pedaço de um palmo", "pedaços de um palmo"),
  abobora: h(2000, "abóbora cabotiá média", "abóboras cabotiá médias", true),
  berinjela: h(300, "berinjela média", "berinjelas médias", true),
  abobrinha: h(300, "abobrinha média", "abobrinhas médias", true),
  couve: h(20, "folha grande", "folhas grandes"),
  quiabo: h(15, "quiabo", "quiabos"),
  brocolis: h(300, "cabeça média de brócolis", "cabeças médias de brócolis", true),
  repolho: h(800, "repolho pequeno", "repolhos pequenos", true),
  pepino: h(200, "pepino", "pepinos", true),
  tomate: h(120, "tomate", "tomates", true),
  "cebola-roxa": h(110, "cebola roxa", "cebolas roxas", true),
  maracuja: h(50, "maracujá", "maracujás"),
  "banana-da-terra": h(150, "banana-da-terra pequena", "bananas-da-terra pequenas"),
  laranja: h(65, "laranja", "laranjas", true),
  abacate: h(200, "abacate pequeno", "abacates pequenos", true),
  morango: h(15, "morango", "morangos"),
  "azeitona-preta": h(4, "azeitona", "azeitonas"),
  // Carnes, peixes e frios
  "peito-de-frango": h(200, "filé de peito", "filés de peito", true),
  "sobrecoxa-de-frango": h(100, "sobrecoxa", "sobrecoxas"),
  "coxa-de-frango": h(120, "coxa", "coxas"),
  patinho: PALM(),
  "carne-seca": PALM(),
  "pernil-suino": PALM(),
  "peixe-branco": h(200, "posta", "postas"),
  tilapia: h(130, "filé", "filés"),
  salmao: h(180, "filé", "filés"),
  bacon: h(25, "fatia grossa", "fatias grossas"),
  guanciale: h(25, "fatia grossa", "fatias grossas"),
  "linguica-calabresa": h(225, "gomo", "gomos", true),
  "linguica-de-porco": h(85, "gomo", "gomos"),
  presunto: SLICE(20),
  gorgonzola: h(40, "pedaço do tamanho de uma caixa de fósforos", "pedaços do tamanho de uma caixa de fósforos"),
  "queijo-coalho": h(60, "espetinho de queijo", "espetinhos de queijo"),
  // Medidos em xícara ou colher
  "farinha-de-trigo": cup(120),
  "acucar-mascavo": cup(192),
  "polvilho-azedo": cup(120),
  "aveia-em-flocos": cup(96),
  "arroz-branco": cup(192),
  "arroz-cozido": cup(150),
  "feijao-carioca": cup(190),
  "feijao-carioca-cozido": cup(170),
  "feijao-fradinho-cozido": cup(170),
  "feijao-preto-cozido": cup(170),
  "grao-de-bico-cozido": cup(165),
  lentilha: cup(190),
  ervilha: cup(160),
  "frango-cozido": cup(140),
  camarao: cup(160),
  "macarrao-curto": cup(90),
  parmesao: cup(96),
  pecorino: cup(96),
  mucarela: cup(100),
  "queijo-meia-cura": cup(100),
  ricota: cup(240),
  manteiga: cup(224),
  requeijao: cup(288),
  "farinha-de-rosca": cup(112),
  "castanha-de-caju": cup(130),
  nozes: cup(104),
  "amendoim-torrado": cup(144),
  "semente-de-abobora": cup(144),
  alcaparra: cup(144),
  manjericao: cup(24),
  espinafre: cup(30),
};

const spoons = (n: number) => `${kitchenFraction(n, [0, 1 / 2, 1])} ${n >= 1.75 ? "colheres" : "colher"} de sopa`;

const CUP_FRACTIONS = [0, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 1];

/** "1 ½ xícara" quando a fração fecha bem; senão, a fração de baixo e o que falta em colheres. */
function inCups(cups: number): string {
  if (cups < 0.22) return spoons(cups * 16);
  const marks = CUP_FRACTIONS.map((f) => Math.floor(cups) + f);
  const label = (n: number) => `${kitchenFraction(n)} ${n >= 2 ? "xícaras" : "xícara"}`;
  const near = marks.reduce((x, y) => (Math.abs(y - cups) < Math.abs(x - cups) ? y : x));
  if (cups >= 2 || Math.abs(near - cups) / cups <= 0.06) return label(near);
  const below = marks.findLast((m) => m <= cups)!;
  const rest = Math.max(1, Math.round((cups - below) * 16));
  return `${label(below)} mais ${spoons(rest)}`;
}

type Line = { slug: string; unit: Unit; prepNote: string | null };

/** Tradução para medida de casa, ou null quando a quantidade já é fácil de entender. */
export function homeMeasure(line: Line, scaled: { grams: number | null; ml: number | null }): string | null {
  if (line.unit === "pitada") return "O que cabe entre dois dedos";
  if (line.unit === "a_gosto")
    return line.slug === "oleo" ? null : "Comece com uma pitada, prove e ponha mais se quiser";
  if (line.unit !== "g" && line.unit !== "ml") return null;
  // "2 batatas grandes", "2 filés com pele": o preparo já conta.
  if (/\{\d/.test(line.prepNote ?? "")) return null;
  if (line.slug === "gengibre" && scaled.grams) return `pedaço de uns ${Math.max(1, Math.round(scaled.grams / 5))} cm`;

  let house = HOUSE[line.slug];
  // Queijo em fatias conta-se em fatias, não em xícaras.
  if (line.slug === "mucarela" && line.prepNote?.includes("fatia")) house = SLICE(20);
  if (house && "g" in house) {
    if (!scaled.grams) return null;
    const n = scaled.grams / house.g;
    if (n < (house.half ? 0.2 : 0.6)) return null;
    const rounded = house.half && n < 5 && n >= 1 ? Math.round(n * 2) / 2 : Math.round(n);
    // 600 g não é "1 bandeja de 500 g": melhor não dizer nada do que enganar.
    if (n >= 1 && Math.abs(rounded - n) / n > 0.15) return null;
    const count = house.half && n < 5 ? kitchenFraction(n, n < 1 ? undefined : [0, 1 / 2, 1]) : String(Math.round(n));
    const plural = house.half && n < 5 ? n >= 1.75 : Math.round(n) > 1;
    return `${count} ${plural ? house.many : house.one}`;
  }
  if (house && scaled.grams) return inCups(scaled.grams / house.cup);
  if (line.unit === "ml" && scaled.ml) return inCups(scaled.ml / 240);
  return null;
}

/** O que é (e onde achar) o ingrediente que muita gente nunca comprou. Aparece no Modo Iniciante. */
export const WHAT_IS: Record<string, string> = {
  "frango-cozido":
    "Para fazer: cubra o peito com água e uma pitada de sal, cozinhe por 20 minutos em fogo médio, espere amornar e desfie com dois garfos. 500 g de peito cru rendem uns 300 g.",
  "arroz-cozido": "Arroz pronto, de preferência da geladeira. 1 xícara de arroz cru rende umas 3 de cozido.",
  "feijao-carioca-cozido": "Feijão já pronto, sem o caldo. 1 xícara de feijão cru rende umas 2 ½ de cozido.",
  "feijao-fradinho-cozido": "Feijão-fradinho já cozido, sem o caldo. Cozinha em uns 10 minutos de pressão.",
  "feijao-preto-cozido": "Feijão-preto já pronto, sem o caldo. 1 xícara de feijão cru rende umas 2 ½ de cozido.",
  "grao-de-bico-cozido": "Pode ser de lata ou caixinha, pronto para usar. É só escorrer e lavar.",
  guanciale: "Carne da bochecha do porco, curada. Se não achar, use pancetta ou bacon.",
  pecorino: "Queijo italiano de ovelha, duro e salgado. Se não achar, use parmesão.",
  "arroz-arboreo": "Arroz de grão gordo, próprio para risoto. O arroz comum não fica cremoso.",
  "goma-de-tapioca": "Goma já hidratada, úmida, vendida em saquinho na geladeira ou perto das farinhas.",
  "polvilho-azedo": "Pó branco e fino feito de mandioca. Fica perto das farinhas.",
  "flocao-de-milho": "Farinha de milho em flocos, própria para cuscuz. Não é fubá.",
  fuba: "Farinha de milho fina e amarela.",
  "azeite-de-dende": "Óleo alaranjado e de sabor forte, muito usado na Bahia. Não troque por azeite comum.",
  tahine: "Pasta de gergelim. Fica perto dos produtos árabes ou naturais.",
  curcuma: "Pó amarelo, também vendido como açafrão-da-terra.",
  colorau: "Pó vermelho de urucum, também chamado de colorífico. Dá cor e quase não arde.",
  "paprica-defumada": "Pimentão seco e moído, com gosto de defumado. Não arde.",
  cominho: "Tempero em pó de cheiro forte. Use só a medida: demais, ele domina o prato.",
  shitake: "Cogumelo de chapéu marrom e sabor forte. Se não achar, use mais cogumelo-paris.",
  shoyu: "Molho de soja, escuro e bem salgado.",
  louro: "Folha seca que dá cheiro ao cozimento. Tire antes de comer.",
  anchova: "Peixinho salgado em conserva, vendido em latinha ou vidro. Derrete no azeite.",
  alcaparra: "Botãozinho verde em conserva, salgado e azedinho. Fica perto das azeitonas.",
  "fermento-quimico": "O pó branco de bolo, da latinha. Não é o de pão.",
  "fermento-biologico": "Fermento de pão, seco, em envelope. Não é o pó de bolo.",
  "queijo-meia-cura": "Queijo minas firme e amarelado, bom de ralar.",
  "macarrao-curto": "Penne, parafuso, fusilli ou o que você tiver.",
  "caldo-de-legumes":
    "Pode ser caseiro ou 1 cubinho de caldo dissolvido em água quente. Se for de cubinho, ponha menos sal.",
};
