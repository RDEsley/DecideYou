import type { SeedRecipe } from "./types";

export const RECIPES_2: SeedRecipe[] = [
  {
    slug: "carbonara",
    title: "Carbonara de verdade",
    subtitle: "Gema, queijo, guanciale e pimenta. Sem creme de leite.",
    tier: "classic",
    origin: "Clássico romano",
    whyGood: "O molho é só gema, queijo e a água da massa, emulsionados fora do fogo: cremoso sem creme.",
    meals: ["lunch", "dinner"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 20,
    totalMin: 20,
    servings: 2,
    cost: 2,
    moods: ["impress", "quick"],
    equipment: ["stove"],
    utensils: ["Panela grande para a massa", "Frigideira larga", "Tigela", "Pegador de massa", "Ralador"],
    imageAlt:
      "Ninho de espaguete com molho amarelo brilhante, cubos de guanciale crocantes e pimenta-do-reino moída por cima.",
    groups: [
      {
        title: "Massa",
        items: [
          { i: "espaguete", qty: 200, unit: "g", g: 200, imp: "essential", role: "base" },
          {
            i: "sal",
            qty: null,
            unit: "a_gosto",
            g: null,
            imp: "important",
            role: "seasoning",
            scales: false,
            prep: "para a água (1 colher de sopa rasa a cada 2 litros)",
          },
        ],
      },
      {
        title: "Para o molho",
        items: [
          { i: "guanciale", qty: 100, unit: "g", g: 100, imp: "important", role: "protein", prep: "em tiras de 1 cm" },
          { i: "gema", qty: 3, unit: "un", g: 51, imp: "essential", role: "binder" },
          { i: "ovo", qty: 1, unit: "un", g: 50, imp: "important", role: "binder" },
          { i: "pecorino", qty: 50, unit: "g", g: 50, imp: "important", role: "seasoning", prep: "ralado fino" },
          {
            i: "pimenta-do-reino",
            qty: 1,
            unit: "colher_cha",
            g: 2,
            imp: "important",
            role: "seasoning",
            prep: "moída grossa na hora",
          },
        ],
      },
    ],
    seasonings: [
      {
        i: "pimenta-do-reino",
        label: "Pimenta-do-reino",
        why: "Não é detalhe: é ingrediente principal. Moída grossa, dá o calor que corta a gordura.",
      },
      {
        i: "pecorino",
        label: "Pecorino",
        why: "Salgado e picante, é o queijo original. Parmesão funciona, com sabor mais suave.",
      },
      {
        i: "guanciale",
        label: "Gordura do guanciale",
        why: "É o tempero do molho: não descarte a gordura que derreter.",
      },
      {
        label: "Raspas de limão-siciliano",
        why: "Quer um toque a mais? Um pouco por cima, só na hora de servir.",
        upgrade: true,
      },
    ],
    variations: [
      "Com bacon de boa qualidade, se não achar guanciale ou pancetta (sabor mais defumado).",
      "Metade pecorino, metade parmesão, para um sabor mais suave.",
    ],
    steps: [
      {
        short: "Ferva água com sal e cozinhe a massa até al dente. Guarde 1 xícara da água.",
        beginner:
          "Ferva 2 litros de água, junte o sal e o espaguete. Cozinhe 2 minutos a menos que o pacote indica, mexendo no começo para não grudar. Antes de escorrer, tire 1 xícara da água do cozimento.",
        cooking: true,
        cue: "macia por fora, com um fio firme no centro ao morder",
        technique: "massa-al-dente",
        timer: 540,
        uses: ["espaguete", "sal"],
      },
      {
        short: "Enquanto isso, doure o guanciale na frigideira fria, em fogo médio.",
        beginner:
          "Coloque o guanciale na frigideira ainda fria e ligue em fogo médio. A gordura vai derretendo aos poucos. Mexa de vez em quando por 6 a 8 minutos. Desligue e deixe a gordura na frigideira.",
        cooking: true,
        cue: "tiras douradas e crocantes nas bordas, gordura transparente",
        timer: 420,
        uses: ["guanciale"],
      },
      {
        short: "Bata gemas, ovo, pecorino e pimenta numa pasta grossa.",
        beginner:
          "Numa tigela, misture as gemas, o ovo, quase todo o queijo (guarde um pouco para servir) e a pimenta, até virar uma pasta grossa e amarela.",
        uses: ["gema", "ovo", "pecorino", "pimenta-do-reino"],
      },
      {
        short:
          "Fora do fogo, junte a massa ao guanciale, depois o creme de ovos e água da massa aos poucos, mexendo rápido.",
        beginner:
          "Escorra a massa e coloque na frigideira com o guanciale, com o fogo DESLIGADO. Mexa 30 segundos para esfriar um pouco. Junte 2 colheres da água da massa na tigela dos ovos, misture e despeje sobre a massa. Mexa rápido com o pegador, pingando mais água até ficar cremoso.",
        cooking: true,
        cue: "molho liso e brilhante que cobre os fios, sem pedacinhos de ovo",
        technique: "emulsao-carbonara",
        warning: "Com o fogo ligado, o ovo cozinha e vira ovo mexido.",
        mistake: "Pôr o ovo com a frigideira muito quente. Espere 30 segundos.",
        uses: ["espaguete", "guanciale", "gema", "ovo"],
      },
    ],
    plating:
      "Enrole a massa no pegador e deposite em ninho no centro do prato. Por cima, o resto do queijo, mais pimenta e algumas tiras crocantes de guanciale.",
    leftovers: "Carbonara não reaquece bem: o molho talha. Faça a quantidade certa.",
    storage: "Se sobrar, geladeira por 1 dia. Reaqueça em fogo mínimo com água, mexendo sem parar.",
    safety:
      "As gemas não chegam a cozinhar por completo: não sirva para gestantes, crianças pequenas, idosos ou pessoas com imunidade baixa.",
    pairings: [
      { kind: "side", text: "Salada de folhas com limão" },
      { kind: "drink", text: "Vinho branco seco ou água com gás e limão" },
    ],
  },
  {
    slug: "risoto-de-cogumelos",
    title: "Risoto de cogumelos",
    subtitle: "Cremoso, com dois tipos de cogumelo dourados à parte",
    tier: "classic",
    origin: "Clássico italiano",
    whyGood: "Dourar os cogumelos separado e só juntar no fim mantém o sabor tostado e a textura firme.",
    meals: ["lunch", "dinner"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 35,
    totalMin: 40,
    servings: 3,
    cost: 2,
    moods: ["impress", "comfort"],
    equipment: ["stove"],
    utensils: ["Panela larga de fundo grosso", "Panela para o caldo", "Concha", "Colher de pau"],
    imageAlt: "Risoto cremoso num prato fundo, coberto de cogumelos dourados, lascas de parmesão e salsinha.",
    groups: [
      {
        title: "Cogumelos",
        items: [
          { i: "cogumelo-paris", qty: 200, unit: "g", g: 200, imp: "essential", role: "base", prep: "fatiado" },
          { i: "shitake", qty: 100, unit: "g", g: 100, imp: "optional", role: "base", prep: "em tiras" },
          { i: "azeite", qty: 1, unit: "colher_sopa", g: 13, imp: "important", role: "fat" },
        ],
      },
      {
        title: "Risoto",
        items: [
          { i: "caldo-de-legumes", qty: 1200, unit: "ml", g: 1200, imp: "essential", role: "liquid", prep: "quente" },
          { i: "manteiga", qty: 1, unit: "colher_sopa", g: 15, imp: "important", role: "fat" },
          { i: "cebola", qty: 0.5, unit: "un", g: 75, imp: "important", role: "aromatic", prep: "picadinha" },
          { i: "alho", qty: 1, unit: "dente", g: 5, imp: "optional", role: "aromatic", prep: "picado" },
          { i: "arroz-arboreo", qty: 1.5, unit: "xicara", g: 270, imp: "essential", role: "base" },
          { i: "vinho-branco", qty: 0.5, unit: "xicara", g: 120, imp: "important", role: "acid" },
          { i: "sal", qty: null, unit: "a_gosto", g: null, imp: "important", role: "seasoning", scales: false },
        ],
      },
      {
        title: "Mantecatura",
        items: [
          { i: "manteiga", qty: 2, unit: "colher_sopa", g: 30, imp: "important", role: "fat", prep: "gelada" },
          { i: "parmesao", qty: 60, unit: "g", g: 60, imp: "important", role: "seasoning", prep: "ralado" },
          { i: "salsinha", qty: 1, unit: "colher_sopa", g: 4, imp: "optional", role: "garnish", prep: "picada" },
          {
            i: "pimenta-do-reino",
            qty: null,
            unit: "a_gosto",
            g: null,
            imp: "optional",
            role: "seasoning",
            scales: false,
          },
        ],
      },
    ],
    seasonings: [
      {
        i: "vinho-branco",
        label: "Vinho branco",
        why: "A acidez equilibra a cremosidade do queijo e da manteiga. Sem vinho, use 1 colher de sopa de suco de limão no fim.",
      },
      { i: "parmesao", label: "Parmesão", why: "Sal e sabor profundo (umami) que amarram o prato." },
      { i: "shitake", label: "Shiitake", why: "Sabor mais intenso e defumado que o cogumelo-paris sozinho." },
      { label: "Tomilho fresco", why: "Quer um toque a mais? Algumas folhas junto com os cogumelos.", upgrade: true },
    ],
    variations: [
      "Com cogumelo seco: hidrate 20 g de funghi em água quente e use essa água no caldo.",
      "Vegano: azeite no lugar da manteiga e levedura nutricional no lugar do queijo.",
    ],
    steps: [
      {
        short: "Aqueça o caldo e mantenha quente em fogo mínimo.",
        beginner:
          "Numa panela, deixe o caldo quase fervendo e abaixe o fogo para o mínimo. Caldo frio para o cozimento do arroz: precisa estar quente.",
        uses: ["caldo-de-legumes"],
      },
      {
        short: "Doure os cogumelos no azeite em fogo alto, tempere com sal e reserve.",
        beginner:
          "Na panela larga, aqueça o azeite em fogo alto. Junte os cogumelos numa camada só e deixe 2 minutos sem mexer. Mexa e doure mais 3 minutos. Tempere com sal e tire da panela.",
        cooking: true,
        cue: "cogumelos dourados nas bordas, sem água no fundo",
        timer: 300,
        mistake: "Salgar no começo: o cogumelo solta água e cozinha em vez de dourar.",
        uses: ["cogumelo-paris", "shitake", "azeite"],
      },
      {
        short: "Na mesma panela, manteiga e cebola até ficar transparente; junte alho e o arroz e toste 2 min.",
        beginner:
          "Abaixe para fogo médio, derreta a manteiga e refogue a cebola por 4 minutos. Junte o alho por 30 segundos e o arroz. Mexa por 2 minutos, até os grãos ficarem com as bordas transparentes.",
        cooking: true,
        cue: "grãos com borda translúcida e centro branco, cheiro de pipoca leve",
        technique: "dourar-cebola",
        timer: 360,
        uses: ["manteiga", "cebola", "alho", "arroz-arboreo"],
      },
      {
        short: "Junte o vinho e deixe evaporar.",
        beginner: "Despeje o vinho e mexa até ele quase sumir e o cheiro de álcool passar, cerca de 1 minuto.",
        cooking: true,
        cue: "o cheiro de álcool some e o fundo fica quase seco",
        timer: 60,
        uses: ["vinho-branco"],
      },
      {
        short: "Adicione o caldo concha a concha, mexendo, por 16 a 18 min.",
        beginner:
          "Coloque uma concha de caldo e mexa devagar. Quando quase secar, coloque outra. Repita por 16 a 18 minutos. Prove os grãos a partir dos 15 minutos.",
        cooking: true,
        cue: "grão macio com um leve firme no centro e risoto que escorre devagar, como uma onda",
        technique: "risoto-caldo",
        timer: 1020,
        uses: ["caldo-de-legumes"],
      },
      {
        short: "Fora do fogo, manteiga gelada, parmesão e os cogumelos. Descanse 1 min.",
        beginner:
          "Desligue o fogo. Junte a manteiga gelada e o parmesão e mexa com vigor por 30 segundos. Misture metade dos cogumelos, acerte o sal e deixe tampado 1 minuto.",
        uses: ["manteiga", "parmesao", "cogumelo-paris", "shitake"],
      },
    ],
    plating:
      "Prato fundo aquecido. Bata no fundo do prato para o risoto se espalhar sozinho. Por cima, o resto dos cogumelos, lascas de parmesão, salsinha e pimenta.",
    leftovers: "Vira arancini: bolinhas recheadas com queijo, empanadas e fritas ou assadas na airfryer.",
    storage: "Geladeira por até 2 dias. Reaqueça com um pouco de caldo, mexendo.",
    pairings: [
      { kind: "side", text: "Salada de rúcula com lascas de parmesão" },
      { kind: "drink", text: "Vinho branco seco" },
    ],
  },
  {
    slug: "curry-grao-de-bico",
    title: "Curry de grão-de-bico com leite de coco",
    subtitle: "Vegano, cremoso e pronto em 30 minutos",
    tier: "simple_special",
    origin: "Inspiração indiana",
    whyGood: "Especiarias tostadas no óleo antes do tomate dão a profundidade de um curry que cozinhou por horas.",
    meals: ["lunch", "dinner"],
    cuisine: "indiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 30,
    servings: 4,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela média", "Colher de pau", "Ralador"],
    imageAlt: "Tigela de curry alaranjado com grão-de-bico, espinafre e coentro, ao lado de arroz e meio limão.",
    groups: [
      {
        title: "Base",
        items: [
          { i: "oleo", qty: 2, unit: "colher_sopa", g: 26, imp: "important", role: "fat" },
          { i: "cebola", qty: 1, unit: "un", g: 150, imp: "important", role: "aromatic", prep: "picada" },
          { i: "alho", qty: 3, unit: "dente", g: 15, imp: "important", role: "aromatic", prep: "picado" },
          { i: "gengibre", qty: 1, unit: "colher_sopa", g: 8, imp: "important", role: "aromatic", prep: "ralado" },
          { i: "curry-em-po", qty: 1, unit: "colher_sopa", g: 6, imp: "essential", role: "seasoning" },
          { i: "curcuma", qty: 0.5, unit: "colher_cha", g: 1, imp: "optional", role: "seasoning" },
          { i: "cominho", qty: 1, unit: "colher_cha", g: 2, imp: "optional", role: "seasoning" },
        ],
      },
      {
        title: "Curry",
        items: [
          { i: "tomate-pelado", qty: 400, unit: "g", g: 400, imp: "important", role: "base", prep: "amassado" },
          {
            i: "grao-de-bico-cozido",
            qty: 2,
            unit: "xicara",
            g: 330,
            imp: "essential",
            role: "protein",
            prep: "escorrido",
          },
          { i: "leite-de-coco", qty: 200, unit: "ml", g: 200, imp: "important", role: "fat" },
          { i: "espinafre", qty: 2, unit: "xicara", g: 60, imp: "optional", role: "base" },
          { i: "sal", qty: null, unit: "a_gosto", g: null, imp: "important", role: "seasoning", scales: false },
        ],
      },
      {
        title: "Para finalizar",
        items: [
          { i: "limao", qty: 0.5, unit: "un", g: 15, imp: "important", role: "acid", prep: "suco" },
          { i: "coentro", qty: 2, unit: "colher_sopa", g: 6, imp: "optional", role: "garnish", prep: "picado" },
        ],
      },
    ],
    seasonings: [
      {
        i: "curry-em-po",
        label: "Curry em pó",
        why: "Mistura pronta de especiarias que dá a base do sabor; tostado, fica muito mais aromático.",
      },
      { i: "gengibre", label: "Gengibre", why: "Picância fresca que equilibra a gordura do leite de coco." },
      { i: "limao", label: "Limão no final", why: "Acorda todos os sabores. Sem ele, o curry fica pesado." },
      { label: "Pimenta dedo-de-moça", why: "Quer picante? 1 picada sem sementes junto com o alho.", upgrade: true },
    ],
    variations: [
      "Com abóbora em cubos, cozida junto com o tomate.",
      "Com frango em cubos selado antes da cebola (deixa de ser vegano).",
    ],
    steps: [
      {
        short: "Refogue a cebola no óleo até dourar; junte alho e gengibre por 1 min.",
        beginner:
          "Aqueça o óleo em fogo médio e refogue a cebola por 6 a 8 minutos. Junte alho e gengibre e mexa por 1 minuto.",
        cooking: true,
        cue: "cebola dourada e cheiro forte de alho e gengibre",
        technique: "dourar-cebola",
        timer: 480,
        uses: ["oleo", "cebola", "alho", "gengibre"],
      },
      {
        short: "Toste as especiarias por 1 min.",
        beginner: "Junte curry, cúrcuma e cominho e mexa sem parar por 1 minuto. Se grudar, pingue um pouco de água.",
        cooking: true,
        cue: "pasta perfumada, sem escurecer",
        technique: "tostar-especiarias",
        timer: 60,
        uses: ["curry-em-po", "curcuma", "cominho"],
      },
      {
        short: "Junte tomate e grão-de-bico; cozinhe 10 min.",
        beginner:
          "Coloque o tomate amassado e o grão-de-bico, tempere com sal e deixe borbulhar em fogo baixo por 10 minutos, mexendo às vezes.",
        cooking: true,
        cue: "molho engrossado, gordura começando a brilhar na superfície",
        timer: 600,
        uses: ["tomate-pelado", "grao-de-bico-cozido", "sal"],
      },
      {
        short: "Adicione o leite de coco e o espinafre; cozinhe até murchar.",
        beginner: "Junte o leite de coco e o espinafre e mexa por 2 a 3 minutos, até o espinafre murchar.",
        cooking: true,
        cue: "espinafre murcho e molho cremoso, cor laranja",
        timer: 180,
        uses: ["leite-de-coco", "espinafre"],
      },
      {
        short: "Desligue, finalize com limão e coentro e acerte o sal.",
        beginner: "Desligue o fogo, esprema o limão, prove e ajuste o sal. Espalhe o coentro por cima.",
        uses: ["limao", "coentro"],
      },
    ],
    plating:
      "Arroz de um lado da tigela, curry do outro, coentro e um fio de leite de coco por cima, meio limão ao lado.",
    leftovers: "Fica ainda melhor no dia seguinte. Reaqueça com um pouco de água.",
    storage: "Geladeira por até 4 dias; congela por 3 meses. Ótimo para marmita.",
    pairings: [
      { kind: "side", text: "Arroz basmati ou pão sírio" },
      { kind: "drink", text: "Lassi de manga ou chá gelado" },
    ],
  },
  {
    slug: "brigadeiro-de-colher",
    title: "Brigadeiro de colher",
    subtitle: "Cremoso, com cacau de verdade",
    tier: "simple_special",
    origin: "Clássico brasileiro",
    whyGood: "Cacau 100% e um pouco de creme de leite no fim deixam o brigadeiro menos doce e com textura de mousse.",
    meals: ["supper", "snack"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 15,
    totalMin: 15,
    servings: 4,
    cost: 1,
    moods: ["comfort", "quick"],
    equipment: ["stove"],
    utensils: ["Panela pequena de fundo grosso", "Espátula de silicone"],
    imageAlt: "Tacinhas de vidro com brigadeiro cremoso e brilhante, colherzinha e cacau polvilhado por cima.",
    groups: [
      {
        title: "Brigadeiro",
        items: [
          { i: "leite-condensado", qty: 395, unit: "g", g: 395, imp: "essential", role: "base" },
          { i: "cacau-em-po", qty: 3, unit: "colher_sopa", g: 21, imp: "essential", role: "base", prep: "peneirado" },
          { i: "manteiga", qty: 1, unit: "colher_sopa", g: 15, imp: "important", role: "fat" },
          { i: "sal", qty: null, unit: "pitada", g: null, imp: "optional", role: "seasoning", scales: false },
          { i: "creme-de-leite", qty: 100, unit: "g", g: 100, imp: "important", role: "fat" },
        ],
      },
    ],
    seasonings: [
      { i: "sal", label: "Pitada de sal", why: "Realça o chocolate e corta o excesso de doce." },
      {
        i: "cacau-em-po",
        label: "Cacau 100%",
        why: "Sabor de chocolate de verdade, menos açucarado que achocolatado.",
      },
      {
        label: "Raspas de laranja ou café",
        why: "Quer um toque a mais? Raspas de laranja ou 1 colher de chá de café solúvel na panela.",
        upgrade: true,
      },
    ],
    variations: [
      "Branco: sem cacau, com raspas de limão no final.",
      "Meio amargo: 50 g de chocolate 70% picado junto com o creme de leite.",
    ],
    steps: [
      {
        short: "Misture leite condensado, cacau, manteiga e sal na panela fria.",
        beginner:
          "Coloque tudo, menos o creme de leite, na panela ainda fria e misture bem até o cacau sumir na massa, sem grumos.",
        uses: ["leite-condensado", "cacau-em-po", "manteiga", "sal"],
      },
      {
        short: "Cozinhe em fogo baixo, mexendo sem parar, até soltar do fundo por 1 a 2 segundos.",
        beginner: "Ligue o fogo baixo e mexa sem parar, raspando o fundo e as laterais, por 8 a 10 minutos.",
        cooking: true,
        cue: "ao inclinar a panela, a massa escorrega inteira e mostra o fundo por 1 ou 2 segundos",
        technique: "ponto-brigadeiro",
        timer: 540,
        warning: "Açúcar quente queima: não prove direto da panela.",
        mistake: "Passar do ponto: depois de frio ele fica duro, não de colher.",
        uses: ["leite-condensado"],
      },
      {
        short: "Desligue, misture o creme de leite e distribua em potinhos.",
        beginner: "Desligue o fogo e misture o creme de leite até ficar liso e brilhante. Distribua em tacinhas.",
        uses: ["creme-de-leite"],
      },
      {
        short: "Sirva morno ou gelado.",
        beginner: "Morno fica cremoso como calda; depois de 1 hora na geladeira, fica com textura de mousse.",
      },
    ],
    plating:
      "Tacinhas pequenas de vidro, cacau peneirado por cima e uma colherzinha espetada. Granulado de chocolate de boa qualidade dá o acabamento clássico.",
    leftovers: "Se endurecer na geladeira, 10 segundos no micro-ondas devolvem a cremosidade.",
    storage: "Geladeira por até 5 dias, coberto.",
    pairings: [
      { kind: "drink", text: "Café espresso" },
      { kind: "side", text: "Morangos frescos para mergulhar" },
    ],
  },
  {
    slug: "bruschetta-tomate",
    title: "Bruschetta de tomate e manjericão",
    subtitle: "Pão tostado, alho esfregado e tomate temperado",
    tier: "simple_special",
    origin: "Clássico italiano",
    whyGood: "Esfregar o alho cru no pão ainda quente perfuma tudo sem ficar ardido.",
    meals: ["snack", "supper"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 15,
    servings: 4,
    cost: 1,
    moods: ["light", "quick", "impress"],
    equipment: ["oven"],
    utensils: ["Assadeira", "Tábua e faca serrilhada", "Tigela"],
    imageAlt: "Fatias de pão tostado cobertas de tomate em cubos brilhando de azeite, com folhas de manjericão.",
    groups: [
      {
        title: "Tomate temperado",
        items: [
          {
            i: "tomate",
            qty: 4,
            unit: "un",
            g: 480,
            imp: "essential",
            role: "base",
            prep: "sem sementes, em cubinhos",
          },
          {
            i: "manjericao",
            qty: 0.5,
            unit: "maco",
            g: 15,
            imp: "important",
            role: "aromatic",
            prep: "folhas rasgadas",
          },
          { i: "azeite", qty: 3, unit: "colher_sopa", g: 39, imp: "important", role: "fat" },
          { i: "sal", qty: 0.5, unit: "colher_cha", g: 3, imp: "important", role: "seasoning" },
          {
            i: "pimenta-do-reino",
            qty: null,
            unit: "a_gosto",
            g: null,
            imp: "optional",
            role: "seasoning",
            scales: false,
          },
          { i: "vinagre-balsamico", qty: 1, unit: "colher_cha", g: 5, imp: "optional", role: "acid" },
        ],
      },
      {
        title: "Pão",
        items: [
          {
            i: "pao-italiano",
            qty: 8,
            unit: "fatia",
            g: 320,
            imp: "essential",
            role: "base",
            prep: "fatias de 1,5 cm",
          },
          { i: "alho", qty: 1, unit: "dente", g: 5, imp: "important", role: "aromatic", prep: "cortado ao meio" },
        ],
      },
    ],
    seasonings: [
      {
        i: "manjericao",
        label: "Manjericão",
        why: "Rasgado com as mãos (não picado na faca) escurece menos e solta mais aroma.",
      },
      {
        i: "sal",
        label: "Sal no tomate",
        why: "Puxa o suco do tomate e vira o próprio molho. Tempere 10 minutos antes.",
      },
      {
        i: "vinagre-balsamico",
        label: "Balsâmico",
        why: "Um fio dá doçura e acidez que realçam o tomate.",
        upgrade: true,
      },
    ],
    variations: [
      "Com muçarela de búfala em pedaços (deixa de ser vegana).",
      "Com tomate-cereja assado no lugar do cru, no inverno.",
    ],
    steps: [
      {
        short: "Tempere o tomate com sal, manjericão, azeite e pimenta. Descanse 10 min.",
        beginner:
          "Numa tigela, misture o tomate em cubos, o sal, o manjericão, 2 colheres do azeite e a pimenta. Deixe 10 minutos para soltar o suco.",
        timer: 600,
        uses: ["tomate", "sal", "manjericao", "azeite", "pimenta-do-reino"],
      },
      {
        short: "Toste o pão regado com azeite no forno a 220 °C, 6 a 8 min.",
        beginner:
          "Arrume as fatias na assadeira, pincele com o resto do azeite e asse a 220 °C (forno preaquecido) por 6 a 8 minutos.",
        cooking: true,
        cue: "pão dourado nas bordas e crocante por fora, ainda macio no meio",
        technique: "pao-tostado-alho",
        timer: 420,
        warning: "Use luva para tirar a assadeira.",
        uses: ["pao-italiano", "azeite"],
      },
      {
        short: "Esfregue o alho no pão ainda quente.",
        beginner:
          "Assim que sair do forno, passe o lado cortado do alho na superfície de cada fatia, como se fosse uma lixa. O pão quente derrete o alho.",
        uses: ["alho"],
      },
      {
        short: "Cubra com o tomate na hora de servir e finalize com balsâmico.",
        beginner:
          "Coloque o tomate com uma colher por cima de cada fatia (deixe o excesso de líquido na tigela). Termine com um fio de balsâmico e mais manjericão.",
        mistake: "Montar com antecedência: o pão amolece.",
        uses: ["tomate", "vinagre-balsamico"],
      },
    ],
    plating:
      "Numa tábua de madeira, fatias levemente sobrepostas, folhas inteiras de manjericão por cima e um fio de azeite no final.",
    leftovers: "Guarde o pão e o tomate separados. O tomate temperado vira molho para massa.",
    storage: "Tomate temperado: geladeira por 1 dia. Pão tostado: pote fechado por 2 dias.",
    pairings: [
      { kind: "side", recipe: "shakshuka" },
      { kind: "drink", text: "Vinho tinto leve ou suco de uva" },
    ],
  },
];
