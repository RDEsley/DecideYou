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
      passo("Misture o leite morno, o açúcar e o fermento. Espere 10 min.", "leite acucar fermento-biologico", {
        cue: "espuma fina na superfície",
        timer: 600,
        technique: "massa-crescer",
      }),
      passo("Junte ovo, óleo e sal. Ponha a farinha aos poucos e sove por 10 min.", "ovo oleo sal farinha-de-trigo", {
        cue: "massa lisa, macia e que não gruda",
        timer: 600,
        technique: "sovar-massa",
      }),
      passo("Cubra e deixe crescer por cerca de 1 h.", "", {
        cue: "dobrou de tamanho",
        timer: 3600,
        technique: "massa-crescer",
      }),
      passo(
        "Recheio: cebola e alho no óleo, tomate, frango, sal e pimenta por 5 min. Desligue, junte milho e salsinha e deixe esfriar.",
        "oleo cebola alho tomate frango-cozido sal pimenta-do-reino milho-verde salsinha",
        { cue: "sequinho, sem caldo no fundo da frigideira", timer: 300 },
      ),
      passo(
        "Abra a massa num retângulo de 40 × 30 cm. Espalhe o requeijão e o frango, deixando 2 cm de borda, e enrole como rocambole.",
        "requeijao",
        { mistake: "Rechear demais faz o pão abrir no forno." },
      ),
      passo("Na assadeira untada, deixe crescer mais 30 min. Pincele a gema.", "gema", {
        cue: "inchado, cerca de metade maior",
        timer: 1800,
        technique: "massa-crescer",
      }),
      passo("Asse a 180 °C por 35 a 40 min.", "", {
        cue: "dourado por igual e firme ao apertar a lateral",
        timer: 2100,
      }),
      passo("Espere 15 min antes de cortar."),
    ],
    beginner: [
      passo(
        "Amorne o leite por uns 30 segundos no micro-ondas. Pingue no pulso: tem que estar na temperatura do corpo. Quente demais mata o fermento.",
        "leite",
      ),
      passo(
        "Na tigela grande, misture o leite, o açúcar e o fermento. Espere 10 minutos. Se não fizer espuma, o fermento está velho: troque antes de continuar.",
        "leite acucar fermento-biologico",
        { cue: "espuma fina na superfície", timer: 600, technique: "massa-crescer" },
      ),
      passo(
        "Junte o ovo, o óleo e o sal e misture. Ponha a farinha aos poucos, mexendo com a colher, até ficar difícil de mexer.",
        "ovo oleo sal farinha-de-trigo",
      ),
      passo(
        "Passe para a bancada com farinha. Empurre a massa com a base da mão, dobre e gire. Repita por 10 minutos. Pare de pôr farinha quando ela soltar das mãos, mesmo que sobre.",
        "farinha-de-trigo",
        { cue: "massa lisa, macia e que não gruda", timer: 600, technique: "sovar-massa" },
      ),
      passo(
        "Forme uma bola, ponha na tigela com um fio de óleo e cubra com um pano úmido. Deixe crescer por cerca de 1 hora dentro do forno desligado.",
        "",
        { cue: "dobrou de tamanho", timer: 3600, technique: "massa-crescer" },
      ),
      passo(
        "Enquanto cresce, prepare o recheio: pique a cebola, o alho e a salsinha bem miúdos. Tire as sementes do tomate e corte em cubinhos. Desfie o frango com dois garfos e escorra o milho.",
        "cebola alho salsinha tomate frango-cozido milho-verde",
      ),
      passo("Refogue a cebola e o alho no óleo por 3 minutos em fogo médio.", "oleo#2 cebola alho", {
        cue: "cebola transparente",
        timer: 180,
      }),
      passo(
        "Junte o tomate, o frango, o sal e a pimenta e cozinhe por 5 minutos, até secar. Desligue, misture o milho e a salsinha e espalhe num prato para esfriar.",
        "tomate frango-cozido sal#2 pimenta-do-reino milho-verde salsinha",
        {
          cue: "sequinho, sem caldo no fundo da frigideira",
          timer: 300,
          mistake: "Rechear com ele quente: a massa derrete e abre.",
        },
      ),
      passo(
        "Aperte a massa para tirar o ar. Na bancada com farinha, abra com o rolo um retângulo de 40 × 30 cm.",
        "requeijao",
      ),
      passo(
        "Espalhe o requeijão e o frango frio, deixando 2 cm livres em volta. Enrole pelo lado maior, como rocambole. Aperte a emenda e as pontas.",
        "requeijao frango-cozido",
        { mistake: "Rechear demais faz o pão abrir no forno." },
      ),
      passo("Ponha na assadeira untada, com a emenda para baixo. Cubra e deixe crescer por 30 minutos.", "", {
        cue: "inchado, cerca de metade maior",
        timer: 1800,
        technique: "massa-crescer",
      }),
      passo("Quando faltarem 15 minutos, ligue o forno a 180 °C, com a grade no meio."),
      passo(
        "Bata a gema com uma colher de chá de água e pincele o pão. Com faca afiada, faça 3 cortes rasos em cima, para o vapor sair.",
        "gema",
      ),
      passo("Asse de 35 a 40 minutos. Se dourar rápido demais, cubra com papel-alumínio nos últimos minutos.", "", {
        cue: "dourado por igual e firme ao apertar a lateral",
        timer: 2100,
      }),
      passo("Espere 15 minutos antes de cortar, com faca de serra. Quente demais, o recheio escorre.", "", {
        timer: 900,
      }),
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
        "agua leite acucar fermento-biologico oleo sal farinha-de-trigo",
        { cue: "lisa, macia e sem grudar", timer: 480, technique: "sovar-massa" },
      ),
      passo("Cubra e deixe crescer por cerca de 40 min.", "", {
        cue: "dobrou de tamanho",
        timer: 2400,
        technique: "massa-crescer",
      }),
      passo(
        "Recheio: misture frango, cebola, tomate, limão, salsinha, azeite, sal e pimenta. Escorra na peneira, apertando.",
        "frango-cozido cebola tomate limao salsinha azeite sal pimenta-do-reino",
        { technique: "escorrer-bem" },
      ),
      passo("Divida em bolinhas de 40 g e deixe descansar 10 min, cobertas.", "", {
        cue: "bolinhas macias que não encolhem ao apertar",
        timer: 600,
      }),
      passo("Abra discos de 10 cm, recheie o centro e belisque a borda, formando uma aba.", "requeijao", {
        mistake: "Massa grossa no centro fica crua por baixo do recheio.",
      }),
      passo("Asse a 200 °C por 15 a 18 min.", "", { cue: "borda dourada e fundo firme", timer: 1020 }),
    ],
    beginner: [
      passo(
        "Amorne a água e o leite. Pingue no pulso: tem que estar na temperatura do corpo. Quente demais mata o fermento.",
        "agua leite",
      ),
      passo(
        "Na tigela grande, misture a água, o leite, o açúcar e o fermento. Espere 5 minutos até fazer espuma.",
        "agua leite acucar fermento-biologico",
        { cue: "espuma fina na superfície", timer: 300 },
      ),
      passo(
        "Junte o óleo, o sal e a farinha aos poucos, mexendo com a colher até ficar difícil.",
        "oleo sal farinha-de-trigo",
      ),
      passo(
        "Passe para a bancada e sove por 8 minutos: empurre com a base da mão, dobre e gire. Pare de pôr farinha quando a massa soltar das mãos.",
        "",
        { cue: "lisa, macia e sem grudar", timer: 480, technique: "sovar-massa" },
      ),
      passo(
        "Forme uma bola, volte à tigela e cubra com um pano úmido. Deixe crescer por cerca de 40 minutos, longe do vento.",
        "",
        { cue: "dobrou de tamanho", timer: 2400, technique: "massa-crescer" },
      ),
      passo(
        "Enquanto cresce, desfie o frango bem fino. Pique a cebola miudinha, tire as sementes do tomate e corte em cubinhos. Pique a salsinha e esprema o limão.",
        "frango-cozido cebola tomate salsinha",
      ),
      passo(
        "Misture o frango, a cebola, o tomate, o suco do limão, a salsinha, o azeite, {1 colher de chá} de sal e a pimenta. Ponha na peneira e aperte com a colher até parar de pingar.",
        "frango-cozido cebola tomate limao salsinha azeite sal#2 pimenta-do-reino",
        { technique: "escorrer-bem" },
      ),
      passo(
        "Aperte a massa para tirar o ar. Divida em umas {20 bolinhas} de 40 g, do tamanho de uma noz grande. Cubra e espere 10 minutos.",
        "",
        { cue: "bolinhas macias que não encolhem ao apertar", timer: 600 },
      ),
      passo("Ligue o forno a 200 °C, com a grade no meio. Unte as assadeiras com óleo."),
      passo(
        "Abra cada bolinha com os dedos até formar um disco de 10 cm, mais fino no centro. Já ponha na assadeira.",
        "",
        { mistake: "Deixar a massa grossa no centro: fica crua por baixo do recheio." },
      ),
      passo(
        "Ponha uma colher de sopa cheia de recheio no meio e espalhe, deixando 1 cm livre. Belisque a borda em volta, para formar uma aba, e ponha um pouco de requeijão por cima.",
        "frango-cozido requeijao",
      ),
      passo("Asse de 15 a 18 minutos. Na metade do tempo, troque as assadeiras de altura.", "", {
        cue: "borda dourada e fundo firme",
        timer: 1020,
      }),
      passo(
        "Levante uma esfirra para conferir o fundo: ele deve estar dourado. Espere 5 minutos e sirva com limão.",
        "",
        { cue: "fundo dourado e firme", timer: 300 },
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
