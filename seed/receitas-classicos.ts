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
        peito-de-frango; 600 g; E protein; em {4 filés} de 1,5 cm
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
      passo("Molho: alho no azeite por 1 min, tomate por 15 min.", "azeite alho tomate-pelado", {
        cue: "a colher deixa rastro no fundo",
        timer: 960,
      }),
      passo(
        "Tempere e empane: trigo, ovo, rosca com parmesão.",
        "peito-de-frango sal farinha-de-trigo ovo farinha-de-rosca parmesao",
        { technique: "empanar" },
      ),
      passo("Frite em óleo quente, 3 min de cada lado.", "oleo", {
        cue: "dourado e firme",
        timer: 360,
        technique: "fritura",
        warning: "Óleo quente: solte o filé para longe de você.",
      }),
      passo("Molho no centro, muçarela por cima. Forno a 220 °C por 8 min.", "mucarela", {
        cue: "queijo derretido, com pontos dourados",
        timer: 480,
      }),
      passo("Manjericão e sirva na hora.", "manjericao"),
    ],
    beginner: [
      passo(
        "Seque os filés com papel. Se algum estiver mais grosso, cubra com plástico e bata com o fundo de uma panela até 1,5 cm.",
        "peito-de-frango",
        {
          warning:
            "Depois de cortar frango cru, lave as mãos, a faca e a tábua com água e sabão antes de tocar em outro alimento.",
        },
      ),
      passo(
        "Faça o molho. Descasque e pique o alho e amasse o tomate com a mão. Doure o alho no azeite por 1 minuto em fogo médio. Junte o tomate e uma pitada de sal e cozinhe por 15 minutos, sem tampa, até ficar grosso.",
        "azeite alho tomate-pelado",
        { cue: "a colher abre um caminho no fundo da panela", timer: 960 },
      ),
      passo(
        "Tempere os filés com o sal. Rale o parmesão e bata os ovos. Arrume três pratos: no primeiro, a farinha de trigo; no segundo, os ovos; no terceiro, a farinha de rosca misturada com o parmesão.",
        "peito-de-frango sal farinha-de-trigo ovo farinha-de-rosca parmesao",
      ),
      passo(
        "Passe cada filé na farinha de trigo, no ovo e na farinha de rosca, apertando dos dois lados. Use uma mão para o seco e a outra para o molhado.",
        "peito-de-frango",
        { technique: "empanar" },
      ),
      passo(
        "Ligue o forno a 220 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Ponha um dedo de óleo na frigideira e aqueça em fogo médio-alto. Jogue uma migalha: se borbulhar na hora, está pronto. Frite 3 minutos de cada lado, no máximo 2 filés por vez.",
        "oleo",
        {
          cue: "dourado e firme",
          timer: 360,
          technique: "fritura",
          warning: "Óleo quente: solte o filé para longe de você.",
        },
      ),
      passo("Escorra os filés na grade. Corte o mais grosso para conferir: não pode ter rosa.", "", {
        cue: "carne branca até o centro",
      }),
      passo(
        "Passe para a assadeira. Ponha 2 colheres de molho no centro de cada filé, deixando um dedo de borda livre, e cubra com a muçarela. Asse por 8 minutos.",
        "mucarela",
        { cue: "queijo derretido, com pontos dourados", timer: 480 },
      ),
      passo("Espalhe o manjericão e sirva na hora, com arroz e o resto do molho à parte.", "manjericao"),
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
      passo("Divida em {4 partes} e molde sem apertar, maior que o pão. Faça uma covinha no centro.", "carne-moida", {
        mistake: "Amassar demais deixa o hambúrguer duro.",
      }),
      passo("Toste os pães na manteiga por 1 min.", "pao-de-hamburguer manteiga", {
        cue: "dourados na face interna",
        timer: 60,
      }),
      passo("Frigideira bem quente com óleo. Sal e pimenta. 4 min do primeiro lado.", "sal pimenta-do-reino oleo", {
        cue: "crosta marrom, solta sozinho",
        timer: 240,
        technique: "selar-carne",
      }),
      passo("Vire, queijo por cima e mais 3 a 4 min, tampado no fim.", "mucarela", {
        cue: "queijo derretido e suco transparente",
        timer: 240,
      }),
      passo(
        "Monte: maionese e mostarda, alface, carne, tomate e cebola.",
        "maionese mostarda alface tomate cebola-roxa",
      ),
    ],
    beginner: [
      passo(
        "Lave e seque a alface. Corte o tomate em rodelas e a cebola em anéis finos. Deixe a carne na geladeira até a hora de moldar.",
        "alface tomate cebola-roxa",
      ),
      passo(
        "Divida a carne em {4 partes} iguais. Forme discos de 2 cm de altura e um pouco maiores que o pão, apertando o mínimo. Faça uma covinha no centro com o polegar.",
        "carne-moida",
        { mistake: "Amassar demais deixa o hambúrguer duro." },
      ),
      passo("Volte os discos à geladeira e lave bem as mãos com água e sabão.", "carne-moida"),
      passo(
        "Passe a manteiga na parte cortada dos pães e toste na frigideira, em fogo médio, por 1 minuto. Reserve.",
        "pao-de-hamburguer manteiga",
        { cue: "dourados na face interna", timer: 60 },
      ),
      passo(
        "Aqueça o óleo na mesma frigideira em fogo alto por 2 minutos. Ponha o sal e a pimenta na carne só agora. Deite os discos e não mexa nem aperte por 4 minutos.",
        "carne-moida sal pimenta-do-reino oleo",
        { cue: "crosta marrom, solta sozinho", timer: 240, technique: "selar-carne" },
      ),
      passo(
        "Vire uma vez só. Ponha a muçarela por cima e cozinhe mais 3 a 4 minutos, com a frigideira tampada no fim.",
        "mucarela",
        { cue: "queijo derretido e suco transparente", timer: 240 },
      ),
      passo(
        "Corte um no meio para conferir: carne moída não pode ter rosa no centro. Tire do fogo e espere 1 minuto.",
        "",
        { cue: "sem rosa no centro e suco transparente", timer: 60 },
      ),
      passo(
        "Passe a maionese e a mostarda nos pães. Monte nesta ordem: alface, carne, tomate e cebola. Feche e sirva.",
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
        "farinha-de-trigo fermento-quimico sal iogurte-natural azeite",
      ),
      passo("Divida em {2 partes} e abra discos finos, do tamanho da frigideira."),
      passo("Frigideira seca, fogo médio: 2 min até dourar embaixo.", "", {
        cue: "bolhas em cima e manchas douradas embaixo",
        timer: 120,
        technique: "panqueca-bolhas",
      }),
      passo(
        "Vire, cubra com tomate, queijo, rodelas e orégano. Tampe, fogo baixo, 5 min.",
        "tomate-pelado mucarela tomate oregano",
        {
          cue: "queijo derretido e fundo crocante",
          timer: 300,
          mistake: "Fogo alto queima o fundo antes de o queijo derreter.",
        },
      ),
      passo("Manjericão, azeite e corte.", "manjericao"),
    ],
    beginner: [
      passo(
        "Na tigela, misture a farinha, o fermento e o sal. Junte o iogurte e o azeite e mexa com a colher até formar uma bola.",
        "farinha-de-trigo fermento-quimico sal iogurte-natural azeite",
      ),
      passo(
        "Passe para a bancada com um pouco de farinha e amasse por 2 minutos, até ficar lisa. Cubra com um pano e espere 10 minutos.",
        "",
        { cue: "massa macia, que não gruda na mão", timer: 600 },
      ),
      passo(
        "Enquanto descansa, amasse o tomate pelado com uma pitada de sal, rale a muçarela e corte o tomate em rodelas finas.",
        "tomate-pelado mucarela tomate",
      ),
      passo(
        "Divida a massa em {2 partes}. Abra cada parte com o rolo, do centro para fora, girando, até uns 3 mm. Se ela encolher, espere 2 minutos e continue.",
      ),
      passo(
        "Aqueça a frigideira seca em fogo médio por 2 minutos. Ponha um disco e espere 2 minutos. Levante a borda para espiar.",
        "",
        { cue: "bolhas em cima e manchas douradas embaixo", timer: 120, technique: "panqueca-bolhas" },
      ),
      passo(
        "Vire o disco e baixe o fogo. Espalhe metade do molho, da muçarela, das rodelas e do orégano. Tampe e espere 5 minutos.",
        "tomate-pelado mucarela tomate oregano",
        {
          cue: "queijo derretido e fundo crocante",
          timer: 300,
          mistake: "Fogo alto queima o fundo antes de o queijo derreter.",
        },
      ),
      passo("Passe para uma tábua, ponha metade do manjericão e um fio de azeite e corte.", "manjericao"),
      passo(
        "Repita com o resto da massa: asse um lado na frigideira seca por 2 minutos, vire, cubra, tampe e espere mais 5.",
        "tomate-pelado mucarela tomate oregano",
        { cue: "queijo derretido e fundo crocante", timer: 420 },
      ),
    ],
    plating: "Em tábua de madeira, cortada em 6.",
    leftovers: "Reaqueça na frigideira seca, tampada.",
    storage: "Geladeira por até 2 dias. Discos pré-assados congelam por 1 mês.",
    pairings: [{ kind: "dessert", recipe: "brigadeiro-de-colher" }],
  }),
];
