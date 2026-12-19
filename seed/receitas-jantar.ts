import { passo, receita } from "./escrita";

/** Jantar: do rápido de terça ao prato de visita. */
export const JANTAR = [
  receita({
    slug: "frango-xadrez",
    title: "Frango xadrez",
    subtitle: "Com amendoim e legumes crocantes",
    tier: "classic",
    origin: "Sino-brasileiro",
    whyGood: "Amido no frango e molho misturado antes: no fogo alto, tudo se resolve em 8 minutos.",
    meals: ["dinner", "lunch"],
    cuisine: "chinesa",
    difficulty: 2,
    activeMin: 25,
    totalMin: 35,
    servings: 4,
    cost: 2,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira grande ou wok", "2 tigelas", "Tábua e faca"],
    imageAlt: "Frango xadrez com cubos de pimentão vermelho e verde, cebola e amendoim em molho brilhante.",
    groups: {
      Frango: `
        peito-de-frango; 500 g; E protein; em cubos de 2 cm
        shoyu; 1 cs; I seasoning
        amido-de-milho; 1 cs; I binder
        oleo; 3 cs; I fat`,
      Legumes: `
        cebola; 1 un; I aromatic; em quadrados
        pimentao-vermelho; 1 un; I base; em quadrados
        pimentao-verde; 1 un; I base; em quadrados
        alho; 3 dente; I aromatic; picado
        gengibre; 10 g; I aromatic; ralado
        amendoim-torrado; 60 g; I garnish; sem sal`,
      Molho: `
        shoyu; 4 cs; E seasoning
        agua; 120 ml; I liquid
        acucar; 2 cc; I sweetener
        vinagre-de-vinho; 1 cs; I acid
        amido-de-milho; 2 cc; I binder`,
    },
    seasonings: [
      ["shoyu", "Shoyu", "É o sal da receita. Não salgue antes de provar."],
      ["gengibre", "Gengibre", "Ardido fresco que corta a gordura."],
      ["+", "Óleo de gergelim", "Quer um toque a mais? Uma colher de chá com o fogo desligado."],
    ],
    variations: [
      "Com carne em tiras no lugar do frango.",
      "Vegano: tofu firme dourado e cogumelos.",
      "Com castanha-de-caju no lugar do amendoim.",
      "Picante, com pimenta seca no óleo.",
    ],
    steps: [
      passo(
        "Misture frango, shoyu e amido. Descanse 10 min. Misture o molho em outra tigela.",
        "O amido forma uma capa que segura o suco. No molho, dissolva bem o amido na água fria.",
        "peito-de-frango shoyu amido-de-milho agua acucar vinagre-de-vinho",
        { timer: 600 },
      ),
      passo(
        "Doure o frango em fogo alto, em duas levas, 4 min cada. Reserve.",
        "Metade do óleo, panela bem quente, uma camada só.",
        "oleo",
        { cue: "dourado e sem rosa ao cortar um cubo", timer: 480, technique: "fogo-alto-wok" },
      ),
      passo(
        "Salteie cebola e pimentões por 3 min. Alho e gengibre por 30 s.",
        "Mexa o tempo todo, ainda em fogo alto.",
        "cebola pimentao-vermelho pimentao-verde alho gengibre",
        { cue: "cores vivas e bordas chamuscadas, ainda crocantes", timer: 210 },
      ),
      passo(
        "Volte o frango, mexa o molho e despeje. Ferva 1 min e junte o amendoim.",
        "O amido desce para o fundo: mexa antes de pôr.",
        "amendoim-torrado",
        { cue: "molho transparente e brilhante, que cobre os cubos", timer: 60 },
      ),
    ],
    plating: "Sobre arroz branco, com o amendoim por cima.",
    leftovers: "Vira recheio de wrap ou arroz frito.",
    storage: "Geladeira por até 3 dias.",
    safety: "Frango: 74 °C no centro. Lave a tábua antes de cortar os legumes.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "quiche-alho-poro",
    title: "Quiche de alho-poró",
    subtitle: "Massa amanteigada e creme macio",
    tier: "classic",
    origin: "França",
    whyGood: "Pré-assar a massa e suar o alho-poró até secar: fundo crocante, sem creme aguado.",
    meals: ["dinner", "lunch", "snack"],
    cuisine: "francesa",
    difficulty: 2,
    activeMin: 35,
    totalMin: 110,
    servings: 8,
    cost: 2,
    moods: ["impress", "meal_prep"],
    equipment: ["oven", "stove"],
    utensils: ["Forma de fundo removível de 24 cm", "Frigideira", "Tigela", "Papel-manteiga e feijão cru"],
    imageAlt: "Quiche dourada cortada em fatia, com creme claro e alho-poró verde.",
    groups: {
      Massa: `
        farinha-de-trigo; 200 g; E base
        manteiga; 100 g; E fat; gelada, em cubos
        ovo; 1 un; E binder
        agua; 1 cs; I liquid; gelada
        sal; 0.5 cc; I seasoning`,
      Recheio: `
        alho-poro; 3 un; E base; em rodelas finas
        manteiga; 1 cs; I fat
        ovo; 3 un; E binder
        creme-de-leite; 200 g; E fat
        parmesao; 80 g; I protein; ralado
        noz-moscada; pitada; I seasoning
        sal; 0.5 cc; I seasoning`,
    },
    seasonings: [
      ["noz-moscada", "Noz-moscada", "Pouca: dá profundidade ao creme."],
      ["parmesao", "Parmesão", "Salga o recheio e doura o topo."],
      ["+", "Mostarda na massa", "Quer um toque a mais? Uma camada fina sobre a massa pré-assada."],
    ],
    variations: [
      "Lorraine: bacon e queijo gruyère.",
      "De espinafre com ricota.",
      "De tomate-cereja com manjericão.",
      "Sem massa: só o recheio em forma untada, 30 minutos.",
    ],
    steps: [
      passo(
        "Esfarele manteiga na farinha com sal. Junte ovo e água até dar liga. Geladeira por 30 min.",
        "Use a ponta dos dedos até virar farofa. Junte o ovo e a água e pare quando formar uma bola. Embrulhe e gele.",
        "farinha-de-trigo manteiga sal ovo agua",
        { timer: 1800, technique: "massa-podre", mistake: "Sovar: a massa encolhe no forno." },
      ),
      passo(
        "Abra na forma, fure e asse com peso a 190 °C, 15 min. Tire o peso, mais 5 min.",
        "Forre com papel-manteiga e encha de feijão cru, que segura a massa no lugar.",
        "",
        { cue: "massa opaca e seca, ainda clara", timer: 1200 },
      ),
      passo(
        "Sue o alho-poró na manteiga em fogo baixo, 12 min. Esfrie.",
        "Lave bem entre as camadas, onde fica terra. Mexa e não deixe dourar.",
        "alho-poro",
        { cue: "macio, brilhante e sem água no fundo", timer: 720 },
      ),
      passo(
        "Misture ovos, creme, queijo, noz-moscada, sal e o alho-poró. Asse a 180 °C por 30 min.",
        "Despeje na massa até 1 cm da borda.",
        "creme-de-leite parmesao noz-moscada",
        { cue: "centro que treme de leve, sem líquido, e topo dourado", timer: 1800 },
      ),
      passo("Descanse 15 min antes de cortar.", "O creme termina de firmar.", "", { timer: 900 }),
    ],
    plating: "Fatia morna com salada de folhas.",
    leftovers: "Fria, é ótima de marmita.",
    storage: "Geladeira por até 3 dias. Reaqueça no forno, não no micro-ondas.",
    pairings: [{ kind: "side", text: "Salada de folhas com vinagrete de mostarda" }],
  }),
  receita({
    slug: "caldo-verde",
    title: "Caldo verde",
    subtitle: "Batata, couve bem fina e linguiça",
    tier: "classic",
    origin: "Minho, Portugal",
    whyGood: "A couve cortada como fio entra nos últimos 2 minutos e continua verde.",
    meals: ["dinner", "supper"],
    cuisine: "portuguesa",
    difficulty: 1,
    activeMin: 20,
    totalMin: 45,
    servings: 5,
    cost: 1,
    moods: ["comfort"],
    equipment: ["stove", "blender"],
    utensils: ["Panela grande", "Liquidificador ou mixer", "Frigideira"],
    imageAlt: "Tigela de caldo verde com fios de couve, rodelas de linguiça e um fio de azeite.",
    groups: {
      Caldo: `
        azeite; 2 cs; I fat
        cebola; 1 un; I aromatic; picada
        alho; 3 dente; I aromatic; picado
        batata; 800 g; E base; em cubos
        agua; 1300 ml; E liquid; quente
        sal; 2 cc; I seasoning`,
      Finalização: `
        linguica-calabresa; 200 g; I protein; em rodelas
        couve; 150 g; E base; em fios bem finos
        azeite; 1 cs; O fat`,
    },
    seasonings: [
      ["linguica-calabresa", "Gordura da linguiça", "Um fio dela no caldo dá o defumado."],
      ["azeite", "Azeite cru", "Por cima, na hora: é parte do prato."],
      ["+", "Páprica defumada", "Quer um toque a mais? Uma pitada lembra o chouriço português."],
    ],
    variations: [
      "Vegano: sem linguiça, com páprica defumada e grão-de-bico.",
      "Com mandioca ou mandioquinha no lugar da batata.",
      "Com frango desfiado.",
      "Com ovo pochê.",
    ],
    steps: [
      passo("Refogue cebola e alho no azeite, 5 min.", "Fogo médio, sem dourar.", "azeite cebola alho", {
        cue: "cebola transparente",
        timer: 300,
        technique: "dourar-cebola",
      }),
      passo("Junte batata, água e sal. Cozinhe 18 min.", "Cubos do mesmo tamanho cozinham juntos.", "batata agua sal", {
        cue: "batata desmancha ao apertar",
        timer: 1080,
      }),
      passo(
        "Doure a linguiça à parte, 6 min.",
        "Frigideira seca, fogo médio. Guarde a gordura.",
        "linguica-calabresa",
        { cue: "rodelas com bordas crocantes", timer: 360 },
      ),
      passo(
        "Bata o caldo até ficar liso e volte ao fogo.",
        "Em levas, com a tampa entreaberta e um pano por cima.",
        "",
        {
          cue: "creme leve, que cobre a colher",
          technique: "sopa-lisa",
          warning: "Caldo quente no copo fechado espirra: encha só até a metade.",
        },
      ),
      passo(
        "Com o caldo fervendo, junte a couve por 2 min. Sirva com linguiça e azeite.",
        "Enrole as folhas como charuto e corte o mais fino que conseguir.",
        "couve",
        { cue: "couve verde-viva e macia", timer: 120, mistake: "Cozinhar demais: a couve fica cinza." },
      ),
    ],
    plating: "Tigela funda, rodelas no centro e azeite em volta.",
    leftovers: "Guarde sem a couve e ponha só ao reaquecer.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", text: "Broa de milho" }],
  }),
  receita({
    slug: "salmao-gergelim-airfryer",
    title: "Salmão com crosta de gergelim na airfryer",
    subtitle: "Com brócolis no mesmo cesto",
    tier: "simple_special",
    origin: "Inspiração japonesa",
    whyGood: "Mel e shoyu colam o gergelim e douram em 10 minutos.",
    meals: ["dinner", "lunch"],
    cuisine: "japonesa",
    difficulty: 1,
    activeMin: 10,
    totalMin: 22,
    servings: 2,
    cost: 3,
    moods: ["quick", "light", "impress"],
    equipment: ["airfryer"],
    utensils: ["Airfryer", "Pincel ou colher", "Tigela"],
    imageAlt: "Filé de salmão com crosta de gergelim claro e preto, sobre brócolis tostados.",
    groups: {
      Salmão: `
        salmao; 360 g; E protein; 2 filés com pele
        shoyu; 1 cs; I seasoning
        mel; 2 cc; I sweetener
        gengibre; 5 g; O aromatic; ralado
        gergelim; 3 cs; I garnish`,
      Legumes: `
        brocolis; 250 g; I base; em floretes
        azeite; 1 cs; I fat
        sal; 0.25 cc; I seasoning
        limao; 0.5 un; I acid; em gomos`,
    },
    seasonings: [
      ["shoyu", "Shoyu com mel", "Salgado e doce: doura e segura a crosta."],
      ["limao", "Limão no fim", "Corta a gordura do salmão."],
      ["+", "Óleo de gergelim", "Quer um toque a mais? Gotas sobre o brócolis pronto."],
    ],
    variations: [
      "No forno: 200 °C por 12 a 15 minutos.",
      "Com tilápia: 8 a 10 minutos.",
      "Crosta de castanha-do-pará.",
      "Sem glúten: shoyu próprio sem glúten (tamari).",
    ],
    steps: [
      passo(
        "Misture shoyu, mel e gengibre. Pincele o salmão e pressione o gergelim.",
        "Seque o peixe antes. Cubra só a parte de cima, com a pele para baixo.",
        "salmao shoyu mel gengibre gergelim",
      ),
      passo(
        "Tempere o brócolis e dê 4 min de airfryer a 190 °C.",
        "Azeite e sal, em uma camada.",
        "brocolis azeite sal",
        { cue: "verde-vivo, começando a tostar", timer: 240, technique: "airfryer-sem-lotar" },
      ),
      passo("Junte o salmão e asse 8 a 10 min.", "Abra espaço no cesto, pele para baixo. Confira aos 8 minutos.", "", {
        cue: "opaco nas bordas, lascas que se abrem, crosta dourada",
        timer: 540,
        technique: "ponto-peixe",
        mistake: "Passar do ponto: aparece uma espuma branca e ele resseca.",
      }),
      passo("Sirva com limão.", "Espere 1 minuto antes de cortar.", "limao"),
    ],
    plating: "Salmão sobre o brócolis, crosta para cima.",
    leftovers: "Frio, em lascas, com arroz e pepino.",
    storage: "Geladeira por até 2 dias.",
    safety: "O ponto seguro é 63 °C no centro. Gestantes não devem comer peixe malpassado.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "espaguete-alho-oleo",
    title: "Espaguete alho e óleo",
    subtitle: "Com pimenta e salsinha",
    tier: "classic",
    origin: "Nápoles",
    whyGood: "A água da massa vira molho junto com o azeite: brilhante, sem creme nenhum.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 20,
    servings: 2,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira grande", "Pegador"],
    imageAlt: "Espaguete brilhante com lâminas de alho douradas, pimenta e salsinha.",
    groups: {
      Massa: `
        espaguete; 200 g; E base
        azeite; 4 cs; E fat
        alho; 6 dente; E aromatic; em lâminas finas
        pimenta-calabresa; 0.5 cc=1; I seasoning
        salsinha; 4 cs; I garnish; picada
        sal; 1 cs=3; I seasoning; para 2 litros de água
        parmesao; 20 g; O garnish; ralado`,
    },
    seasonings: [
      ["alho", "Alho dourado-claro", "Comece com o azeite frio: ele perfuma antes de ganhar cor."],
      ["pimenta-calabresa", "Pimenta", "Um calor de fundo."],
      ["+", "Farinha de rosca tostada", "Quer um toque a mais? Duas colheres por cima, no azeite: crocância."],
    ],
    variations: [
      "Com camarão: 1 minuto por lado, no mesmo azeite.",
      "Com brócolis cozido junto com a massa.",
      "Com anchova derretida no azeite.",
      "Com raspas de limão e rúcula.",
    ],
    steps: [
      passo(
        "Cozinhe a massa 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Dois litros de água fervendo com uma colher de sopa rasa de sal.",
        "espaguete sal",
        { cue: "ainda firme no centro", timer: 420, technique: "massa-al-dente" },
      ),
      passo(
        "Com azeite frio, leve o alho ao fogo baixo por 4 min. Junte a pimenta.",
        "Mexa sempre. Quando começar a dourar, já desligue: ele continua escurecendo.",
        "azeite alho pimenta-calabresa",
        {
          cue: "alho cor de palha",
          timer: 240,
          mistake: "Alho marrom amarga tudo. Se queimou, recomece.",
          technique: "pao-tostado-alho",
        },
      ),
      passo(
        "Massa na frigideira com meia xícara da água. Fogo alto, 2 min, mexendo.",
        "Balance e mexa até o líquido engrossar.",
        "",
        { cue: "molho cremoso que gruda no fio", timer: 120 },
      ),
      passo("Desligue, salsinha e parmesão.", "Se secar, mais um gole da água.", "salsinha parmesao"),
    ],
    plating: "Ninho no centro do prato, com as lâminas de alho por cima.",
    leftovers: "Frite na frigideira com um ovo: fritada de macarrão.",
    storage: "Geladeira por até 2 dias.",
    pairings: [{ kind: "side", text: "Salada de tomate" }],
  }),
  receita({
    slug: "sopa-de-abobora",
    title: "Sopa de abóbora assada com gengibre",
    subtitle: "Cremosa, com leite de coco",
    tier: "simple_special",
    whyGood: "Assar a abóbora concentra o doce e dá um tostado que a panela não dá.",
    meals: ["dinner", "supper"],
    difficulty: 1,
    activeMin: 15,
    totalMin: 55,
    servings: 4,
    cost: 1,
    moods: ["comfort", "light", "impress"],
    equipment: ["oven", "blender", "stove"],
    utensils: ["Assadeira", "Liquidificador ou mixer", "Panela"],
    imageAlt: "Tigela de sopa laranja lisa com fio de leite de coco e sementes por cima.",
    groups: {
      Sopa: `
        abobora; 1000 g; E base; em cubos de 3 cm
        cebola; 1 un; I aromatic; em quartos
        alho; 4 dente; I aromatic; com casca
        azeite; 2 cs; I fat
        sal; 1.5 cc; I seasoning
        agua; 600 ml; E liquid; quente
        leite-de-coco; 200 ml; I liquid
        gengibre; 10 g; I aromatic; ralado
        limao; 1 cs=15; I acid; só o suco
        semente-de-abobora; 20 g; O garnish; tostada`,
    },
    seasonings: [
      ["gengibre", "Gengibre", "Ardido que equilibra o doce da abóbora."],
      ["limao", "Limão no fim", "Sem acidez, a sopa cansa na quinta colher."],
      ["+", "Curry", "Quer um toque a mais? Uma colher de chá com a abóbora, antes de assar."],
    ],
    variations: [
      "Com carne-seca desfiada.",
      "Com creme de leite no lugar do leite de coco.",
      "De cenoura, do mesmo jeito.",
      "Sem forno: cozinhe tudo na panela por 20 minutos.",
    ],
    steps: [
      passo(
        "Asse abóbora, cebola e alho com azeite e sal a 200 °C, 35 min.",
        "Espalhe em uma camada. O alho vai com casca, para não queimar.",
        "abobora cebola alho azeite sal",
        { cue: "pontas caramelizadas e centro macio", timer: 2100, technique: "legumes-assados" },
      ),
      passo(
        "Aperte o alho para fora da casca e bata tudo com água quente e gengibre.",
        "Em levas, com a tampa entreaberta.",
        "agua gengibre",
        { technique: "sopa-lisa", warning: "Encha o copo só até a metade." },
      ),
      passo(
        "Aqueça com o leite de coco por 5 min. Limão no fim.",
        "Fogo baixo, sem ferver forte. Prove o sal.",
        "leite-de-coco limao",
        { cue: "vapor e bolhas pequenas nas bordas", timer: 300 },
      ),
      passo("Sirva com as sementes.", "Um fio de leite de coco por cima.", "semente-de-abobora"),
    ],
    plating: "Tigela larga, espiral de leite de coco e sementes no centro.",
    leftovers: "Reduzida, vira molho de massa.",
    storage: "Geladeira por até 4 dias; congela por 3 meses.",
    pairings: [{ kind: "side", recipe: "pao-de-alho" }],
  }),
  receita({
    slug: "arroz-frito",
    title: "Arroz frito com ovo e legumes",
    subtitle: "O arroz de ontem em 15 minutos",
    tier: "simple_special",
    origin: "Inspiração chinesa",
    whyGood: "Arroz gelado e panela muito quente: cada grão solto e levemente tostado.",
    meals: ["dinner", "lunch"],
    cuisine: "chinesa",
    difficulty: 1,
    activeMin: 15,
    totalMin: 15,
    servings: 2,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira grande ou wok", "Espátula"],
    imageAlt: "Tigela de arroz frito com ovo em pedaços, cenoura, ervilha e cebolinha.",
    groups: {
      "Arroz frito": `
        oleo; 2 cs; I fat
        ovo; 2 un; I protein; batidos
        cenoura; 80 g; I base; em cubinhos
        ervilha; 80 g; O base; congelada ou em conserva
        alho; 2 dente; I aromatic; picado
        gengibre; 5 g; O aromatic; ralado
        arroz-cozido; 400 g; E base; gelado
        shoyu; 2 cs; I seasoning
        cebolinha; 4 cs; I garnish; picada`,
    },
    seasonings: [
      ["shoyu", "Shoyu na borda", "Despeje na lateral quente da panela: carameliza antes de tocar o arroz."],
      ["cebolinha", "Cebolinha", "Parte branca no refogado, verde no fim."],
      ["+", "Óleo de gergelim", "Quer um toque a mais? Meia colher de chá com o fogo desligado."],
    ],
    variations: [
      "Com camarão ou sobra de frango.",
      "Com bacon no lugar do óleo.",
      "Com abacaxi e castanha-de-caju.",
      "Vegano: tofu esfarelado no lugar do ovo.",
    ],
    steps: [
      passo("Solte o arroz com as mãos úmidas.", "Desfaça todos os blocos antes de acender o fogo.", "arroz-cozido"),
      passo("Fogo alto: mexa os ovos por 40 s e reserve.", "Metade do óleo. Tire ainda macios.", "oleo ovo", {
        cue: "ovo firme e macio, em pedaços grandes",
        timer: 40,
      }),
      passo(
        "Cenoura por 3 min. Ervilha, alho e gengibre por 1 min.",
        "O resto do óleo, sempre mexendo.",
        "cenoura ervilha alho gengibre",
        { cue: "cenoura macia por fora, firme dentro", timer: 240 },
      ),
      passo(
        "Arroz espalhado, 1 min sem mexer. Shoyu na borda, ovo e cebolinha.",
        "Aperte o arroz no fundo e espere estalar. Misture, junte o resto e desligue.",
        "shoyu cebolinha",
        {
          cue: "estalos e grãos com pontas douradas",
          timer: 180,
          technique: "fogo-alto-wok",
          mistake: "Arroz recém-feito: gruda e empapa.",
        },
      ),
    ],
    plating: "Molde na tigela e vire; ovo frito por cima, se quiser.",
    leftovers: "Melhor comer tudo: arroz só se reaquece uma vez.",
    storage: "Não guarde o que já foi reaquecido.",
    safety: "Use arroz que foi para a geladeira em até 2 horas e tem no máximo 3 dias. Aqueça até sair vapor.",
    pairings: [{ kind: "side", recipe: "frango-xadrez" }],
  }),
  receita({
    slug: "berinjela-parmegiana",
    title: "Berinjela à parmegiana de forno",
    subtitle: "Sem fritura, com crosta",
    tier: "classic",
    origin: "Sul da Itália, à moda brasileira",
    whyGood: "Assar as fatias empanadas antes de montar mantém a crosta debaixo do molho.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 35,
    totalMin: 80,
    servings: 4,
    cost: 2,
    moods: ["comfort", "impress"],
    equipment: ["oven", "stove"],
    utensils: ["2 assadeiras", "Refratário", "3 pratos fundos", "Panela"],
    imageAlt: "Refratário com berinjela gratinada, molho de tomate, muçarela derretida e manjericão.",
    groups: {
      Berinjela: `
        berinjela; 700 g; E base; em fatias de 1 cm
        sal; 1 cc; I seasoning
        ovo; 2 un; I binder
        farinha-de-rosca; 1 xic; I base
        parmesao; 50 g; I protein; ralado
        azeite; 2 cs; I fat`,
      Molho: `
        azeite; 1 cs; I fat
        alho; 3 dente; I aromatic; picado
        tomate-pelado; 400 g; E base; amassado
        manjericao; 6 cs; I garnish; folhas
        mucarela; 200 g; E fat; em fatias`,
    },
    seasonings: [
      ["manjericao", "Manjericão", "Metade no molho, metade fresco no fim."],
      ["parmesao", "Parmesão no empanado", "Tempera a crosta e ajuda a dourar."],
      ["+", "Orégano", "Quer um toque a mais? Sobre a muçarela, antes do forno."],
    ],
    variations: [
      "De frango: filés finos, mesmo processo, até 74 °C no centro.",
      "De abobrinha.",
      "Sem empanar: fatias grelhadas, mais leve.",
      "Na airfryer: fatias a 190 °C por 12 minutos.",
    ],
    steps: [
      passo(
        "Salgue as fatias e espere 20 min. Seque bem.",
        "O sal puxa a água. Seque com papel, apertando.",
        "berinjela sal",
        { timer: 1200 },
      ),
      passo(
        "Passe no ovo e na farinha de rosca com parmesão. Asse a 220 °C por 25 min, virando.",
        "Assadeira untada com azeite. Vire aos 15 minutos.",
        "ovo farinha-de-rosca parmesao azeite",
        { cue: "crosta dourada dos dois lados e centro macio", timer: 1500, technique: "empanar" },
      ),
      passo(
        "Molho: alho no azeite 1 min, tomate por 12 min, manjericão no fim.",
        "Fogo médio, panela aberta. Acerte o sal.",
        "alho tomate-pelado manjericao",
        { cue: "molho grosso, que não escorre da colher", timer: 780 },
      ),
      passo(
        "Monte: molho, berinjela, molho, muçarela. Forno por 12 min.",
        "Pouco molho no fundo e sobre as fatias: as bordas devem continuar crocantes.",
        "mucarela",
        { cue: "queijo borbulhando com manchas douradas", timer: 720, mistake: "Afogar em molho: perde a crosta." },
      ),
    ],
    plating: "Manjericão fresco por cima, na hora.",
    leftovers: "No pão, vira sanduíche quente.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "chili-de-feijao",
    title: "Chili de feijão com carne",
    subtitle: "Encorpado, com cominho e cacau",
    tier: "classic",
    origin: "Tex-Mex",
    whyGood: "Uma colher de cacau escurece e arredonda o molho sem deixar gosto de chocolate.",
    meals: ["dinner", "lunch"],
    cuisine: "tex-mex",
    difficulty: 1,
    activeMin: 20,
    totalMin: 55,
    servings: 6,
    cost: 2,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Colher de pau"],
    imageAlt: "Tigela de chili vermelho-escuro com feijão, carne, coentro e uma colher de iogurte.",
    groups: {
      Chili: `
        oleo; 1 cs; I fat
        cebola; 1 un; I aromatic; picada
        pimentao-vermelho; 1 un; I base; em cubos
        alho; 4 dente; I aromatic; picado
        carne-moida; 500 g; E protein
        cominho; 2 cc; I seasoning
        paprica-defumada; 2 cc; I seasoning
        pimenta-calabresa; 0.5 cc=1; O seasoning
        cacau-em-po; 1 cc; O seasoning
        tomate-pelado; 400 g; E base
        feijao-preto-cozido; 500 g; E base
        agua; 250 ml; I liquid
        sal; 1.5 cc; I seasoning
        limao; 1 cs=15; I acid; só o suco`,
      "Para servir": `
        coentro; 4 cs; O garnish; picado
        iogurte-natural; 100 g; O acid`,
    },
    seasonings: [
      ["cominho", "Cominho", "O sabor central. Tostado na gordura, cresce."],
      ["cacau-em-po", "Cacau", "Só cor e profundidade."],
      ["limao", "Limão", "No fim, levanta o molho."],
      ["+", "Café coado", "Quer um toque a mais? 50 ml no lugar de parte da água."],
    ],
    variations: [
      "Vegano: dobro de feijão, com milho e cogumelos.",
      "Com frango desfiado e feijão-branco.",
      "Sobre batata assada ou arroz.",
      "Nachos: sobre tortilhas, com queijo, 5 minutos de forno.",
    ],
    steps: [
      passo("Refogue cebola e pimentão, 6 min. Alho por 1 min.", "Fogo médio.", "oleo cebola pimentao-vermelho alho", {
        cue: "cebola transparente e pimentão macio",
        timer: 420,
      }),
      passo("Fogo alto, doure a carne, 6 min.", "Espalhe e espere dourar antes de quebrar.", "carne-moida", {
        cue: "marrom e sem água no fundo",
        timer: 360,
        technique: "selar-carne",
      }),
      passo(
        "Junte as especiarias e o cacau, 1 min.",
        "Mexa sem parar: especiaria queima rápido.",
        "cominho paprica-defumada pimenta-calabresa cacau-em-po",
        { cue: "cheiro forte e tostado", timer: 60, technique: "tostar-especiarias" },
      ),
      passo(
        "Tomate, feijão, água e sal. 25 min em fogo baixo.",
        "Semitampado. Amasse alguns feijões na lateral para engrossar.",
        "tomate-pelado feijao-preto-cozido agua sal",
        { cue: "grosso: a colher deixa rastro", timer: 1500 },
      ),
      passo("Limão, coentro e iogurte.", "Desligue antes do limão.", "limao coentro iogurte-natural"),
    ],
    plating: "Tigela, iogurte no centro e coentro.",
    leftovers: "No dia seguinte fica melhor.",
    storage: "Geladeira por até 4 dias; congela por 3 meses.",
    safety: "Carne moída: 71 °C, sem rosa.",
    pairings: [
      { kind: "side", recipe: "guacamole" },
      { kind: "side", recipe: "arroz-branco-soltinho" },
    ],
  }),
  receita({
    slug: "dal-de-lentilha",
    title: "Dal de lentilha com especiarias",
    subtitle: "Com tempero frito por cima",
    tier: "simple_special",
    origin: "Inspiração indiana",
    whyGood: "O alho e o cominho fritos no óleo entram no fim e perfumam tudo de uma vez.",
    meals: ["dinner", "lunch"],
    cuisine: "indiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 45,
    servings: 4,
    cost: 1,
    moods: ["comfort", "light", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela média", "Frigideira pequena"],
    imageAlt: "Tigela de dal amarelo cremoso com óleo aromático, alho dourado e coentro.",
    groups: {
      Dal: `
        lentilha; 250 g; E base; lavada
        agua; 1000 ml; E liquid
        curcuma; 1 cc; I seasoning
        gengibre; 15 g; I aromatic; ralado
        tomate; 2 un; I base; picado
        sal; 1.5 cc; I seasoning
        limao; 1 cs=15; I acid; só o suco`,
      "Tempero frito": `
        oleo; 3 cs; I fat
        cebola; 0.5 un; I aromatic; em fatias finas
        alho; 4 dente; I aromatic; em lâminas
        cominho; 1 cc; I seasoning
        pimenta-calabresa; pitada; O seasoning
        coentro; 4 cs; I garnish; picado`,
    },
    seasonings: [
      ["cominho", "Cominho frito", "Na gordura quente solta um aroma que cozido não tem."],
      ["limao", "Limão", "Acende a lentilha."],
      ["+", "Garam masala", "Quer um toque a mais? Meia colher de chá com o fogo desligado."],
    ],
    variations: [
      "Com leite de coco no lugar de 200 ml da água.",
      "Com espinafre nos 3 minutos finais.",
      "Com lentilha vermelha: 15 minutos e fica mais cremoso.",
      "Sopa: mais 400 ml de água.",
    ],
    steps: [
      passo(
        "Cozinhe lentilha, água, cúrcuma e gengibre por 25 min.",
        "Tire a espuma que subir. Fervura leve, semitampada.",
        "lentilha agua curcuma gengibre",
        { cue: "grãos desmanchando na colher", timer: 1500 },
      ),
      passo(
        "Junte tomate e sal, 10 min. Amasse um pouco.",
        "Amasse um terço na lateral da panela para dar creme.",
        "tomate sal",
        { cue: "creme grosso que ainda escorre", timer: 600 },
      ),
      passo(
        "Frite a cebola no óleo por 5 min, o alho por 1, cominho e pimenta por 20 s.",
        "Fogo médio. Deixe o dal ao lado, pronto para receber.",
        "oleo cebola alho cominho pimenta-calabresa",
        {
          cue: "alho dourado e cominho chiando",
          timer: 380,
          technique: "tostar-especiarias",
          warning: "O óleo espirra ao encontrar o dal: despeje longe do rosto.",
        },
      ),
      passo("Despeje sobre o dal. Limão e coentro.", "Misture na mesa.", "limao coentro"),
    ],
    plating: "O óleo aromático por cima, sem misturar.",
    leftovers: "Engrossa na geladeira: solte com água ou use em wrap.",
    storage: "Geladeira por até 4 dias; congela por 3 meses.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "batata-recheada-airfryer",
    title: "Batata recheada na airfryer",
    subtitle: "Com requeijão, bacon e cebolinha",
    tier: "simple_special",
    whyGood: "Micro-ondas cozinha o centro, airfryer faz a casca: metade do tempo do forno.",
    meals: ["dinner", "supper"],
    difficulty: 1,
    activeMin: 10,
    totalMin: 30,
    servings: 2,
    cost: 1,
    moods: ["comfort", "quick"],
    equipment: ["airfryer", "microwave"],
    utensils: ["Airfryer", "Garfo", "Prato para micro-ondas"],
    imageAlt: "Batata assada aberta com requeijão derretido, bacon crocante e cebolinha.",
    groups: {
      Batata: `
        batata; 600 g; E base; 2 grandes, bem lavadas
        azeite; 1 cs; I fat
        sal; 0.5 cc; I seasoning`,
      Recheio: `
        bacon; 80 g; I protein; em cubos
        requeijao; 4 cs; I fat
        mucarela; 60 g; O fat; ralada
        cebolinha; 2 cs; I garnish; picada`,
    },
    seasonings: [
      ["sal", "Sal na casca", "Esfregado com azeite: casca crocante que dá vontade de comer."],
      ["cebolinha", "Cebolinha", "Alivia a gordura."],
      ["+", "Páprica defumada", "Quer um toque a mais? No azeite da casca."],
    ],
    variations: ["De frango com milho.", "Com chili.", "Vegetariana: brócolis com queijo.", "Com atum e iogurte."],
    steps: [
      passo(
        "Fure as batatas e leve ao micro-ondas por 8 min, virando na metade.",
        "Fure umas 10 vezes cada. Se o garfo ainda encontrar resistência, mais 2 minutos.",
        "batata",
        {
          cue: "garfo entra com pouca resistência",
          timer: 480,
          technique: "batata-fofa",
          warning: "Sem furar, a batata estoura.",
        },
      ),
      passo(
        "Esfregue azeite e sal. Airfryer a 200 °C por 12 min, com o bacon ao lado.",
        "Ponha o bacon num canto do cesto e tire quando dourar, por volta de 7 minutos.",
        "azeite sal bacon",
        { cue: "casca firme e enrugada; bacon crocante", timer: 720 },
      ),
      passo(
        "Abra em cruz, aperte as pontas e recheie. Mais 2 min.",
        "Solte a polpa com o garfo, ponha requeijão, muçarela e bacon e volte só para derreter.",
        "requeijao mucarela",
        { cue: "queijo derretido", timer: 120 },
      ),
      passo("Finalize com cebolinha.", "Sirva na hora.", "cebolinha"),
    ],
    plating: "Aberta em cruz, recheio transbordando.",
    leftovers: "A polpa vira purê ou nhoque.",
    storage: "Geladeira por até 2 dias, sem o recheio.",
    pairings: [{ kind: "side", recipe: "chili-de-feijao" }],
  }),
  receita({
    slug: "almondegas-ao-molho",
    title: "Almôndegas ao molho de tomate",
    subtitle: "Macias, com pão molhado no leite",
    tier: "classic",
    origin: "Ítalo-brasileiro",
    whyGood: "Pão embebido em leite segura a umidade: almôndega macia até no dia seguinte.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 30,
    totalMin: 50,
    servings: 4,
    cost: 2,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela larga com tampa", "Tigela", "Colher de sorvete (opcional)"],
    imageAlt: "Almôndegas em molho de tomate espesso com manjericão e parmesão.",
    groups: {
      Almôndegas: `
        pao-frances; 1 un; I binder; sem casca, picado
        leite; 80 ml; I liquid
        carne-moida; 500 g; E protein
        ovo; 1 un; I binder
        parmesao; 40 g; I protein; ralado
        salsinha; 3 cs; I garnish; picada
        alho; 2 dente; I aromatic; amassado
        sal; 1 cc; I seasoning
        azeite; 2 cs; I fat`,
      Molho: `
        cebola; 1 un; I aromatic; picada
        tomate-pelado; 800 g; E base; amassado
        manjericao; 6 cs; O garnish; folhas
        sal; 0.5 cc; I seasoning`,
    },
    seasonings: [
      ["parmesao", "Parmesão na carne", "Tempera por dentro."],
      ["salsinha", "Salsinha", "Deixa a almôndega mais leve."],
      ["+", "Erva-doce", "Quer um toque a mais? Meia colher de chá amassada, estilo siciliano."],
    ],
    variations: [
      "De frango com cenoura.",
      "Recheadas com muçarela.",
      "Suecas: molho de creme de leite com mostarda.",
      "Na airfryer: 190 °C por 12 minutos e depois no molho.",
    ],
    steps: [
      passo(
        "Amasse o pão no leite. Misture o resto com a mão, sem sovar.",
        "Espere 5 minutos para o pão virar papa. Misture só até unir.",
        "pao-frances leite carne-moida ovo parmesao salsinha alho sal",
        { timer: 300, mistake: "Amassar demais: endurece." },
      ),
      passo(
        "Modele 20 bolinhas e doure no azeite, 6 min, virando.",
        "Mãos molhadas. Duas levas, sem amontoar. Não precisa cozinhar por dentro.",
        "azeite",
        { cue: "douradas em volta, firmes ao tocar", timer: 360, technique: "selar-carne" },
      ),
      passo(
        "Na mesma panela, cebola por 5 min e tomate por 10 min.",
        "Raspe o fundo com o tomate.",
        "cebola tomate-pelado",
        { cue: "molho grosso e vermelho-escuro", timer: 900 },
      ),
      passo(
        "Volte as almôndegas, tampe, 12 min em fogo baixo. Manjericão.",
        "Balance a panela em vez de mexer.",
        "manjericao",
        { cue: "sem rosa ao cortar uma", timer: 720 },
      ),
    ],
    plating: "Sobre espaguete ou no pão, com parmesão.",
    leftovers: "Amassadas no molho, viram bolonhesa.",
    storage: "Geladeira por até 3 dias; congela no molho por 3 meses.",
    safety: "Carne moída: 71 °C no centro.",
    pairings: [{ kind: "side", recipe: "pao-de-alho" }],
  }),
  receita({
    slug: "legumes-assados",
    title: "Legumes assados com grão-de-bico",
    subtitle: "Jantar de uma assadeira só",
    tier: "simple_special",
    whyGood: "Forno muito quente e assadeira folgada: tosta em vez de cozinhar.",
    meals: ["dinner", "lunch"],
    difficulty: 1,
    activeMin: 15,
    totalMin: 50,
    servings: 3,
    cost: 1,
    moods: ["light", "meal_prep"],
    equipment: ["oven"],
    utensils: ["Assadeira grande", "Tigela"],
    imageAlt: "Assadeira com abobrinha, cenoura, cebola roxa, pimentão e grão-de-bico tostados.",
    groups: {
      Assadeira: `
        cenoura; 200 g; I base; em palitos grossos
        abobrinha; 300 g; I base; em meias-luas grossas
        pimentao-vermelho; 1 un; I base; em tiras
        cebola-roxa; 1 un; I aromatic; em gomos
        grao-de-bico-cozido; 250 g; E protein; bem seco
        azeite; 3 cs; I fat
        paprica-defumada; 1 cc; I seasoning
        cominho; 0.5 cc; O seasoning
        sal; 1 cc; I seasoning`,
      Molho: `
        tahine; 3 cs; O fat
        limao; 2 cs=30; I acid; só o suco
        agua; 2 cs; O liquid
        salsinha; 3 cs; I garnish; picada`,
    },
    seasonings: [
      ["paprica-defumada", "Páprica defumada", "Dá gosto de brasa."],
      ["limao", "Limão", "Sobre os legumes quentes, realça o doce."],
      ["+", "Mel", "Quer um toque a mais? Um fio na cenoura, nos 10 minutos finais."],
    ],
    variations: [
      "Com batata-doce e couve-flor.",
      "Com queijo coalho nos 10 minutos finais.",
      "Com linguiça em rodelas.",
      "Sobre cuscuz ou arroz, vira bowl.",
    ],
    steps: [
      passo(
        "Forno a 220 °C. Tempere tudo com azeite, páprica, cominho e sal.",
        "Seque bem o grão-de-bico e os legumes: água vira vapor.",
        "azeite paprica-defumada cominho sal cenoura pimentao-vermelho cebola-roxa grao-de-bico-cozido",
      ),
      passo(
        "Asse cenoura, pimentão, cebola e grão por 15 min. Junte a abobrinha, mais 20 min.",
        "Uma camada, com espaço. A abobrinha entra depois porque cozinha mais rápido.",
        "abobrinha",
        {
          cue: "bordas escuras e grão-de-bico crocante",
          timer: 2100,
          technique: "legumes-assados",
          mistake: "Assadeira cheia: use duas.",
        },
      ),
      passo(
        "Misture tahine, limão e água. Sirva por cima com salsinha.",
        "Bata com o garfo: engrossa e depois alisa.",
        "tahine limao agua salsinha",
      ),
    ],
    plating: "Molho em fios e salsinha por cima.",
    leftovers: "Com massa, com ovo ou batidos em sopa.",
    storage: "Geladeira por até 4 dias.",
    pairings: [{ kind: "side", recipe: "tilapia-manteiga-limao" }],
  }),
  receita({
    slug: "tofu-gengibre-shoyu",
    title: "Tofu crocante com gengibre e shoyu",
    subtitle: "Com brócolis e gergelim",
    tier: "simple_special",
    origin: "Inspiração japonesa",
    whyGood: "Prensar e passar no amido: o tofu doura e o molho gruda.",
    meals: ["dinner", "lunch"],
    cuisine: "japonesa",
    difficulty: 1,
    activeMin: 20,
    totalMin: 40,
    servings: 2,
    cost: 2,
    moods: ["light", "quick"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente", "Pano limpo e um peso", "Tigela"],
    imageAlt: "Cubos de tofu dourados em molho brilhante com brócolis e gergelim.",
    groups: {
      Tofu: `
        tofu; 400 g; E protein; firme
        amido-de-milho; 3 cs; I binder
        oleo; 3 cs; I fat
        brocolis; 250 g; I base; em floretes pequenos`,
      Molho: `
        shoyu; 3 cs; E seasoning
        agua; 3 cs; I liquid
        acucar-mascavo; 1 cs; I sweetener
        vinagre-de-vinho; 2 cc; I acid
        gengibre; 15 g; I aromatic; ralado
        alho; 2 dente; I aromatic; picado
        gergelim; 1 cs; O garnish; torrado`,
    },
    seasonings: [
      ["gengibre", "Gengibre", "O tofu é neutro: quem fala é o molho."],
      ["vinagre-de-vinho", "Vinagre", "Equilibra o açúcar."],
      ["+", "Pimenta fresca", "Quer um toque a mais? Meia, em rodelas, com o alho."],
    ],
    variations: [
      "Na airfryer: 200 °C por 15 minutos.",
      "Com pasta de amendoim no molho.",
      "Com cogumelos no lugar do brócolis.",
      "Com frango no lugar do tofu.",
    ],
    steps: [
      passo(
        "Prense o tofu por 15 min. Corte em cubos e passe no amido.",
        "Embrulhe no pano com um peso em cima. Seque, corte em cubos de 2 cm e cubra de amido.",
        "tofu amido-de-milho",
        { timer: 900, technique: "prensar-tofu" },
      ),
      passo(
        "Doure os cubos no óleo, 8 min, virando.",
        "Fogo médio-alto, uma camada. Espere soltar do fundo antes de virar.",
        "oleo",
        { cue: "crosta dourada em pelo menos três lados", timer: 480 },
      ),
      passo("Tire o tofu. Brócolis com um gole de água, tampado, 3 min.", "O vapor cozinha sem amolecer.", "brocolis", {
        cue: "verde-vivo e firme",
        timer: 180,
      }),
      passo(
        "Alho e gengibre por 30 s, molho por 1 min. Volte o tofu.",
        "Misture shoyu, água, açúcar e vinagre antes. Envolva e desligue.",
        "shoyu agua acucar-mascavo vinagre-de-vinho gengibre alho gergelim",
        { cue: "molho brilhante que gruda nos cubos", timer: 90 },
      ),
    ],
    plating: "Sobre arroz, com gergelim.",
    leftovers: "Frio, na salada.",
    storage: "Geladeira por até 3 dias. Perde a crocância.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "macarrao-ao-pesto",
    title: "Macarrão ao pesto de manjericão",
    subtitle: "Com castanha-de-caju no lugar do pinoli",
    tier: "classic",
    origin: "Gênova, com toque brasileiro",
    whyGood: "Pesto não vai ao fogo: a água da massa aquece e mantém o verde.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 20,
    servings: 4,
    cost: 2,
    moods: ["quick", "impress"],
    equipment: ["stove", "blender"],
    utensils: ["Panela grande", "Liquidificador, mixer ou pilão"],
    imageAlt: "Macarrão curto envolto em pesto verde-vivo, com parmesão e folhas de manjericão.",
    groups: {
      Pesto: `
        manjericao; 60 g; E base; só as folhas, secas
        castanha-de-caju; 40 g; I base; sem sal
        alho; 1 dente; I aromatic
        parmesao; 60 g; I protein; ralado
        azeite; 100 ml; E fat
        limao; 1 cc=5; O acid; só o suco
        sal; 0.5 cc; I seasoning`,
      Massa: `
        macarrao-curto; 400 g; E base`,
    },
    seasonings: [
      ["parmesao", "Parmesão", "Salga e dá corpo. Prove antes do sal."],
      ["limao", "Limão", "Gotas que ajudam a segurar o verde."],
      ["+", "Raspas de limão", "Quer um toque a mais? Por cima, na hora."],
    ],
    variations: [
      "De rúcula com nozes.",
      "De tomate seco.",
      "Vegano: sem queijo, com o dobro de castanha.",
      "Com frango grelhado ou tomate-cereja.",
    ],
    steps: [
      passo(
        "Cozinhe a massa em água salgada. Guarde 1 xícara da água.",
        "Siga o tempo do pacote menos 1 minuto.",
        "macarrao-curto",
        { cue: "al dente: fiozinho firme no centro", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Pulse castanha, alho e queijo. Junte manjericão e azeite aos poucos.",
        "Pulse em vez de bater direto: o calor do motor escurece a folha.",
        "castanha-de-caju alho parmesao manjericao azeite limao sal",
        { technique: "pesto-verde", mistake: "Folha molhada: o pesto fica aguado e escuro." },
      ),
      passo(
        "Fora do fogo, misture massa, pesto e um pouco da água.",
        "Comece com 4 colheres de água e mexa até ficar cremoso.",
      ),
    ],
    plating: "Folhas pequenas e lascas de parmesão por cima.",
    leftovers: "Fria, é salada de macarrão.",
    storage: "Pesto: 5 dias na geladeira, coberto de azeite; congela em forminha de gelo.",
    pairings: [{ kind: "side", recipe: "bruschetta-tomate" }],
  }),
];
