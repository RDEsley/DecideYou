import { passo, receita } from "./escrita";

/** Doces e sobremesas. */
export const DOCES = [
  receita({
    slug: "pudim-de-leite",
    title: "Pudim de leite condensado",
    subtitle: "Liso, sem furinhos",
    tier: "classic",
    origin: "Clássico brasileiro",
    whyGood: "Misturar sem bater e assar em banho-maria coberto: sem ar e sem fervura, não há furinho.",
    meals: ["supper", "snack"],
    cuisine: "brasileira",
    difficulty: 2,
    activeMin: 20,
    totalMin: 370,
    servings: 10,
    cost: 1,
    moods: ["comfort", "impress"],
    equipment: ["oven", "stove"],
    utensils: ["Forma de pudim de 20 cm", "Assadeira funda", "Papel-alumínio", "Peneira", "Tigela"],
    imageAlt: "Pudim de leite liso e brilhante, com calda de caramelo escorrendo pelas laterais.",
    groups: {
      Calda: `
        acucar; 1 xic; E sweetener
        agua; 80 ml; E liquid; quente`,
      Pudim: `
        leite-condensado; 395 g; E sweetener
        leite; 400 ml; E liquid
        ovo; 4 un; E binder`,
    },
    seasonings: [
      ["acucar", "Caramelo cor de guaraná", "Âmbar dá sabor; marrom-escuro amarga."],
      ["ovo", "Ovos peneirados", "A peneira segura a película da gema, que dá cheiro de ovo."],
      ["+", "Baunilha ou raspas de laranja", "Quer um toque a mais? Uma colher de chá na mistura."],
    ],
    variations: [
      "De coco: 200 ml de leite de coco no lugar de metade do leite.",
      "De café: duas colheres de chá de café solúvel no leite.",
      "De doce de leite: metade do leite condensado por doce de leite.",
      "Individual: forminhas, 30 a 35 minutos de forno.",
    ],
    steps: [
      passo(
        "Derreta o açúcar até ficar âmbar, junte a água quente e dissolva. Forre a forma.",
        "Numa panela em fogo médio-baixo, espere o açúcar derreter, girando a panela em vez de mexer. Quando ficar cor de guaraná, despeje a água quente aos poucos e mexa até dissolver. Cubra o fundo e as laterais da forma.",
        "acucar agua",
        {
          cue: "caramelo âmbar, transparente e sem pedrinhas",
          technique: "caramelo",
          warning: "A água espirra no caramelo quente: afaste o rosto e use luva.",
        },
      ),
      passo(
        "Misture os ovos sem fazer espuma, junte leite condensado e leite. Peneire na forma.",
        "Forno a 180 °C. Mexa os ovos com um garfo, devagar. Junte o leite condensado, depois o leite, e passe pela peneira direto na forma.",
        "ovo leite-condensado leite",
        { mistake: "Bater no liquidificador em velocidade alta: entra ar e o pudim fura." },
      ),
      passo(
        "Cubra com alumínio. Banho-maria a 180 °C por 60 a 80 min.",
        "Ponha a forma na assadeira e água quente até a metade da altura. Cubra bem com papel-alumínio. Comece a conferir aos 60 minutos.",
        "",
        {
          cue: "bordas firmes e centro tremendo como gelatina; faca sai limpa",
          timer: 3900,
          technique: "banho-maria",
          warning: "Tire a assadeira devagar: a água está quase fervendo.",
        },
      ),
      passo(
        "Esfrie e leve à geladeira por 4 h. Desenforme.",
        "Espere esfriar fora do forno e gele por pelo menos 4 horas. Passe uma faca na lateral, encoste o fundo em água quente por 10 segundos e vire num prato.",
        "",
        { timer: 14400 },
      ),
    ],
    plating: "Prato com borda alta, para segurar a calda.",
    leftovers: "Uma fatia gelada no café da manhã seguinte não precisa de ajuda.",
    storage: "Geladeira por até 4 dias, coberto.",
    pairings: [{ kind: "drink", text: "Café expresso" }],
  }),
  receita({
    slug: "bolo-de-caneca-chocolate",
    title: "Bolo de caneca de chocolate",
    subtitle: "Da vontade ao bolo em 5 minutos",
    tier: "simple_special",
    whyGood: "Parar quando o centro ainda parece úmido: o bolo termina de cozinhar fora do micro-ondas.",
    meals: ["supper", "snack"],
    difficulty: 1,
    activeMin: 4,
    totalMin: 6,
    servings: 1,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["microwave"],
    utensils: ["Caneca de 350 ml própria para micro-ondas", "Garfo"],
    imageAlt: "Caneca com bolo de chocolate crescido e calda escorrendo, com uma colher ao lado.",
    groups: {
      Massa: `
        ovo; 1 un; E binder
        leite; 3 cs; E liquid
        oleo; 2 cs; E fat
        acucar; 3 cs; E sweetener
        cacau-em-po; 2 cs; E base
        farinha-de-trigo; 4 cs; E base
        fermento-quimico; 0.5 cc; E leavening
        sal; pitada; I seasoning`,
      "Para o centro": `
        chocolate-meio-amargo; 15 g; O base; em um pedaço`,
    },
    seasonings: [
      ["sal", "Pitada de sal", "Deixa o chocolate mais intenso."],
      ["cacau-em-po", "Cacau", "Sabor de chocolate de verdade, com menos açúcar que o achocolatado."],
      ["+", "Café solúvel", "Quer um toque a mais? Uma pitada na massa."],
    ],
    variations: [
      "De banana: meia banana amassada no lugar do leite.",
      "De cenoura: sem cacau, com 2 colheres de cenoura ralada fina.",
      "Com pasta de amendoim no centro.",
      "Sem leite: bebida de aveia.",
    ],
    steps: [
      passo(
        "Bata ovo, leite, óleo e açúcar na caneca.",
        "Misture com o garfo até não ver fios de clara, raspando o fundo.",
        "ovo leite oleo acucar",
      ),
      passo(
        "Junte cacau, farinha, fermento e sal. Afunde o chocolate no centro.",
        "Misture até alisar. A massa deve ocupar no máximo metade da caneca, ou transborda.",
        "cacau-em-po farinha-de-trigo fermento-quimico sal chocolate-meio-amargo",
      ),
      passo(
        "Micro-ondas em potência alta por 1 min 30 s. Se preciso, mais 15 s por vez, até 3 min.",
        "Comece com 1 minuto e 30 segundos e olhe. Cada aparelho tem uma potência: some de 15 em 15 segundos.",
        "",
        {
          cue: "topo seco nas bordas e levemente úmido no centro, sem massa líquida",
          timer: 90,
          technique: "bolo-micro-ondas",
          mistake: "Tempo demais: fica borrachudo em segundos.",
          warning: "A caneca sai quente: pegue com pano.",
        },
      ),
      passo("Espere 1 min e coma.", "O descanso firma o centro e evita queimar a boca.", "", { timer: 60 }),
    ],
    plating: "Na própria caneca, com uma bola de sorvete.",
    leftovers: "Não guarde: endurece ao esfriar.",
    storage: "Misture os secos num pote e guarde por até 1 mês para fazer mais rápido.",
    safety: "O ovo precisa firmar: se houver massa líquida, volte por mais 15 segundos.",
    pairings: [{ kind: "drink", text: "Leite gelado" }],
  }),
  receita({
    slug: "mousse-de-maracuja",
    title: "Mousse de maracujá",
    subtitle: "Com calda da própria fruta",
    tier: "classic",
    origin: "Clássico brasileiro",
    whyGood: "O ácido do maracujá engrossa o leite condensado sozinho, sem gelatina.",
    meals: ["supper", "snack"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 15,
    totalMin: 195,
    servings: 6,
    cost: 1,
    moods: ["quick", "impress"],
    equipment: ["blender", "stove"],
    utensils: ["Liquidificador", "Peneira", "Panela pequena", "6 tacinhas"],
    imageAlt: "Taças de mousse amarela clara com calda de maracujá e sementes pretas por cima.",
    groups: {
      Mousse: `
        leite-condensado; 395 g; E sweetener
        creme-de-leite; 300 g; E fat; gelado
        maracuja; 200 g; E acid; só a polpa, com sementes`,
      Calda: `
        maracuja; 60 g; I acid; polpa com sementes
        acucar; 3 cs; I sweetener
        agua; 2 cs; I liquid`,
    },
    seasonings: [
      ["maracuja", "Maracujá azedo", "É ele que dá o ponto. Fruta doce demais deixa a mousse mole."],
      ["acucar", "Açúcar na calda", "Só para brilhar: a mousse já é doce."],
      ["+", "Hortelã", "Quer um toque a mais? Uma folha em cada taça."],
    ],
    variations: [
      "De limão: 120 ml de suco de limão no lugar do maracujá.",
      "De manga com limão.",
      "Com ganache de chocolate por cima.",
      "Mais leve: metade do creme de leite por iogurte natural.",
    ],
    steps: [
      passo(
        "Pulse a polpa e peneire para tirar as sementes.",
        "Pulse 3 vezes, sem triturar a semente, que amarga. Peneire apertando com a colher. Deve render uns 150 ml de suco.",
        "maracuja",
      ),
      passo(
        "Bata leite condensado, creme de leite e o suco por 2 min.",
        "Ponha o suco por último. A mistura engrossa na hora.",
        "leite-condensado creme-de-leite",
        { timer: 120, technique: "acido-engrossa" },
      ),
      passo(
        "Ferva a calda por 4 min e esfrie.",
        "Junte polpa, açúcar e água. Deixe ferver em fogo baixo. Engrossa mais quando esfria.",
        "acucar agua maracuja",
        { cue: "bolhas lentas e calda que cobre a colher", timer: 240 },
      ),
      passo("Distribua nas taças e gele por 3 h. Calda só na hora.", "Cubra e leve à geladeira até firmar.", "", {
        timer: 10800,
      }),
    ],
    plating: "Taça transparente, uma colher de calda e as sementes no centro.",
    leftovers: "Congele em forminhas: vira picolé.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", recipe: "moqueca-baiana" }],
  }),
  receita({
    slug: "arroz-doce",
    title: "Arroz-doce cremoso",
    subtitle: "Com canela e casca de limão",
    tier: "classic",
    origin: "Herança portuguesa",
    whyGood: "Cozinhar primeiro na água e só depois no leite deixa o grão macio e o creme branco.",
    meals: ["supper", "snack"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 25,
    totalMin: 50,
    servings: 8,
    cost: 1,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Panela grande de fundo grosso", "Colher de pau"],
    imageAlt: "Tigela de arroz-doce cremoso polvilhado com canela em desenhos.",
    groups: {
      "Arroz-doce": `
        arroz-branco; 200 g; E base; sem lavar
        agua; 500 ml; E liquid
        leite; 1000 ml; E liquid; quente
        leite-condensado; 200 g; I sweetener
        acucar; 3 cs; I sweetener
        canela-em-pau; 1 un; I seasoning
        limao; 0.5 un=10; O aromatic; só a casca, sem a parte branca
        sal; pitada; I seasoning
        canela; 1 cc; I garnish`,
    },
    seasonings: [
      ["canela-em-pau", "Canela em pau", "Perfuma sem escurecer o creme."],
      ["limao", "Casca de limão", "Corta o doce. Sem a parte branca, que amarga."],
      ["+", "Cravo", "Quer um toque a mais? Dois cravos na água. Tire antes de servir."],
    ],
    variations: [
      "De coco: 200 ml de leite de coco no lugar de parte do leite.",
      "Com doce de leite no lugar do leite condensado.",
      "Queimado: açúcar por cima e maçarico.",
    ],
    steps: [
      passo(
        "Cozinhe o arroz na água com canela, limão e sal, 12 min.",
        "Leve tudo ao fogo médio com a panela semiaberta, até a água quase secar.",
        "arroz-branco agua canela-em-pau limao sal",
        { cue: "grão macio por fora, com pouca água no fundo", timer: 720 },
      ),
      passo(
        "Junte o leite quente aos poucos e cozinhe 20 min, mexendo.",
        "Ponha um terço do leite por vez. Mexa sempre em fogo baixo: é isso que solta o amido.",
        "leite",
        { cue: "creme grosso, ainda mais líquido do que você quer comer", timer: 1200, technique: "risoto-caldo" },
      ),
      passo(
        "Acrescente leite condensado e açúcar. Mais 5 min.",
        "Prove antes de pôr todo o açúcar. Tire a canela e a casca.",
        "leite-condensado acucar",
        {
          cue: "ao puxar a colher, o fundo aparece por 1 segundo",
          timer: 300,
          mistake: "Deixar secar no fogo: ao esfriar vira bloco.",
        },
      ),
      passo("Sirva morno ou gelado com canela.", "Polvilhe a canela só na hora, para não manchar.", "canela"),
    ],
    plating: "Tigelinhas individuais, com a canela em linhas.",
    leftovers: "Solte com um pouco de leite antes de servir.",
    storage: "Geladeira em até 2 horas depois de pronto; dura 3 dias.",
    pairings: [{ kind: "drink", text: "Café" }],
  }),
  receita({
    slug: "banana-da-terra-caramelada",
    title: "Banana-da-terra caramelada com canela",
    subtitle: "Sobremesa ou acompanhamento",
    tier: "simple_special",
    origin: "Nordeste do Brasil",
    whyGood: "Banana-da-terra bem madura, de casca preta, carameliza no próprio açúcar.",
    meals: ["supper", "snack", "breakfast"],
    cuisine: "nordestina",
    difficulty: 1,
    activeMin: 12,
    totalMin: 12,
    servings: 2,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente", "Espátula"],
    imageAlt: "Fatias longas de banana-da-terra douradas com calda brilhante e canela.",
    groups: {
      Banana: `
        banana-da-terra; 300 g; E base; em fatias de 1 cm na diagonal
        manteiga; 1.5 cs; E fat
        acucar-mascavo; 2 cs; I sweetener
        laranja; 60 ml; I acid; só o suco
        canela; 0.5 cc; I seasoning
        sal; pitada; I seasoning`,
    },
    seasonings: [
      ["canela", "Canela", "Aquece o doce da banana."],
      ["laranja", "Suco de laranja", "Solta o caramelo do fundo e dá acidez."],
      ["+", "Coco ralado tostado", "Quer um toque a mais? Por cima, na hora."],
    ],
    variations: [
      "Salgada: só manteiga e sal, para acompanhar feijão.",
      "Com queijo coalho dourado.",
      "Vegana: óleo de coco no lugar da manteiga.",
      "Com sorvete de creme.",
    ],
    steps: [
      passo(
        "Doure a banana na manteiga, fogo médio, 2 a 3 min por lado.",
        "Derreta a manteiga e deite as fatias sem amontoar. Não mexa até dourar.",
        "banana-da-terra manteiga",
        { cue: "dourada nos dois lados e macia no garfo", timer: 150 },
      ),
      passo(
        "Junte açúcar, sal e canela. Deixe derreter, 1 min.",
        "Polvilhe entre as fatias e balance a frigideira.",
        "acucar-mascavo sal canela",
        {
          cue: "açúcar derretido e borbulhando",
          timer: 60,
          technique: "caramelo",
          warning: "Caramelo queima a pele: não encoste.",
        },
      ),
      passo("Regue com a laranja e reduza por 1 min.", "Vai borbulhar forte. Vire as fatias na calda.", "laranja", {
        cue: "calda brilhante que gruda na banana",
        timer: 60,
      }),
    ],
    plating: "Fatias sobrepostas, com a calda do fundo por cima.",
    leftovers: "Pique no mingau do dia seguinte.",
    storage: "Geladeira por até 2 dias.",
    pairings: [{ kind: "side", recipe: "baiao-de-dois" }],
  }),
  receita({
    slug: "brownie",
    title: "Brownie de casquinha fina",
    subtitle: "Úmido no centro, com nozes",
    tier: "classic",
    origin: "Estados Unidos",
    whyGood: "Bater ovos e açúcar por 3 minutos cria a casquinha brilhante que racha.",
    meals: ["snack", "supper"],
    cuisine: "americana",
    difficulty: 2,
    activeMin: 20,
    totalMin: 60,
    servings: 12,
    cost: 2,
    moods: ["comfort", "impress"],
    equipment: ["oven", "stove"],
    utensils: ["Forma quadrada de 20 cm", "Papel-manteiga", "Tigela", "Batedor de arame"],
    imageAlt: "Quadrados de brownie com casquinha rachada e interior úmido, com nozes.",
    groups: {
      Massa: `
        chocolate-meio-amargo; 200 g; E base; picado
        manteiga; 120 g; E fat
        ovo; 3 un; E binder; em temperatura ambiente
        acucar; 1 xic; E sweetener
        farinha-de-trigo; 80 g; E base
        cacau-em-po; 3 cs; I base
        sal; 0.25 cc; I seasoning
        nozes; 80 g; O garnish; picadas`,
    },
    seasonings: [
      ["sal", "Sal", "Equilibra e aumenta o sabor do chocolate."],
      ["cacau-em-po", "Cacau", "Reforça sem adoçar."],
      ["+", "Flor de sal", "Quer um toque a mais? Uma pitada por cima antes do forno."],
    ],
    variations: [
      "Com castanha-do-pará no lugar das nozes.",
      "Marmorizado de cream cheese.",
      "Sem glúten: farinha de amêndoas, mesma medida.",
      "Com doce de leite em colheradas sobre a massa.",
    ],
    steps: [
      passo(
        "Forno a 180 °C. Derreta chocolate e manteiga em banho-maria e amorne.",
        "Forre a forma com papel-manteiga. Ponha a tigela sobre uma panela com água quente, sem encostar, e mexa até derreter. Espere 5 minutos.",
        "chocolate-meio-amargo manteiga",
        { cue: "mistura lisa, sem pedaços", technique: "banho-maria" },
      ),
      passo("Bata ovos e açúcar por 3 min, até clarear.", "Bata com vontade. O volume quase dobra.", "ovo acucar", {
        timer: 180,
      }),
      passo(
        "Junte o chocolate. Misture farinha, cacau, sal e nozes só até sumir.",
        "Use a espátula, de baixo para cima, e pare assim que não vir farinha.",
        "farinha-de-trigo cacau-em-po sal nozes",
        { mistake: "Mexer demais: vira bolo, não brownie." },
      ),
      passo(
        "Asse 22 a 28 min a 180 °C.",
        "Confira aos 22 minutos. Tire antes de parecer pronto: firma ao esfriar.",
        "",
        { cue: "topo rachado; palito com migalhas úmidas, não massa líquida", timer: 1440, technique: "ponto-bolo" },
      ),
      passo("Esfrie 30 min antes de cortar.", "Puxe pelo papel e corte com faca quente.", "", { timer: 1800 }),
    ],
    plating: "Morno, com sorvete de creme.",
    leftovers: "Esfarele sobre iogurte ou sorvete.",
    storage: "Pote fechado por até 4 dias; congela por 3 meses.",
    pairings: [{ kind: "drink", text: "Café ou leite" }],
  }),
  receita({
    slug: "bolo-de-banana",
    title: "Bolo de banana com aveia e canela",
    subtitle: "Para salvar as bananas passadas",
    tier: "simple_special",
    origin: "Cozinha de casa brasileira",
    whyGood: "Banana quase preta tem mais açúcar e aroma: dá para usar menos açúcar.",
    meals: ["breakfast", "snack"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 15,
    totalMin: 65,
    servings: 10,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["oven"],
    utensils: ["Forma de bolo inglês", "Tigela", "Garfo"],
    imageAlt: "Bolo de banana em fatias, com banana dourada no topo e miolo úmido.",
    groups: {
      Massa: `
        banana; 4 un; E base; bem maduras; amassadas
        ovo; 2 un; E binder
        oleo; 100 ml; E fat
        acucar-mascavo; 100 g; I sweetener
        farinha-de-trigo; 150 g; E base
        aveia-em-flocos; 80 g; I base
        fermento-quimico; 1 cs; E leavening
        canela; 2 cc; I seasoning
        sal; pitada; I seasoning
        nozes; 50 g; O garnish; picadas`,
    },
    seasonings: [
      ["canela", "Canela", "A dupla clássica da banana."],
      ["sal", "Pitada de sal", "Deixa o doce mais definido."],
      ["+", "Noz-moscada", "Quer um toque a mais? Uma pitada ralada na massa."],
    ],
    variations: [
      "Com gotas de chocolate.",
      "Vegano: linhaça hidratada no lugar dos ovos.",
      "Em forminhas: 20 a 25 minutos.",
      "Com uva-passa hidratada.",
    ],
    steps: [
      passo("Forno a 180 °C. Unte a forma.", "Ligue o forno a 180 °C, unte a forma e polvilhe aveia ou farinha."),
      passo(
        "Misture banana, ovos, óleo e açúcar.",
        "Na mesma tigela da banana amassada, junte os ovos, o óleo e o açúcar e misture com o garfo.",
        "banana ovo oleo acucar-mascavo",
      ),
      passo(
        "Junte os secos e misture só até incorporar.",
        "Some farinha, aveia, canela, sal, fermento e nozes. Pare quando não vir farinha.",
        "farinha-de-trigo aveia-em-flocos canela sal fermento-quimico nozes",
        { mistake: "Bater a massa: fica pesada." },
      ),
      passo(
        "Asse 40 a 50 min.",
        "Se dourar cedo demais, cubra com papel-alumínio. Espere 15 minutos para desenformar.",
        "",
        { cue: "palito sai limpo, topo dourado e firme", timer: 2700, technique: "ponto-bolo" },
      ),
    ],
    plating: "Fatias grossas, mornas, com manteiga.",
    leftovers: "Toste a fatia na frigideira.",
    storage: "3 dias fora da geladeira, coberto; congela por 2 meses.",
    pairings: [{ kind: "drink", text: "Café coado" }],
  }),
];
