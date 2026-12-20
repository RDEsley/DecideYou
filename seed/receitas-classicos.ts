import { passo, receita } from "./escrita";

/** Pedidos de sempre, feitos em casa. */
export const CLASSICOS = [
  receita({
    slug: "frango-a-parmegiana",
    title: "Frango à parmegiana",
    subtitle: "Casquinha crocante até o último pedaço",
    tier: "classic",
    origin: "Ítalo-brasileiro",
    whyGood: "Molho só no centro e queijo por cima: as bordas continuam crocantes.",
    meals: ["lunch", "dinner"],
    cuisine: "ítalo-brasileira",
    difficulty: 2,
    activeMin: 40,
    totalMin: 60,
    servings: 4,
    cost: 2,
    moods: ["comfort", "impress"],
    equipment: ["stove", "oven"],
    utensils: ["Frigideira funda", "Assadeira com grade", "Três pratos fundos"],
    imageAlt: "Filé de frango empanado com molho de tomate, muçarela derretida dourada e manjericão.",
    groups: {
      Frango: `
        peito-de-frango; 600 g; E protein; em 4 filés de 1,5 cm
        farinha-de-trigo; 80 g; E binder
        ovo; 2 un; E binder; batidos
        farinha-de-rosca; 150 g; E base
        parmesao; 40 g; I seasoning; ralado, na farinha de rosca
        sal; 1 cc; I seasoning
        oleo; 200 ml=60; E fat; para fritar raso`,
      Cobertura: `
        tomate-pelado; 400 g; E base; amassado
        alho; 2 dente; I aromatic; picado
        azeite; 1 cs; I fat
        mucarela; 200 g; E protein; em fatias
        manjericao; 5 g; O garnish`,
    },
    seasonings: [
      ["parmesao", "Parmesão na crosta", "Doura mais e tempera por fora."],
      ["manjericao", "Manjericão", "Fresco, depois do forno."],
      ["+", "Orégano", "Quer um toque a mais? Sobre a muçarela, antes do forno."],
    ],
    variations: [
      "De carne: bife de patinho fino.",
      "De berinjela.",
      "Na airfryer: 12 min a 200 °C antes da cobertura.",
    ],
    steps: [
      passo(
        "Molho: alho no azeite por 1 min, tomate por 15 min.",
        "Deixe grosso: molho ralo amolece a casquinha. Ponha uma pitada de sal.",
        "azeite alho tomate-pelado",
        { cue: "a colher deixa rastro no fundo", timer: 960 },
      ),
      passo(
        "Tempere e empane: trigo, ovo, rosca com parmesão.",
        "Uma mão para o seco, outra para o molhado. Aperte a farinha de rosca.",
        "peito-de-frango sal farinha-de-trigo ovo farinha-de-rosca parmesao",
        { technique: "empanar" },
      ),
      passo(
        "Frite em óleo quente, 3 min de cada lado.",
        "Um dedo de óleo. Teste com uma migalha: tem que borbulhar na hora. Escorra na grade.",
        "oleo",
        {
          cue: "dourado e firme",
          timer: 360,
          technique: "fritura",
          warning: "Óleo quente: solte o filé para longe de você.",
        },
      ),
      passo(
        "Molho no centro, muçarela por cima. Forno a 220 °C por 8 min.",
        "Deixe um dedo de borda sem molho.",
        "mucarela",
        { cue: "queijo derretido, com pontos dourados", timer: 480 },
      ),
      passo("Manjericão e sirva na hora.", "Esperar amolece a crosta.", "manjericao"),
    ],
    plating: "Filé inteiro, com arroz ao lado, nunca por baixo.",
    leftovers: "Vira sanduíche no pão francês.",
    storage: "Geladeira por até 2 dias. Reaqueça no forno ou na airfryer.",
    safety: "Frango pronto: 74 °C no centro, sem partes rosadas.",
    pairings: [
      { kind: "side", recipe: "arroz-branco-soltinho" },
      { kind: "side", recipe: "espaguete-ao-sugo" },
    ],
  }),
  receita({
    slug: "hamburguer-caseiro",
    title: "Hambúrguer caseiro",
    subtitle: "Só carne, sal e fogo alto",
    tier: "classic",
    origin: "Estados Unidos",
    whyGood: "Sal só na hora de ir para a frigideira: a carne fica macia, sem virar linguiça.",
    meals: ["dinner", "lunch", "snack"],
    cuisine: "americana",
    difficulty: 1,
    activeMin: 20,
    totalMin: 25,
    servings: 4,
    cost: 2,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira pesada", "Espátula firme"],
    imageAlt: "Hambúrguer no pão tostado com queijo derretido, alface, tomate e cebola roxa.",
    groups: {
      Carne: `
        carne-moida; 600 g; E protein; gelada, com um pouco de gordura
        sal; 1 cc; E seasoning
        pimenta-do-reino; 0.5 cc; I seasoning
        oleo; 1 cs; I fat
        mucarela; 120 g; I protein; em fatias`,
      Montagem: `
        pao-de-hamburguer; 4 un; E base
        manteiga; 20 g; I fat
        alface; 4 un; I garnish
        tomate; 100 g; I garnish; em rodelas
        cebola-roxa; 50 g; O garnish; em anéis finos
        maionese; 4 cs; I fat
        mostarda; 1 cs; O seasoning`,
    },
    seasonings: [
      ["sal", "Sal na hora", "Antes disso ele puxa água e deixa a carne elástica."],
      ["pimenta-do-reino", "Pimenta-do-reino", "Moída grossa, dos dois lados."],
      ["+", "Páprica defumada", "Quer um toque a mais? Na maionese."],
    ],
    variations: ["Com cebola caramelizada.", "Com bacon.", "Com ovo frito."],
    steps: [
      passo(
        "Divida em 4 e molde sem apertar, maior que o pão. Faça uma covinha no centro.",
        "A carne encolhe, e a covinha evita que ela estufe. Mantenha na geladeira até usar.",
        "carne-moida",
        { mistake: "Amassar demais deixa o hambúrguer duro." },
      ),
      passo("Toste os pães na manteiga por 1 min.", "Com a parte cortada para baixo.", "pao-de-hamburguer manteiga", {
        cue: "dourados na face interna",
        timer: 60,
      }),
      passo(
        "Frigideira bem quente com óleo. Sal e pimenta. 4 min do primeiro lado.",
        "Não aperte com a espátula: o suco vai embora.",
        "sal pimenta-do-reino oleo",
        { cue: "crosta marrom, solta sozinho", timer: 240, technique: "selar-carne" },
      ),
      passo(
        "Vire, queijo por cima e mais 3 a 4 min, tampado no fim.",
        "Corte um para conferir: sem partes rosadas no centro.",
        "mucarela",
        { cue: "queijo derretido e suco transparente", timer: 240 },
      ),
      passo(
        "Monte: maionese e mostarda, alface, carne, tomate e cebola.",
        "A alface embaixo protege o pão do suco.",
        "maionese mostarda alface tomate cebola-roxa",
      ),
    ],
    plating: "Aberto ou espetado, com a lateral aparecendo.",
    leftovers: "A carne pronta esfarelada vai bem no macarrão.",
    storage: "Cru: 1 dia na geladeira ou 2 meses no congelador, separado por papel.",
    safety: "Carne moída pede cozimento completo: 71 °C no centro.",
    pairings: [{ kind: "side", recipe: "batata-doce-airfryer" }],
  }),
  receita({
    slug: "pizza-de-frigideira",
    title: "Pizza de frigideira",
    subtitle: "Sem fermento biológico e sem forno",
    tier: "simple_special",
    whyGood: "Massa fina com fermento químico: 10 minutos de descanso e fundo crocante.",
    meals: ["dinner", "snack", "supper"],
    cuisine: "ítalo-brasileira",
    difficulty: 1,
    activeMin: 25,
    totalMin: 35,
    servings: 2,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente com tampa", "Rolo ou garrafa", "Tigela"],
    imageAlt: "Pizza fina de frigideira com muçarela derretida, rodelas de tomate, manjericão e borda dourada.",
    groups: {
      Massa: `
        farinha-de-trigo; 200 g; E base
        fermento-quimico; 1 cc; E leavening
        sal; 0.5 cc; I seasoning
        iogurte-natural; 130 g; E liquid
        azeite; 1 cs; I fat`,
      Cobertura: `
        tomate-pelado; 120 g; E base; bem amassado
        mucarela; 150 g; E protein; ralada
        tomate; 80 g; I garnish; em rodelas finas
        oregano; 1 cc; I seasoning
        manjericao; 5 g; O garnish`,
    },
    seasonings: [
      ["oregano", "Orégano", "Esfregue na mão antes: solta o cheiro."],
      ["manjericao", "Manjericão", "Depois de pronta, para não escurecer."],
    ],
    variations: ["Calabresa com cebola.", "Atum com azeitona.", "Quatro queijos."],
    steps: [
      passo(
        "Misture a massa até ficar lisa. Descanse 10 min, coberta.",
        "Amasse por 2 minutos na bancada. Se grudar, polvilhe farinha.",
        "farinha-de-trigo fermento-quimico sal iogurte-natural azeite",
      ),
      passo(
        "Divida em 2 e abra discos finos, do tamanho da frigideira.",
        "Cerca de 3 mm. Se a massa encolher, espere 2 minutos e continue.",
      ),
      passo("Frigideira seca, fogo médio: 2 min até dourar embaixo.", "Sem óleo. Levante a borda para espiar.", "", {
        cue: "bolhas em cima e manchas douradas embaixo",
        timer: 120,
        technique: "panqueca-bolhas",
      }),
      passo(
        "Vire, cubra com tomate, queijo, rodelas e orégano. Tampe, fogo baixo, 5 min.",
        "Pouco molho, para não encharcar. A tampa derrete o queijo.",
        "tomate-pelado mucarela tomate oregano",
        {
          cue: "queijo derretido e fundo crocante",
          timer: 300,
          mistake: "Fogo alto queima o fundo antes de o queijo derreter.",
        },
      ),
      passo("Manjericão, azeite e corte.", "Repita com o outro disco.", "manjericao"),
    ],
    plating: "Em tábua de madeira, cortada em 6.",
    leftovers: "Reaqueça na frigideira seca, tampada.",
    storage: "Geladeira por até 2 dias. Discos pré-assados congelam por 1 mês.",
    pairings: [{ kind: "dessert", recipe: "brigadeiro-de-colher" }],
  }),
];
