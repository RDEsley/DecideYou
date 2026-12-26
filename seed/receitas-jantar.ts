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
        "peito-de-frango shoyu amido-de-milho agua acucar vinagre-de-vinho shoyu#2 amido-de-milho#2",
        { timer: 600 },
      ),
      passo("Doure o frango em fogo alto, em duas vezes, 4 min cada. Reserve.", "oleo", {
        cue: "dourado e sem rosa ao cortar um cubo",
        timer: 480,
        technique: "fogo-alto-wok",
      }),
      passo(
        "Salteie cebola e pimentões por 3 min. Alho e gengibre por 30 s.",
        "cebola pimentao-vermelho pimentao-verde alho gengibre",
        { cue: "cores vivas e bordas chamuscadas, ainda crocantes", timer: 210 },
      ),
      passo("Volte o frango, mexa o molho e despeje. Ferva 1 min e junte o amendoim.", "amendoim-torrado", {
        cue: "molho transparente e brilhante, que cobre os cubos",
        timer: 60,
      }),
    ],
    beginner: [
      passo("Corte o frango em cubos de 2 cm.", "peito-de-frango", {
        warning:
          "Depois de cortar frango cru, lave as mãos, a faca e a tábua com água e sabão antes de tocar em outro alimento.",
      }),
      passo(
        "Numa tigela, misture o frango com {1 colher de sopa} de shoyu e {1 colher de sopa} de amido. Deixe 10 minutos.",
        "peito-de-frango shoyu amido-de-milho",
        { timer: 600 },
      ),
      passo(
        "Na outra tigela, dissolva {2 colheres de chá} de amido na água fria. Junte o resto do shoyu, o açúcar e o vinagre e mexa.",
        "shoyu#2 agua acucar vinagre-de-vinho amido-de-milho#2",
      ),
      passo(
        "Numa tábua limpa, corte a cebola e os pimentões sem sementes em quadrados de 2 cm. Pique o alho e rale o gengibre.",
        "cebola pimentao-vermelho pimentao-verde alho gengibre",
      ),
      passo(
        "Aqueça metade do óleo em fogo alto até quase soltar fumaça. Espalhe metade do frango e doure por 4 minutos, mexendo só depois do primeiro minuto. Passe para um prato limpo e repita com o resto.",
        "peito-de-frango oleo",
        { cue: "dourado e sem rosa ao cortar um cubo", timer: 480, technique: "fogo-alto-wok" },
      ),
      passo(
        "Ponha o resto do óleo. Frite, mexendo sempre, a cebola e os pimentões por 3 minutos, mexendo o tempo todo. Junte o alho e o gengibre por 30 segundos.",
        "oleo cebola pimentao-vermelho pimentao-verde alho gengibre",
        { cue: "cores vivas e bordas tostadas, ainda crocantes", timer: 210 },
      ),
      passo(
        "Volte o frango. Mexa o molho de novo, porque o amido desce, e despeje na panela. Ferva por 1 minuto, mexendo, até engrossar.",
        "peito-de-frango",
        { cue: "molho transparente e brilhante, que cobre os cubos", timer: 60 },
      ),
      passo("Desligue, misture o amendoim e sirva na hora com arroz branco.", "amendoim-torrado"),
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
        "farinha-de-trigo manteiga sal ovo agua",
        { timer: 1800, technique: "massa-podre", mistake: "Sovar: a massa encolhe no forno." },
      ),
      passo("Abra na forma, fure e asse com peso a 190 °C, 15 min. Tire o peso, mais 5 min.", "", {
        cue: "massa opaca e seca, ainda clara",
        timer: 1200,
      }),
      passo("Sue o alho-poró na manteiga em fogo baixo, 12 min. Esfrie.", "alho-poro manteiga#2", {
        cue: "macio, brilhante e sem água no fundo",
        timer: 720,
      }),
      passo(
        "Misture ovos, creme, queijo, noz-moscada, sal e o alho-poró. Asse a 180 °C por 30 min.",
        "creme-de-leite parmesao noz-moscada ovo#2 sal#2",
        { cue: "centro que treme de leve, sem líquido, e topo dourado", timer: 1800 },
      ),
      passo("Descanse 15 min antes de cortar.", "", { timer: 900 }),
    ],
    beginner: [
      passo(
        "Numa tigela, misture a farinha e o sal. Junte a manteiga gelada em cubos e esfregue com a ponta dos dedos até virar uma farofa.",
        "farinha-de-trigo sal manteiga",
        { technique: "massa-podre", mistake: "Usar a palma da mão: ela esquenta e derrete a manteiga." },
      ),
      passo(
        "Junte {1 ovo} e a água gelada e aperte só até formar uma bola. Embrulhe em plástico e leve à geladeira por 30 minutos.",
        "ovo agua",
        { timer: 1800, mistake: "Sovar: a massa encolhe no forno." },
      ),
      passo(
        "Corte a raiz e a parte verde-escura do alho-poró. Abra ao meio no comprimento e lave entre as camadas, onde fica terra. Fatie fino. Rale o parmesão.",
        "alho-poro",
      ),
      passo(
        "Na frigideira, derreta a colher de manteiga em fogo baixo. Cozinhe o alho-poró por 12 minutos, mexendo, sem deixar dourar. Espalhe num prato para esfriar.",
        "alho-poro manteiga#2",
        { cue: "macio, brilhante e sem água no fundo", timer: 720 },
      ),
      passo(
        "Ligue o forno a 190 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Abra a massa entre duas folhas de papel-manteiga, até uns 3 mm. Passe para a forma, aperte nos cantos, corte as sobras e fure o fundo com o garfo.",
      ),
      passo("Cubra a massa com papel-manteiga e encha de feijão cru, que segura o formato. Asse por 15 minutos.", "", {
        cue: "bordas firmes, ainda claras",
        timer: 900,
      }),
      passo("Tire do forno, levante o papel com o feijão dentro e asse a massa vazia por mais 5 minutos.", "", {
        cue: "fundo seco ao tocar, ainda claro",
        timer: 300,
        warning: "O feijão sai muito quente. Depois de usado ele não serve para comer.",
      }),
      passo(
        "Baixe o forno para 180 °C. Numa tigela, bata {3 ovos} com o creme de leite. Junte o parmesão, a noz-moscada, o sal e o alho-poró já frio.",
        "ovo#2 creme-de-leite parmesao noz-moscada sal#2 alho-poro",
      ),
      passo("Despeje o recheio na massa até 1 cm da borda e asse por 30 minutos.", "", {
        cue: "centro que treme de leve, sem líquido, e topo dourado",
        timer: 1800,
      }),
      passo("Tire do forno e espere 15 minutos: o creme termina de firmar.", "", { timer: 900 }),
      passo("Apoie a forma sobre uma lata ou tigela e deixe o aro descer. Corte com faca de serra e sirva morna."),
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
      passo("Refogue cebola e alho no azeite, 5 min.", "azeite cebola alho", {
        cue: "cebola transparente",
        timer: 300,
        technique: "dourar-cebola",
      }),
      passo("Junte batata, água e sal. Cozinhe 18 min.", "batata agua sal", {
        cue: "batata desmancha ao apertar",
        timer: 1080,
      }),
      passo("Doure a linguiça à parte, 6 min.", "linguica-calabresa", {
        cue: "rodelas com bordas crocantes",
        timer: 360,
      }),
      passo("Bata o caldo até ficar liso e volte ao fogo.", "", {
        cue: "creme leve, que cobre a colher",
        technique: "sopa-lisa",
        warning: "Caldo quente no copo fechado espirra: encha só até a metade.",
      }),
      passo(
        "Com o caldo fervendo, junte a couve por 2 min. Sirva com linguiça e azeite.",
        "couve linguica-calabresa azeite#2",
        { cue: "couve verde-viva e macia", timer: 120, mistake: "Cozinhar demais: a couve fica cinza." },
      ),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Descasque as batatas e corte em cubos de 2 cm, todos parecidos. Ponha a água para esquentar.",
        "batata agua",
      ),
      passo(
        "Lave a couve, tire o talo grosso, empilhe as folhas, enrole como um charuto e corte em fios bem finos. Corte a linguiça em rodelas.",
        "couve linguica-calabresa",
      ),
      passo(
        "Aqueça {2 colheres de sopa} de azeite na panela grande em fogo médio. Refogue a cebola por 4 minutos e o alho por 1, sem dourar.",
        "azeite cebola alho",
        { cue: "cebola transparente", timer: 300, technique: "dourar-cebola" },
      ),
      passo(
        "Junte a batata, a água quente e o sal. Quando ferver, baixe o fogo e cozinhe por 18 minutos. Aperte um cubo com o garfo para conferir.",
        "batata agua sal",
        { cue: "batata desmancha ao apertar", timer: 1080 },
      ),
      passo(
        "Enquanto isso, doure a linguiça na frigideira seca em fogo médio, 3 minutos de cada lado. Reserve com a gordura.",
        "linguica-calabresa",
        { cue: "rodelas com bordas crocantes", timer: 360 },
      ),
      passo(
        "Desligue o fogo. Bata o caldo com o mixer dentro da panela ou, em partes, no liquidificador: copo até a metade, tampa entreaberta e um pano por cima. Volte à panela e leve ao fogo.",
        "",
        {
          cue: "creme leve, que cobre a colher",
          technique: "sopa-lisa",
          warning: "Caldo quente no copo fechado espirra: encha só até a metade.",
        },
      ),
      passo(
        "Se ficou grosso demais, solte com um pouco de água quente. Prove e, se estiver sem graça, ponha mais uma pitada de sal.",
        "sal",
      ),
      passo("Com o caldo fervendo, junte a couve e cozinhe por 2 minutos, sem tampar.", "couve", {
        cue: "couve verde-viva e macia",
        timer: 120,
        mistake: "Cozinhar demais: a couve fica cinza.",
      }),
      passo("Sirva em tigelas, com a linguiça e um fio de azeite por cima.", "linguica-calabresa azeite#2"),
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
        salmao; 360 g; E protein; {2 filés} com pele
        shoyu; 1 cs; I seasoning
        mel; 2 cc; I sweetener
        gengibre; 5 g; O aromatic; ralado
        gergelim; 3 cs; I garnish`,
      Legumes: `
        brocolis; 250 g; I base; em buquezinhos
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
        "salmao shoyu mel gengibre gergelim",
      ),
      passo("Tempere o brócolis e dê 4 min de airfryer a 190 °C.", "brocolis azeite sal", {
        cue: "verde-vivo, começando a tostar",
        timer: 240,
        technique: "airfryer-sem-lotar",
      }),
      passo("Junte o salmão e asse 8 a 10 min.", "", {
        cue: "opaco nas bordas, lascas que se abrem, crosta dourada",
        timer: 540,
        technique: "ponto-peixe",
        mistake: "Passar do ponto: aparece uma espuma branca e ele resseca.",
      }),
      passo("Sirva com limão.", "limao"),
    ],
    beginner: [
      passo(
        "Lave o brócolis e corte em buquezinhos do mesmo tamanho. Seque bem. Rale o gengibre.",
        "brocolis gengibre",
      ),
      passo(
        "Seque o salmão com papel e passe os dedos para achar espinhas. Misture o shoyu, o mel e o gengibre e pincele a parte de cima dos filés.",
        "salmao shoyu mel gengibre",
      ),
      passo(
        "Ponha o gergelim num prato e aperte a parte pincelada do peixe nele. A pele fica sem nada.",
        "gergelim salmao",
      ),
      passo("Ligue a airfryer vazia a 190 °C por 3 minutos.", "", { timer: 180 }),
      passo("Misture o brócolis com o azeite e o sal. Espalhe no cesto e asse por 4 minutos.", "brocolis azeite sal", {
        cue: "verde-vivo, começando a tostar",
        timer: 240,
        technique: "airfryer-sem-lotar",
      }),
      passo(
        "Afaste o brócolis para os lados e ponha o salmão no centro, com a pele para baixo. Asse de 8 a 10 minutos.",
        "salmao",
        {
          cue: "opaco nas bordas, lascas que se abrem, crosta dourada",
          timer: 540,
          technique: "ponto-peixe",
          mistake: "Passar do ponto: aparece uma espuma branca e ele resseca.",
        },
      ),
      passo(
        "Aos 8 minutos, abra a parte mais grossa com um garfo. Se o centro ainda estiver transparente, asse mais 1 ou 2 minutos.",
        "",
        { cue: "lascas opacas que se separam" },
      ),
      passo("Espere 1 minuto, passe para o prato com uma espátula e sirva com os gomos de limão.", "limao"),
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
        sal; 1 cs=3; I seasoning; para {2 litros} de água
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
      passo("Cozinhe a massa 2 min a menos que o pacote. Guarde {1 xícara} da água.", "espaguete sal", {
        cue: "ainda firme no centro",
        timer: 420,
        technique: "massa-al-dente",
      }),
      passo("Com azeite frio, leve o alho ao fogo baixo por 4 min. Junte a pimenta.", "azeite alho pimenta-calabresa", {
        cue: "alho amarelo-claro",
        timer: 240,
        technique: "pao-tostado-alho",
        mistake: "Alho marrom amarga tudo. Se queimou, recomece.",
      }),
      passo("Massa na frigideira com {0,5 xícara} da água. Fogo alto, 2 min, mexendo.", "", {
        cue: "molho cremoso que gruda no fio",
        timer: 120,
      }),
      passo("Desligue, salsinha e parmesão.", "salsinha parmesao"),
    ],
    beginner: [
      passo(
        "Descasque o alho e corte em lâminas finas, todas parecidas: as mais finas queimam antes. Pique a salsinha e rale o parmesão.",
        "alho salsinha",
      ),
      passo(
        "Ponha {2 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 10 minutos para ferver de verdade. Só então junte o sal.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Ponha o espaguete e mexa no primeiro minuto. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8.",
        "espaguete",
        {
          cue: "ainda firme no centro",
          timer: 420,
          technique: "massa-al-dente",
        },
      ),
      passo(
        "Enquanto a massa cozinha, ponha o azeite e o alho na frigideira ainda fria. Ligue o fogo baixo e mexa sempre, por uns 4 minutos. Junte a pimenta e desligue assim que o alho ficar amarelo-claro.",
        "azeite alho pimenta-calabresa",
        {
          cue: "alho amarelo-claro",
          timer: 240,
          technique: "pao-tostado-alho",
          mistake: "Alho marrom amarga tudo. Se queimou, recomece.",
        },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Junte a massa e {0,5 xícara} da água guardada à frigideira. Ligue o fogo alto e mexa sem parar por 2 minutos, até o líquido virar um molho.",
        "espaguete",
        { cue: "molho cremoso que gruda no fio", timer: 120 },
      ),
      passo(
        "Desligue, junte a salsinha e o parmesão e mexa. Se secar, ponha mais um gole da água. Prove o sal e sirva na hora.",
        "salsinha parmesao",
      ),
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
      passo("Asse abóbora, cebola e alho com azeite e sal a 200 °C, 35 min.", "abobora cebola alho azeite sal", {
        cue: "pontas caramelizadas e centro macio",
        timer: 2100,
        technique: "legumes-assados",
      }),
      passo("Aperte o alho para fora da casca e bata tudo com água quente e gengibre.", "agua gengibre", {
        technique: "sopa-lisa",
        warning: "Encha o copo só até a metade.",
      }),
      passo("Aqueça com o leite de coco por 5 min. Limão no fim.", "leite-de-coco limao", {
        cue: "vapor e bolhas pequenas nas bordas",
        timer: 300,
      }),
      passo("Sirva com as sementes.", "semente-de-abobora"),
    ],
    beginner: [
      passo(
        "Ligue o forno a 200 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Lave a abóbora, tire as sementes, corte fora a casca e faça cubos de 3 cm. Corte a cebola em quatro. Deixe os dentes de alho com casca.",
        "abobora cebola alho",
        {
          warning:
            "Abóbora crua é dura: apoie bem na tábua e corte devagar. Uns 2 minutos no micro-ondas amolecem a casca.",
        },
      ),
      passo(
        "Espalhe a abóbora, a cebola e o alho na assadeira, numa camada só. Regue com o azeite, ponha o sal e misture com as mãos. Asse por 35 minutos.",
        "abobora cebola alho azeite sal",
        { cue: "pontas caramelizadas e centro macio", timer: 2100, technique: "legumes-assados" },
      ),
      passo(
        "Fure um cubo com o garfo: se resistir, asse mais 5 minutos. Descasque e rale o gengibre. Ponha a água para esquentar.",
        "agua",
        {
          cue: "garfo entra sem esforço",
        },
      ),
      passo(
        "Aperte os dentes de alho para fora da casca. Bata os legumes com a água quente e o gengibre, em partes: copo até a metade, tampa entreaberta e um pano por cima.",
        "abobora cebola alho agua gengibre",
        { technique: "sopa-lisa", warning: "Encha o copo só até a metade." },
      ),
      passo(
        "Passe para a panela, junte o leite de coco e aqueça em fogo baixo por 5 minutos, mexendo. Não deixe ferver forte.",
        "leite-de-coco",
        { cue: "vapor e bolhas pequenas nas bordas", timer: 300 },
      ),
      passo("Desligue, junte o limão, prove e acerte o sal. Se estiver grossa, solte com água quente.", "limao sal"),
      passo("Sirva em tigelas, com as sementes por cima.", "semente-de-abobora"),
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
      passo("Solte o arroz com as mãos úmidas.", "arroz-cozido"),
      passo("Fogo alto: mexa os ovos por 40 s e reserve.", "oleo ovo", {
        cue: "ovo firme e macio, em pedaços grandes",
        timer: 40,
      }),
      passo("Cenoura por 3 min. Ervilha, alho e gengibre por 1 min.", "cenoura ervilha alho gengibre", {
        cue: "cenoura macia por fora, firme dentro",
        timer: 240,
      }),
      passo("Arroz espalhado, 1 min sem mexer. Shoyu na borda, ovo e cebolinha.", "shoyu cebolinha", {
        cue: "estalos e grãos com pontas douradas",
        timer: 180,
        technique: "fogo-alto-wok",
        mistake: "Arroz recém-feito: gruda e empapa.",
      }),
    ],
    beginner: [
      passo("Com as mãos úmidas, solte o arroz gelado até não sobrar nenhum bloco.", "arroz-cozido"),
      passo(
        "Corte a cenoura em cubinhos, pique o alho e a cebolinha e rale o gengibre. Bata os ovos com um garfo. Depois que o fogo acende, não dá tempo.",
        "cenoura alho cebolinha gengibre ovo",
      ),
      passo(
        "Aqueça metade do óleo em fogo alto por 1 minuto. Despeje os ovos, espere 10 segundos e mexa em pedaços grandes. Tire ainda macios e reserve.",
        "oleo ovo",
        { cue: "ovo firme e macio, em pedaços grandes", timer: 40 },
      ),
      passo(
        "Ponha o resto do óleo e a cenoura e mexa por 3 minutos. Junte a ervilha, o alho e o gengibre por 1 minuto.",
        "oleo cenoura ervilha alho gengibre",
        { cue: "cenoura macia por fora, firme dentro", timer: 240 },
      ),
      passo(
        "Junte o arroz, espalhe e aperte contra o fundo com a espátula. Espere 1 minuto sem mexer, até estalar. Misture e repita mais uma vez.",
        "arroz-cozido",
        {
          cue: "estalos e grãos com pontas douradas",
          timer: 180,
          technique: "fogo-alto-wok",
          mistake: "Arroz recém-feito: gruda e empapa.",
        },
      ),
      passo(
        "Regue o shoyu pela borda da frigideira, onde ela está mais quente, e misture. Volte o ovo e junte a cebolinha. Desligue, prove e sirva.",
        "shoyu ovo cebolinha",
        { cue: "grãos soltos, com pontas douradas", timer: 60 },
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
      passo("Salgue as fatias e espere 20 min. Seque bem.", "berinjela sal", { timer: 1200 }),
      passo(
        "Passe no ovo e na farinha de rosca com parmesão. Asse a 220 °C por 25 min, virando.",
        "ovo farinha-de-rosca parmesao azeite",
        { cue: "crosta dourada dos dois lados e centro macio", timer: 1500, technique: "empanar" },
      ),
      passo(
        "Molho: alho no azeite 1 min, tomate por 12 min, manjericão no fim.",
        "alho tomate-pelado manjericao azeite#2",
        { cue: "molho grosso, que não escorre da colher", timer: 780 },
      ),
      passo("Monte: molho, berinjela, molho, muçarela. Forno por 12 min.", "mucarela", {
        cue: "queijo borbulhando com manchas douradas",
        timer: 720,
        mistake: "Afogar em molho: perde a crosta.",
      }),
    ],
    beginner: [
      passo(
        "Lave a berinjela e corte em fatias de 1 cm. Espalhe na assadeira ou no escorredor, salgue dos dois lados e espere 20 minutos.",
        "berinjela sal",
        { timer: 1200 },
      ),
      passo("Aperte cada fatia com papel-toalha até sair toda a água. Isso evita que ela encharque.", "berinjela"),
      passo(
        "Ligue o forno a 220 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Rale o parmesão e corte a muçarela em fatias. Bata os ovos num prato fundo. Em outro, misture a farinha de rosca e o parmesão. Passe cada fatia no ovo, deixe escorrer e aperte na farinha dos dois lados.",
        "berinjela ovo farinha-de-rosca parmesao",
        { technique: "empanar" },
      ),
      passo(
        "Espalhe {2 colheres de sopa} de azeite nas assadeiras e arrume as fatias sem pôr uma em cima da outra. Asse por 15 minutos.",
        "azeite",
        { cue: "parte de baixo dourada", timer: 900 },
      ),
      passo("Vire as fatias com a espátula e asse mais 10 minutos.", "", {
        cue: "crosta dourada dos dois lados e centro macio",
        timer: 600,
      }),
      passo(
        "Enquanto assa, faça o molho. Descasque e pique o alho e amasse o tomate com a mão. Doure o alho no azeite por 1 minuto em fogo médio. Junte o tomate e uma pitada de sal e cozinhe por 12 minutos, sem tampa. Desligue e ponha o manjericão.",
        "azeite#2 alho tomate-pelado manjericao",
        { cue: "molho grosso, que não escorre da colher", timer: 780 },
      ),
      passo(
        "No refratário, espalhe um pouco de molho. Faça uma camada de berinjela, ponha uma colher de molho em cada fatia e cubra com muçarela. Repita até acabar. Asse por 12 minutos.",
        "berinjela mucarela",
        { cue: "queijo borbulhando com manchas douradas", timer: 720, mistake: "Afogar em molho: perde a crosta." },
      ),
      passo("Tire com luvas e espere 5 minutos antes de servir.", "", { timer: 300 }),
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
      passo("Refogue cebola e pimentão, 6 min. Alho por 1 min.", "oleo cebola pimentao-vermelho alho", {
        cue: "cebola transparente e pimentão macio",
        timer: 420,
      }),
      passo("Fogo alto, doure a carne, 6 min.", "carne-moida", {
        cue: "marrom e sem água no fundo",
        timer: 360,
        technique: "selar-carne",
      }),
      passo("Junte as especiarias e o cacau, 1 min.", "cominho paprica-defumada pimenta-calabresa cacau-em-po", {
        cue: "cheiro forte e tostado",
        timer: 60,
        technique: "tostar-especiarias",
      }),
      passo("Tomate, feijão, água e sal. 25 min em fogo baixo.", "tomate-pelado feijao-preto-cozido agua sal", {
        cue: "grosso: a colher deixa rastro",
        timer: 1500,
      }),
      passo("Limão, coentro e iogurte.", "limao coentro iogurte-natural"),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Corte o pimentão em cubos, sem as sementes. Pique o coentro, esprema o limão e escorra o feijão. Misture num potinho o cominho, a páprica, a pimenta e o cacau.",
        "pimentao-vermelho cominho paprica-defumada pimenta-calabresa cacau-em-po",
      ),
      passo(
        "Aqueça o óleo na panela grande em fogo médio. Refogue a cebola e o pimentão por 6 minutos e o alho por 1.",
        "oleo cebola pimentao-vermelho alho",
        { cue: "cebola transparente e pimentão macio", timer: 420 },
      ),
      passo(
        "Aumente o fogo. Espalhe a carne no fundo e espere 3 minutos sem mexer. Depois quebre com a colher e mexa até secar a água e dourar.",
        "carne-moida",
        { cue: "marrom e sem água no fundo", timer: 360, technique: "selar-carne" },
      ),
      passo(
        "Baixe para fogo médio, junte o potinho de especiarias e mexa sem parar por 1 minuto.",
        "cominho paprica-defumada pimenta-calabresa cacau-em-po",
        { cue: "cheiro forte e tostado", timer: 60, technique: "tostar-especiarias" },
      ),
      passo(
        "Junte o tomate, amassando com a colher, o feijão, a água e o sal. Quando ferver, baixe o fogo, deixe a tampa com uma fresta e cozinhe por 25 minutos. Mexa de vez em quando.",
        "tomate-pelado feijao-preto-cozido agua sal",
        { cue: "grosso: a colher abre um caminho no fundo", timer: 1500 },
      ),
      passo(
        "Amasse uns feijões contra a lateral da panela, para engrossar. Se ficar seco, ponha um pouco de água. Prove e, se estiver sem graça, ponha mais uma pitada de sal.",
        "sal",
        { cue: "grosso: a colher abre um caminho no fundo" },
      ),
      passo(
        "Desligue e misture o limão. Sirva em tigelas, com uma colher de iogurte e o coentro por cima.",
        "limao coentro iogurte-natural",
      ),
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
      passo("Cozinhe lentilha, água, cúrcuma e gengibre por 25 min.", "lentilha agua curcuma gengibre", {
        cue: "grãos desmanchando na colher",
        timer: 1500,
      }),
      passo("Junte tomate e sal, 10 min. Amasse um pouco.", "tomate sal", {
        cue: "creme grosso que ainda escorre",
        timer: 600,
      }),
      passo(
        "Frite a cebola no óleo por 5 min, o alho por 1, cominho e pimenta por 20 s.",
        "oleo cebola alho cominho pimenta-calabresa",
        {
          cue: "alho dourado e cominho chiando",
          timer: 380,
          technique: "tostar-especiarias",
          warning: "O óleo espirra ao encontrar o dal: despeje longe do rosto.",
        },
      ),
      passo("Despeje sobre o dal. Limão e coentro.", "limao coentro"),
    ],
    beginner: [
      passo(
        "Espalhe a lentilha num prato, tire pedrinhas e lave até a água sair clara. Rale o gengibre.",
        "lentilha gengibre",
      ),
      passo(
        "Ponha na panela a lentilha, a água, a cúrcuma e o gengibre. Leve ao fogo alto; quando ferver, tire a espuma com uma colher. Baixe o fogo, deixe a tampa com uma fresta e cozinhe por 25 minutos.",
        "lentilha agua curcuma gengibre",
        { cue: "grãos desmanchando na colher", timer: 1500 },
      ),
      passo(
        "Enquanto isso, pique os tomates e o coentro. Corte a cebola em fatias finas e o alho em lâminas.",
        "tomate coentro cebola alho",
      ),
      passo(
        "Junte o tomate e o sal e cozinhe mais 10 minutos. Amasse um terço dos grãos contra a lateral da panela, para ficar cremoso. Desligue.",
        "tomate sal",
        { cue: "creme grosso que ainda escorre", timer: 600 },
      ),
      passo(
        "Na frigideira pequena, aqueça o óleo em fogo médio. Frite a cebola por 5 minutos e o alho por 1.",
        "oleo cebola alho",
        { cue: "cebola dourada e alho amarelo-claro", timer: 360 },
      ),
      passo("Junte o cominho e a pimenta, mexa por 20 segundos e desligue na hora.", "cominho pimenta-calabresa", {
        cue: "cominho chiando e cheiro tostado",
        timer: 20,
        technique: "tostar-especiarias",
      }),
      passo(
        "Despeje o óleo com tudo sobre o dal. Junte o limão, misture e prove o sal. Espalhe o coentro e sirva com arroz.",
        "limao coentro",
        { warning: "O óleo espirra ao encontrar o dal: despeje longe do rosto." },
      ),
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
        batata; 600 g; E base; {2 batatas} grandes, bem lavadas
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
      passo("Fure as batatas e leve ao micro-ondas por 8 min, virando na metade.", "batata", {
        cue: "garfo entra com pouca resistência",
        timer: 480,
        technique: "batata-fofa",
        warning: "Sem furar, a batata estoura.",
      }),
      passo("Esfregue azeite e sal. Airfryer a 200 °C por 12 min, com o bacon ao lado.", "azeite sal bacon", {
        cue: "casca firme e enrugada; bacon crocante",
        timer: 720,
      }),
      passo("Abra em cruz, aperte as pontas e recheie. Mais 2 min.", "requeijao mucarela", {
        cue: "queijo derretido",
        timer: 120,
      }),
      passo("Finalize com cebolinha.", "cebolinha"),
    ],
    beginner: [
      passo(
        "Escove as batatas debaixo da torneira, porque a casca vai ser comida, e seque. Corte o bacon em cubos, rale a muçarela e pique a cebolinha.",
        "batata bacon cebolinha",
      ),
      passo(
        "Fure cada batata umas 10 vezes com o garfo. Ponha no prato e leve ao micro-ondas por 8 minutos, virando na metade.",
        "batata",
        {
          cue: "garfo entra com pouca resistência",
          timer: 480,
          technique: "batata-fofa",
          warning: "Sem furar, a batata estoura.",
        },
      ),
      passo("Espete o garfo no centro. Se ainda estiver duro, ponha mais 2 minutos.", "", {
        cue: "garfo entra com pouca resistência",
        warning: "A batata sai muito quente: use um pano.",
      }),
      passo(
        "Ligue a airfryer a 200 °C. Esfregue o azeite e o sal na casca e ponha as batatas no cesto, com o bacon num canto. Asse por 7 minutos.",
        "batata azeite sal bacon",
        { cue: "bacon crocante", timer: 420 },
      ),
      passo("Tire o bacon e deixe num papel-toalha. Asse as batatas por mais 5 minutos.", "bacon batata", {
        cue: "casca firme e enrugada",
        timer: 300,
      }),
      passo(
        "Corte uma cruz em cima de cada batata e aperte as pontas com um pano, para ela abrir. Solte a polpa com o garfo.",
        "batata",
      ),
      passo(
        "Ponha o requeijão, a muçarela e o bacon e volte à airfryer por 2 minutos, para derreter.",
        "requeijao mucarela bacon",
        { cue: "queijo derretido", timer: 120 },
      ),
      passo("Espalhe a cebolinha e sirva na hora.", "cebolinha"),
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
        "pao-frances leite carne-moida ovo parmesao salsinha alho sal",
        { timer: 300, mistake: "Amassar demais: endurece." },
      ),
      passo("Modele {20 bolinhas} e doure no azeite, 6 min, virando.", "azeite", {
        cue: "douradas em volta, firmes ao tocar",
        timer: 360,
        technique: "selar-carne",
      }),
      passo("Na mesma panela, cebola por 5 min e tomate por 10 min.", "cebola tomate-pelado sal#2", {
        cue: "molho grosso e vermelho-escuro",
        timer: 900,
      }),
      passo("Volte as almôndegas, tampe, 12 min em fogo baixo. Manjericão.", "manjericao", {
        cue: "sem rosa ao cortar uma",
        timer: 720,
      }),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Descasque e amasse o alho. Pique a salsinha, rale o parmesão e amasse o tomate com a mão.",
        "cebola alho salsinha parmesao tomate-pelado",
      ),
      passo(
        "Tire a casca do pão e pique o miolo. Molhe com o leite numa tigela, espere 5 minutos e amasse com o garfo até virar papa.",
        "pao-frances leite",
        { timer: 300 },
      ),
      passo(
        "Junte à papa a carne, o ovo, o parmesão, a salsinha, o alho e {1 colher de chá} de sal. Misture com as pontas dos dedos, só até unir.",
        "carne-moida ovo parmesao salsinha alho sal",
        { mistake: "Amassar demais: a almôndega fica dura." },
      ),
      passo("Molhe as mãos e faça {20 bolinhas} do tamanho de uma noz. Deixe num prato."),
      passo(
        "Aqueça o azeite na panela larga em fogo médio. Doure metade das bolinhas por 6 minutos, girando para pegar cor em volta. Tire e repita com o resto.",
        "azeite",
        { cue: "douradas em volta e firmes ao tocar", timer: 360, technique: "selar-carne" },
      ),
      passo(
        "Na mesma panela, em fogo médio, refogue a cebola por 5 minutos, raspando o fundo com a colher.",
        "cebola",
        {
          cue: "cebola transparente e macia",
          timer: 300,
        },
      ),
      passo(
        "Junte o tomate e {0,5 colher de chá} de sal e cozinhe por 10 minutos, mexendo de vez em quando.",
        "tomate-pelado sal#2",
        {
          cue: "molho grosso e vermelho-escuro",
          timer: 600,
        },
      ),
      passo(
        "Volte as almôndegas, tampe e cozinhe por 12 minutos em fogo baixo. Balance a panela em vez de mexer.",
        "",
        { cue: "sem rosa ao cortar uma", timer: 720 },
      ),
      passo("Corte uma ao meio para conferir: não pode ter rosa. Junte o manjericão e sirva.", "manjericao", {
        cue: "centro sem rosa e molho grudado",
      }),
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
        "azeite paprica-defumada cominho sal cenoura pimentao-vermelho cebola-roxa grao-de-bico-cozido",
      ),
      passo("Asse cenoura, pimentão, cebola e grão por 15 min. Junte a abobrinha, mais 20 min.", "abobrinha", {
        cue: "bordas escuras e grão-de-bico crocante",
        timer: 2100,
        technique: "legumes-assados",
        mistake: "Assadeira cheia: use duas.",
      }),
      passo("Misture tahine, limão e água. Sirva por cima com salsinha.", "tahine limao agua salsinha"),
    ],
    beginner: [
      passo(
        "Ligue o forno a 220 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo("Escorra o grão-de-bico e seque bem com um pano.", "grao-de-bico-cozido"),
      passo(
        "Descasque a cenoura e corte em palitos grossos. Corte a abobrinha em meias-luas, o pimentão em tiras e a cebola em gomos. Deixe a abobrinha separada.",
        "cenoura abobrinha pimentao-vermelho cebola-roxa",
      ),
      passo(
        "Numa tigela, misture tudo, menos a abobrinha, com {2 colheres de sopa} do azeite, a páprica, o cominho e quase todo o sal.",
        "azeite paprica-defumada cominho sal cenoura pimentao-vermelho cebola-roxa grao-de-bico-cozido",
      ),
      passo("Espalhe na assadeira numa camada só, com espaço entre os pedaços. Asse por 15 minutos.", "", {
        cue: "bordas começando a dourar",
        timer: 900,
        technique: "legumes-assados",
        mistake: "Assadeira cheia: use duas.",
      }),
      passo(
        "Tempere a abobrinha com o resto do azeite e do sal, junte à assadeira e vire os legumes com a espátula. Asse mais 20 minutos.",
        "abobrinha azeite sal",
        { cue: "bordas escuras e grão-de-bico crocante", timer: 1200 },
      ),
      passo(
        "Enquanto assa, esprema o limão e pique a salsinha. Bata o tahine, o limão e a água com o garfo. Ele engrossa e depois alisa. Se continuar grosso, ponha mais água.",
        "tahine limao agua",
      ),
      passo("Passe os legumes para uma travessa, regue com o molho e espalhe a salsinha picada.", "salsinha"),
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
        brocolis; 250 g; I base; em buquezinhos pequenos`,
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
      passo("Prense o tofu por 15 min. Corte em cubos e passe no amido.", "tofu amido-de-milho", {
        timer: 900,
        technique: "prensar-tofu",
      }),
      passo("Doure os cubos no óleo, 8 min, virando.", "oleo", {
        cue: "crosta dourada em pelo menos três lados",
        timer: 480,
      }),
      passo("Tire o tofu. Brócolis com um gole de água, tampado, 3 min.", "brocolis", {
        cue: "verde-vivo e firme",
        timer: 180,
      }),
      passo(
        "Alho e gengibre por 30 s, molho por 1 min. Volte o tofu.",
        "shoyu agua acucar-mascavo vinagre-de-vinho gengibre alho gergelim",
        { cue: "molho brilhante que gruda nos cubos", timer: 90 },
      ),
    ],
    beginner: [
      passo(
        "Embrulhe o tofu no pano limpo, ponha uma panela pesada em cima e espere 15 minutos. Sai bastante água.",
        "tofu",
        { timer: 900, technique: "prensar-tofu" },
      ),
      passo(
        "Enquanto isso, misture o shoyu, a água, o açúcar e o vinagre. Rale o gengibre, pique o alho e corte o brócolis em buquezinhos pequenos.",
        "shoyu agua acucar-mascavo vinagre-de-vinho gengibre alho brocolis",
      ),
      passo(
        "Seque o tofu, corte em cubos de 2 cm e passe no amido até cobrir todos os lados. Bata para tirar o excesso.",
        "tofu amido-de-milho",
      ),
      passo(
        "Aqueça o óleo em fogo médio-alto por 2 minutos. Espalhe os cubos sem encostar e espere soltarem do fundo antes de virar. Leva uns 8 minutos ao todo.",
        "tofu oleo",
        { cue: "crosta dourada em pelo menos três lados", timer: 480 },
      ),
      passo(
        "Passe o tofu para um prato com papel. Na mesma frigideira, ponha o brócolis e {3 colheres de sopa} de água, tampe e cozinhe por 3 minutos.",
        "brocolis",
        { cue: "verde-vivo e firme", timer: 180 },
      ),
      passo("Tire o brócolis e espere a água secar.", "", { cue: "frigideira seca" }),
      passo(
        "Ponha o alho e o gengibre e mexa por 30 segundos. Despeje o molho e ferva por 1 minuto, até ficar grosso e brilhante.",
        "shoyu agua acucar-mascavo vinagre-de-vinho gengibre alho gergelim",
        { cue: "molho brilhante que gruda nos cubos", timer: 90 },
      ),
      passo(
        "Volte o tofu e o brócolis, envolva no molho e desligue. Espalhe o gergelim e sirva logo, antes de a crosta amolecer.",
        "tofu brocolis gergelim",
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
      passo("Cozinhe a massa em água salgada. Guarde {1 xícara} da água.", "macarrao-curto", {
        cue: "al dente: fiozinho firme no centro",
        timer: 540,
        technique: "massa-al-dente",
      }),
      passo(
        "Pulse castanha, alho e queijo. Junte manjericão e azeite aos poucos.",
        "castanha-de-caju alho parmesao manjericao azeite limao sal",
        { technique: "pesto-verde", mistake: "Folha molhada: o pesto fica aguado e escuro." },
      ),
      passo("Fora do fogo, misture massa, pesto e um pouco da água."),
    ],
    beginner: [
      passo(
        "Separe as folhas do manjericão, lave e seque muito bem, com pano ou centrífuga. Folha molhada deixa o pesto aguado e escuro.",
        "manjericao",
      ),
      passo(
        "Ponha {4 litros} de água para ferver na panela grande. Quando ferver com bolhas grandes, junte {1 colher de sopa} de sal.",
        "",
        { cue: "bolhas grandes que não param" },
      ),
      passo(
        "Ponha a massa e mexa no primeiro minuto. Cozinhe 1 minuto a menos que o tempo do pacote: se ele diz 10, conte 9.",
        "macarrao-curto",
        {
          cue: "macia por fora, com um fiozinho firme no centro",
          timer: 540,
          technique: "massa-al-dente",
        },
      ),
      passo(
        "Enquanto cozinha, bata no liquidificador, em toques curtos, a castanha, o alho e o parmesão. Junte o manjericão, o limão, o sal e metade do azeite. Bata de novo em toques curtos, raspe as laterais e junte o resto do azeite aos poucos.",
        "castanha-de-caju alho parmesao manjericao azeite limao sal",
        { technique: "pesto-verde", mistake: "Folha molhada: o pesto fica aguado e escuro." },
      ),
      passo("Prove o pesto. Ele deve ficar um pouco granulado, não uma pasta lisa.", "", {
        cue: "verde-vivo, com pedacinhos",
      }),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Devolva a massa à panela com o fogo desligado. Junte o pesto e {4 colheres de sopa} da água guardada e mexa até ficar cremoso. Se secar, ponha mais água.",
        "macarrao-curto",
      ),
      passo("Sirva na hora. O pesto não vai ao fogo: o calor escurece a folha e tira o perfume."),
    ],
    plating: "Folhas pequenas e lascas de parmesão por cima.",
    leftovers: "Fria, é salada de macarrão.",
    storage: "Pesto: 5 dias na geladeira, coberto de azeite; congela em forminha de gelo.",
    pairings: [{ kind: "side", recipe: "bruschetta-tomate" }],
  }),
];
