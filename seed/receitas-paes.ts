import { passo, receita } from "./escrita";

/** Pães recheados de padaria e de festa de família, com massa de fermento biológico. */
export const PAES = [
  receita({
    slug: "pao-da-vovo-frango",
    title: "Pão da vovó de frango",
    subtitle: "Enrolado com frango cremoso, como nas festas de família",
    tier: "classic",
    origin: "Brasileiro, de receita de família",
    whyGood: "Recheio sequinho e requeijão por cima dele: o pão assa por igual e não fica massudo no meio.",
    meals: ["snack", "dinner"],
    cuisine: "brasileira",
    difficulty: 2,
    activeMin: 50,
    totalMin: 160,
    servings: 10,
    cost: 2,
    moods: ["comfort", "meal_prep", "impress"],
    equipment: ["stove", "oven"],
    utensils: ["Tigela grande", "Rolo de massa", "Assadeira grande", "Pincel", "Frigideira"],
    imageAlt: "Pão enrolado e dourado, com fatias cortadas mostrando a espiral de frango desfiado, requeijão e milho.",
    groups: {
      Massa: `
        leite; 240 ml; E liquid; morno
        fermento-biologico; 10 g; E leavening
        acucar; 2 cs; I sweetener
        ovo; 1 un; I binder
        oleo; 80 ml; E fat
        sal; 1 cc; E seasoning
        farinha-de-trigo; 500 g; E base; aos poucos`,
      Recheio: `
        oleo; 1 cs; I fat
        cebola; 1 un; I aromatic; picada
        alho; 2 dente; I aromatic; picado
        tomate; 1 un; I base; sem sementes, picado
        frango-cozido; 400 g; E protein
        sal; 0.5 cc; I seasoning
        pimenta-do-reino; pitada; O seasoning
        milho-verde; 100 g; O garnish; escorrido
        salsinha; 2 cs; I garnish; picada
        requeijao; 150 g; E fat`,
      Acabamento: `
        gema; 1 un; I garnish; para pincelar`,
    },
    seasonings: [
      ["salsinha", "Salsinha", "No fim, com o fogo desligado, para ficar verde e perfumada."],
      ["pimenta-do-reino", "Pimenta-do-reino", "Pouca: só para acordar o frango."],
      ["+", "Catupiry", "Quer um toque a mais? No lugar do requeijão, do jeito das padarias."],
    ],
    variations: [
      "Frango do zero: cozinhe 500 g de peito com sal e louro por 20 min e desfie.",
      "Em trança: corte as laterais em tiras e cruze sobre o recheio.",
      "Com azeitona picada no recheio.",
    ],
    steps: [
      passo(
        "Misture o leite morno, o açúcar e o fermento. Espere 10 min.",
        "Morno é na temperatura do corpo: pingue no pulso e não pode queimar. Quente demais mata o fermento.",
        "leite acucar fermento-biologico",
        { cue: "espuma fina na superfície", timer: 600, technique: "massa-crescer" },
      ),
      passo(
        "Junte ovo, óleo e sal. Ponha a farinha aos poucos e sove por 10 min.",
        "Pare de pôr farinha quando a massa soltar das mãos, mesmo que sobre um pouco.",
        "ovo oleo sal farinha-de-trigo",
        { cue: "massa lisa, macia e que não gruda", timer: 600, technique: "sovar-massa" },
      ),
      passo(
        "Cubra e deixe crescer por cerca de 1 h.",
        "Num lugar sem vento, como o forno desligado. O relógio é só uma ideia: vale o tamanho.",
        "",
        { cue: "dobrou de tamanho", timer: 3600, technique: "massa-crescer" },
      ),
      passo(
        "Recheio: cebola e alho no óleo, tomate, frango, sal e pimenta por 5 min. Desligue, junte milho e salsinha e deixe esfriar.",
        "O recheio tem que ficar seco: caldo no fundo encharca a massa por dentro.",
        "oleo cebola alho tomate frango-cozido sal pimenta-do-reino milho-verde salsinha",
        { cue: "sequinho, sem caldo no fundo da frigideira", timer: 300 },
      ),
      passo(
        "Abra a massa num retângulo de 40 × 30 cm. Espalhe o requeijão e o frango, deixando 2 cm de borda, e enrole como rocambole.",
        "Recheio frio, sempre: quente, ele derrete a massa. Aperte bem a emenda e as pontas e deixe a emenda para baixo.",
        "requeijao",
        { mistake: "Rechear demais faz o pão abrir no forno." },
      ),
      passo(
        "Na assadeira untada, deixe crescer mais 30 min. Pincele a gema.",
        "Faça 3 cortes rasos em cima com faca afiada, para o vapor sair.",
        "gema",
        { cue: "inchado, cerca de metade maior", timer: 1800, technique: "massa-crescer" },
      ),
      passo(
        "Asse a 180 °C por 35 a 40 min.",
        "Forno preaquecido. Se dourar rápido demais, cubra com papel-alumínio nos últimos minutos.",
        "",
        { cue: "dourado por igual e firme ao apertar a lateral", timer: 2100 },
      ),
      passo("Espere 15 min antes de cortar.", "Quente demais, o recheio escorre e a fatia desmancha."),
    ],
    plating: "Em fatias grossas, de pé na tábua, com a espiral virada para quem chega.",
    leftovers: "No dia seguinte, aqueça a fatia na frigideira tampada: o requeijão volta a ficar cremoso.",
    storage: "Geladeira por até 3 dias, embrulhado. Congela em fatias por 2 meses.",
    safety: "O recheio tem frango e requeijão: não deixe fora da geladeira por mais de 2 h.",
    pairings: [
      { kind: "drink", text: "Café com leite ou suco de laranja" },
      { kind: "side", text: "Salada de folhas com limão" },
    ],
  }),
  receita({
    slug: "esfirra-de-frango",
    title: "Esfirra aberta de frango",
    subtitle: "Massa fofinha e recheio com limão e salsinha",
    tier: "classic",
    origin: "Árabe, do jeito das esfiharias brasileiras",
    whyGood: "Recheio temperado com limão e bem espremido: fica suculento sem molhar a massa.",
    meals: ["snack", "dinner"],
    cuisine: "árabe",
    difficulty: 2,
    activeMin: 50,
    totalMin: 120,
    servings: 6,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["oven"],
    utensils: ["Tigela grande", "Peneira", "2 assadeiras", "Balança ou colher de sopa"],
    imageAlt: "Esfirras abertas e douradas com recheio de frango desfiado, tomate e salsinha.",
    groups: {
      Massa: `
        agua; 120 ml; E liquid; morna
        leite; 120 ml; E liquid; morno
        fermento-biologico; 10 g; E leavening
        acucar; 1 cs; I sweetener
        oleo; 80 ml; E fat
        sal; 1 cc; E seasoning
        farinha-de-trigo; 500 g; E base; aos poucos`,
      Recheio: `
        frango-cozido; 400 g; E protein; em fios bem finos
        cebola; 1 un; I aromatic; picada bem fina
        tomate; 2 un; I base; sem sementes, em cubinhos
        limao; 1 un; I acid; o suco
        salsinha; 3 cs; I garnish; picada
        azeite; 2 cs; I fat
        sal; 1 cc; I seasoning
        pimenta-do-reino; pitada; O seasoning
        requeijao; 100 g; O fat`,
    },
    seasonings: [
      ["limao", "Limão", "Dá o gosto de esfiharia e corta a gordura."],
      ["salsinha", "Salsinha", "Bastante, crua no recheio."],
      ["+", "Pimenta síria", "Quer um toque a mais? 1 colher de chá no recheio."],
    ],
    variations: [
      "Fechada: dobre o disco em triângulo sobre o recheio e aperte as bordas.",
      "De carne: carne moída crua, temperada do mesmo jeito.",
      "Sem requeijão, mais leve.",
    ],
    steps: [
      passo(
        "Misture água e leite mornos, açúcar, fermento, óleo e sal. Junte a farinha aos poucos e sove por 8 min.",
        "Morno é na temperatura do corpo. Pare de pôr farinha quando a massa soltar das mãos.",
        "agua leite acucar fermento-biologico oleo sal farinha-de-trigo",
        { cue: "lisa, macia e sem grudar", timer: 480, technique: "sovar-massa" },
      ),
      passo("Cubra e deixe crescer por cerca de 40 min.", "Lugar sem vento. Vale o tamanho, não o relógio.", "", {
        cue: "dobrou de tamanho",
        timer: 2400,
        technique: "massa-crescer",
      }),
      passo(
        "Recheio: misture frango, cebola, tomate, limão, salsinha, azeite, sal e pimenta. Escorra na peneira, apertando.",
        "Tomate sem sementes e o líquido espremido: é o que evita esfirra molenga.",
        "frango-cozido cebola tomate limao salsinha azeite sal pimenta-do-reino",
        { technique: "escorrer-bem" },
      ),
      passo(
        "Divida em bolinhas de 40 g e deixe descansar 10 min, cobertas.",
        "Dá umas 20. Descansada, a massa abre sem encolher.",
        "",
        { cue: "bolinhas macias que não encolhem ao apertar", timer: 600 },
      ),
      passo(
        "Abra discos de 10 cm, recheie o centro e belisque a borda, formando uma aba.",
        "Uma colher de sopa cheia de recheio por esfirra. Ponha uma pontinha de requeijão por cima, se quiser.",
        "requeijao",
        { mistake: "Massa grossa no centro fica crua por baixo do recheio." },
      ),
      passo(
        "Asse a 200 °C por 15 a 18 min.",
        "Forno preaquecido, assadeira untada. Troque as assadeiras de altura na metade do tempo.",
        "",
        { cue: "borda dourada e fundo firme", timer: 1020 },
      ),
    ],
    plating: "Na tábua, com rodelas de limão e um potinho de pimenta síria ao lado.",
    leftovers: "Aqueça na airfryer por 3 min a 180 °C: a borda volta a ficar crocante.",
    storage: "Geladeira por até 3 dias. Congela assada por 2 meses.",
    safety: "Recheio com frango: não deixe as esfirras fora da geladeira por mais de 2 h.",
    pairings: [
      { kind: "side", text: "Salada de pepino com hortelã" },
      { kind: "drink", text: "Limonada" },
    ],
  }),
];
