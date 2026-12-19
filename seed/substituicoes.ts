/**
 * Base de substituições curadas (seção 6.4). Qualidade: 3 quase igual, 2 boa, 1 quebra-galho.
 * "role" restringe a troca a um papel do ingrediente na receita (ex.: ovo como liga).
 * Esta é a primeira leva, focada nas receitas do seed; a meta são 120 pares.
 */
export type SeedSubstitution = {
  from: string;
  to: string;
  role?: string;
  ratio: number;
  ratioNote?: string;
  flavor: string;
  step?: string;
  quality: 1 | 2 | 3;
};

export const SUBSTITUTIONS: SeedSubstitution[] = [
  // Creme de leite
  {
    from: "creme-de-leite",
    to: "requeijao",
    ratio: 1,
    flavor: "Fica mais salgado e encorpado. Prove antes de pôr sal.",
    quality: 2,
  },
  {
    from: "creme-de-leite",
    to: "iogurte-natural",
    ratio: 1,
    flavor: "Mais leve e um pouco ácido.",
    step: "Junte fora do fogo e não deixe ferver, ou talha.",
    quality: 2,
  },
  {
    from: "creme-de-leite",
    to: "leite-de-coco",
    ratio: 1,
    flavor: "Sabor de coco suave; fica ótimo em molhos com especiarias.",
    quality: 2,
  },
  {
    from: "creme-de-leite",
    to: "leite",
    ratio: 1,
    ratioNote: "1 xícara de leite + 1 colher de sopa de manteiga",
    flavor: "Molho mais ralo.",
    step: "Deixe reduzir 2 a 3 minutos a mais em fogo baixo.",
    quality: 1,
  },
  // Leite
  {
    from: "leite",
    to: "bebida-de-aveia",
    ratio: 1,
    flavor: "Levemente adocicado; quase não se percebe em massas.",
    quality: 3,
  },
  {
    from: "leite",
    to: "agua",
    role: "liquid",
    ratio: 1,
    ratioNote: "mesma medida + 1 colher de sopa de manteiga",
    flavor: "Menos sabor e cor mais clara.",
    quality: 1,
  },
  // Manteiga
  {
    from: "manteiga",
    to: "azeite",
    role: "fat",
    ratio: 0.75,
    ratioNote: "¾ da medida",
    flavor: "Sabor frutado no lugar do amanteigado.",
    quality: 2,
  },
  {
    from: "manteiga",
    to: "oleo",
    role: "fat",
    ratio: 0.75,
    ratioNote: "¾ da medida",
    flavor: "Neutro: perde o sabor de manteiga.",
    quality: 2,
  },
  // Iogurte
  {
    from: "iogurte-natural",
    to: "creme-de-leite",
    ratio: 1,
    ratioNote: "mesma medida + 1 colher de chá de limão",
    flavor: "Mais gorduroso e menos ácido.",
    quality: 2,
  },
  {
    from: "iogurte-natural",
    to: "leite-de-coco",
    role: "acid",
    ratio: 1,
    ratioNote: "mesma medida + 1 colher de sopa de limão",
    flavor: "Versão sem lactose; amacia um pouco menos.",
    quality: 1,
  },
  // Queijos
  { from: "pecorino", to: "parmesao", ratio: 1, flavor: "Mais suave e menos salgado.", quality: 3 },
  {
    from: "parmesao",
    to: "pecorino",
    ratio: 0.8,
    ratioNote: "um pouco menos: é mais salgado",
    flavor: "Mais picante e salgado.",
    quality: 3,
  },
  // Carnes por papel
  { from: "guanciale", to: "bacon", ratio: 1, flavor: "Defumado: muda o perfil, mas continua ótimo.", quality: 2 },
  {
    from: "peito-de-frango",
    to: "sobrecoxa-de-frango",
    role: "protein",
    ratio: 1,
    flavor: "Mais suculento e saboroso.",
    step: "Cozinhe 3 a 5 minutos a mais.",
    quality: 3,
  },
  {
    from: "sobrecoxa-de-frango",
    to: "peito-de-frango",
    role: "protein",
    ratio: 1,
    flavor: "Mais magro e um pouco mais seco.",
    step: "Reduza o tempo em uns 5 minutos para não ressecar.",
    quality: 2,
  },
  // Ovo por papel
  {
    from: "ovo",
    to: "linhaca",
    role: "binder",
    ratio: 1,
    ratioNote: "1 ovo = 1 colher de sopa de linhaça moída + 3 de água",
    flavor: "Leve gosto de castanha; massa um pouco mais densa.",
    step: "Misture a linhaça com a água e espere 5 minutos para virar gel.",
    quality: 2,
  },
  {
    from: "ovo",
    to: "banana",
    role: "binder",
    ratio: 1,
    ratioNote: "1 ovo = ½ banana amassada",
    flavor: "Adoça e deixa gosto de banana.",
    quality: 1,
  },
  {
    from: "gema",
    to: "ovo",
    role: "binder",
    ratio: 0.5,
    ratioNote: "2 gemas = 1 ovo inteiro",
    flavor: "Molho menos amarelo e um pouco menos cremoso.",
    quality: 2,
  },
  // Vinho e ácidos
  {
    from: "vinho-branco",
    to: "caldo-de-legumes",
    ratio: 1,
    ratioNote: "mesma medida + 1 colher de sopa de limão",
    flavor: "Menos complexo, mas mantém a acidez.",
    quality: 2,
  },
  {
    from: "vinho-branco",
    to: "vinagre-de-vinho",
    ratio: 0.25,
    ratioNote: "1 colher de sopa de vinagre + o resto de caldo",
    flavor: "Acidez parecida, sem o aroma do vinho.",
    quality: 2,
  },
  {
    from: "limao",
    to: "vinagre-de-vinho",
    role: "acid",
    ratio: 0.5,
    ratioNote: "metade da medida",
    flavor: "Acidez sem o perfume cítrico.",
    quality: 2,
  },
  {
    from: "mostarda",
    to: "limao",
    role: "acid",
    ratio: 0.5,
    ratioNote: "1 colher de chá de suco por colher de mostarda",
    flavor: "Perde o picante da mostarda.",
    quality: 1,
  },
  {
    from: "vinagre-balsamico",
    to: "vinagre-de-vinho",
    ratio: 0.5,
    ratioNote: "metade + 1 pitada de açúcar",
    flavor: "Menos doce e encorpado.",
    quality: 1,
  },
  // Caldo
  {
    from: "caldo-de-legumes",
    to: "agua",
    ratio: 1,
    ratioNote: "mesma medida + sal a gosto",
    flavor: "Menos profundo: capriche na cebola e no queijo.",
    quality: 1,
  },
  // Arroz e grãos
  {
    from: "arroz-arboreo",
    to: "arroz-branco",
    ratio: 1,
    flavor: "Fica menos cremoso: é um arroz molhadinho, não um risoto de verdade.",
    step: "Mexa mais e use um pouco menos de caldo.",
    quality: 1,
  },
  { from: "grao-de-bico-cozido", to: "feijao-branco-cozido", ratio: 1, flavor: "Mais macio e cremoso.", quality: 2 },
  // Tomate
  {
    from: "tomate-pelado",
    to: "tomate",
    ratio: 1.25,
    ratioNote: "5 tomates maduros por lata",
    flavor: "Mais fresco e menos encorpado.",
    step: "Tire a pele e cozinhe 5 minutos a mais.",
    quality: 2,
  },
  {
    from: "tomate",
    to: "tomate-pelado",
    role: "base",
    ratio: 1,
    flavor: "Sabor mais cozido; bom em molhos, não em saladas.",
    quality: 1,
  },
  {
    from: "ketchup",
    to: "extrato-de-tomate",
    ratio: 0.5,
    ratioNote: "metade da medida + 1 colher de chá de açúcar",
    flavor: "Menos doce e mais tomate.",
    quality: 2,
  },
  // Leite de coco
  {
    from: "leite-de-coco",
    to: "creme-de-leite",
    ratio: 1,
    flavor: "Perde o sabor de coco e deixa de ser vegano.",
    quality: 2,
  },
  // Ervas e folhas
  { from: "cebolinha", to: "salsinha", ratio: 1, flavor: "Mais herbal, menos ardido.", quality: 2 },
  { from: "coentro", to: "salsinha", ratio: 1, flavor: "Sabor mais neutro.", quality: 2 },
  { from: "salsinha", to: "cebolinha", ratio: 1, flavor: "Um pouco mais ardida.", quality: 2 },
  {
    from: "salsinha",
    to: "salsinha-desidratada",
    ratio: 0.33,
    ratioNote: "1 colher de sopa fresca = 1 colher de chá seca",
    flavor: "Menos frescor; junte antes, não só no fim.",
    quality: 1,
  },
  { from: "manjericao", to: "salsinha", ratio: 1, flavor: "Perde o aroma típico, mas mantém o verde.", quality: 1 },
  {
    from: "espinafre",
    to: "couve",
    ratio: 1,
    flavor: "Mais firme: corte bem fininho.",
    step: "Cozinhe 2 minutos a mais.",
    quality: 2,
  },
  // Aromáticos
  { from: "cebola", to: "alho-poro", ratio: 1, flavor: "Mais suave e adocicado.", quality: 2 },
  {
    from: "gengibre",
    to: "alho",
    role: "aromatic",
    ratio: 0.5,
    ratioNote: "metade da medida",
    flavor: "Perde o fresco picante do gengibre.",
    quality: 1,
  },
  // Especiarias
  { from: "paprica-defumada", to: "paprica-doce", ratio: 1, flavor: "Sem o defumado.", quality: 2 },
  {
    from: "curry-em-po",
    to: "curcuma",
    ratio: 0.5,
    ratioNote: "½ de cúrcuma + ½ de cominho",
    flavor: "Mais simples, ainda aromático.",
    quality: 1,
  },
  { from: "cominho", to: "paprica-doce", ratio: 1, flavor: "Muda o perfil: menos terroso.", quality: 1 },
  // Doces
  { from: "mel", to: "acucar", ratio: 1, flavor: "Menos aroma.", quality: 2 },
  {
    from: "cacau-em-po",
    to: "achocolatado",
    ratio: 2,
    ratioNote: "o dobro da medida",
    flavor: "Mais doce e menos chocolate.",
    step: "Corte um pouco do açúcar ou do leite condensado se puder.",
    quality: 1,
  },
  // Gorduras e pães
  { from: "oleo", to: "azeite", ratio: 1, flavor: "Sabor de azeite aparece um pouco.", quality: 3 },
  { from: "azeite", to: "oleo", role: "fat", ratio: 1, flavor: "Neutro: perde o frutado.", quality: 2 },
  {
    from: "pao-italiano",
    to: "pao-frances",
    ratio: 1,
    ratioNote: "1 pão francês = 2 fatias",
    flavor: "Mais leve e crocante.",
    step: "Corte na diagonal para fatias maiores.",
    quality: 2,
  },
  { from: "cogumelo-paris", to: "shitake", ratio: 1, flavor: "Sabor mais intenso.", quality: 3 },
  { from: "shitake", to: "cogumelo-paris", ratio: 1, flavor: "Mais suave.", quality: 2 },
];
