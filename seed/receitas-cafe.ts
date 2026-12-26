import { passo, receita } from "./escrita";

/** Café da manhã. */
export const CAFE = [
  receita({
    slug: "tapioca-coalho-mel",
    title: "Tapioca de queijo coalho com mel",
    subtitle: "Doce e salgada, com orégano na medida",
    tier: "simple_special",
    origin: "Nordeste do Brasil",
    whyGood: "O queijo é dourado antes de rechear: ganha casquinha e não solta água na tapioca.",
    meals: ["breakfast", "snack"],
    cuisine: "nordestina",
    difficulty: 1,
    activeMin: 12,
    totalMin: 12,
    servings: 2,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente", "Peneira", "Espátula"],
    imageAlt: "Tapioca branca dobrada ao meio, com queijo coalho dourado aparecendo e um fio de mel por cima.",
    groups: {
      Massa: `
        goma-de-tapioca; 8 cs; E base; hidratada, peneirada
        sal; pitada; O seasoning`,
      Recheio: `
        queijo-coalho; 120 g; E protein; em fatias de 1 cm
        mel; 1 cs; I sweetener
        oregano; pitada; O seasoning`,
    },
    seasonings: [
      ["mel", "Mel", "O doce equilibra o sal do queijo. Um fio basta: ele não pode escorrer para fora."],
      ["oregano", "Orégano", "Dá um aroma herbal que deixa o conjunto menos doce."],
      ["+", "Pimenta-do-reino", "Quer um toque a mais? Moída na hora sobre o mel."],
    ],
    variations: [
      "De coco: troque o recheio por coco ralado e leite condensado.",
      "De banana: fatias de banana com canela junto do queijo.",
      "De tomate: tomate em cubos e manjericão no lugar do mel.",
    ],
    steps: [
      passo("Doure o queijo coalho na frigideira seca, 2 min de cada lado. Reserve.", "queijo-coalho", {
        cue: "casquinha dourada e o queijo solta sozinho do fundo",
        timer: 120,
      }),
      passo(
        "Com a frigideira limpa em fogo baixo, espalhe 4 colheres de goma em disco. Espere unir.",
        "goma-de-tapioca sal",
        {
          cue: "os grãos viram um disco que desliza quando você balança a frigideira",
          timer: 90,
          technique: "goma-tapioca",
          mistake: "Fogo alto: a tapioca endurece e quebra ao dobrar.",
        },
      ),
      passo("Vire, recheie metade com queijo, mel e orégano, dobre. Repita.", "queijo-coalho mel oregano", {
        cue: "a tapioca dobra sem rachar",
        timer: 30,
      }),
    ],
    beginner: [
      passo(
        "Corte o queijo em fatias de 1 cm e seque com papel. Peneire a goma numa tigela com o sal, apertando os grumos com a colher.",
        "queijo-coalho goma-de-tapioca sal",
      ),
      passo(
        "Aqueça a frigideira em fogo médio por 1 minuto, sem óleo. Deite as fatias de queijo e não mexa por 2 minutos. Vire com a espátula e doure mais 2. Passe para um prato.",
        "queijo-coalho",
        { cue: "casquinha dourada e o queijo solta sozinho do fundo", timer: 120 },
      ),
      passo(
        "Desligue o fogo, limpe a frigideira com papel-toalha e espere 1 minuto. Se ela estiver quente demais, a goma pula e não une.",
      ),
      passo(
        "Volte ao fogo baixo. Espalhe metade da goma na frigideira, cobrindo o fundo com uma camada de 3 mm, e alise de leve com as costas da colher. Não mexa por 1 a 2 minutos.",
        "goma-de-tapioca sal",
        {
          cue: "os grãos viram um disco que desliza quando você balança a frigideira",
          timer: 90,
          technique: "goma-tapioca",
          mistake: "Fogo alto: a tapioca endurece e quebra ao dobrar.",
        },
      ),
      passo("Balance a frigideira: se o disco deslizar, vire com a espátula e espere 30 segundos.", "goma-de-tapioca", {
        cue: "a tapioca dobra sem rachar",
        timer: 30,
      }),
      passo(
        "Ponha metade do queijo num dos lados, regue com metade do mel, polvilhe orégano e dobre. Passe para o prato.",
        "queijo-coalho mel oregano",
      ),
      passo(
        "Repita com o resto da goma e do recheio. Sirva quente, porque fria a tapioca endurece.",
        "goma-de-tapioca queijo-coalho mel oregano",
      ),
    ],
    plating: "Corte em dois triângulos e apoie um no outro, com o queijo aparecendo.",
    leftovers: "Tapioca endurece quando esfria. Faça só o que vai comer.",
    storage: "A goma crua dura uma semana na geladeira, em pote fechado.",
    pairings: [
      { kind: "drink", text: "Café coado" },
      { kind: "side", text: "Mamão com limão" },
    ],
  }),
  receita({
    slug: "crepioca-frango-requeijao",
    title: "Crepioca de frango com requeijão",
    subtitle: "Ovo e tapioca numa massa só",
    tier: "simple_special",
    origin: "Criação brasileira",
    whyGood: "Dois ingredientes viram uma massa macia que não quebra, e aproveita o frango de ontem.",
    meals: ["breakfast", "snack", "supper"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 12,
    totalMin: 12,
    servings: 1,
    cost: 1,
    moods: ["quick", "light"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente de 20 cm", "Tigela e garfo", "Espátula"],
    imageAlt: "Crepioca dourada dobrada, com recheio cremoso de frango desfiado e cebolinha.",
    groups: {
      Massa: `
        ovo; 2 un; E protein
        goma-de-tapioca; 2 cs; E base
        sal; pitada; I seasoning`,
      Recheio: `
        frango-cozido; 80 g; E protein; desfiado
        requeijao; 2 cs; I fat
        cebolinha; 1 cs; O garnish; picada
        oleo; 1 cc; I fat`,
    },
    seasonings: [
      ["cebolinha", "Cebolinha", "Corta a gordura do requeijão e dá cor."],
      ["sal", "Sal", "Pouco: o requeijão já é salgado."],
      ["+", "Páprica defumada", "Quer um toque a mais? Meia colher de chá no frango lembra churrasco."],
    ],
    variations: [
      "Vegetariana: troque o frango por cogumelos dourados.",
      "De queijo e tomate: muçarela, tomate e orégano.",
      "Doce: massa sem cebolinha, recheio de banana com canela.",
    ],
    steps: [
      passo("Misture o frango com o requeijão e a cebolinha.", "frango-cozido requeijao cebolinha"),
      passo("Bata os ovos com a goma e o sal até ficar liso.", "ovo goma-de-tapioca sal", {
        mistake: "Deixar a massa parada: a goma desce. Mexa de novo antes de despejar.",
      }),
      passo("Fogo médio-baixo, frigideira untada. Despeje e cozinhe até firmar, 2 min.", "oleo", {
        cue: "bordas soltas e o centro quase sem líquido",
        timer: 120,
        technique: "omelete-dobra",
      }),
      passo("Vire, recheie metade, dobre e sirva.", "", {
        cue: "manchinhas douradas embaixo e recheio quente",
        timer: 60,
      }),
    ],
    beginner: [
      passo(
        "Desfie o frango com dois garfos, um segurando e o outro puxando. Se ele estiver gelado, aqueça 40 segundos no micro-ondas. Pique a cebolinha.",
        "frango-cozido cebolinha",
      ),
      passo(
        "Numa tigela, misture o frango, o requeijão e a cebolinha até ficar cremoso. Prove: o requeijão já tem sal.",
        "frango-cozido requeijao cebolinha",
      ),
      passo(
        "Quebre os ovos em outra tigela. Junte a goma e o sal e bata com o garfo por 30 segundos, até sumirem as bolinhas brancas.",
        "ovo goma-de-tapioca sal",
        { mistake: "Deixar a massa parada: a goma desce. Mexa de novo antes de despejar." },
      ),
      passo(
        "Espalhe o óleo na frigideira com um papel e aqueça em fogo médio-baixo por 1 minuto. Mexa a massa de novo, despeje e gire a frigideira para cobrir o fundo. Espere 2 minutos.",
        "oleo",
        { cue: "bordas soltas e o centro quase sem líquido", timer: 120, technique: "omelete-dobra" },
      ),
      passo("Solte as bordas com a espátula. Quando o disco se mexer inteiro, vire e cozinhe mais 1 minuto.", "", {
        cue: "manchinhas douradas dos dois lados",
        timer: 60,
      }),
      passo(
        "Espalhe o recheio em metade do disco, dobre a outra metade por cima e espere 30 segundos para esquentar. Escorregue para o prato e sirva.",
        "",
        { cue: "recheio quente no centro", timer: 30 },
      ),
    ],
    plating: "Sirva dobrada, com a cebolinha restante por cima e folhas verdes ao lado.",
    leftovers: "Guarde só o recheio: ele vira sanduíche ou entra numa massa.",
    storage: "Recheio na geladeira por até 2 dias, em pote fechado.",
    safety: "Cozinhe o ovo até firmar e aqueça o frango até sair vapor do centro.",
    pairings: [{ kind: "drink", text: "Suco de laranja ou café com leite" }],
  }),
  receita({
    slug: "pao-de-queijo",
    title: "Pão de queijo mineiro",
    subtitle: "Casquinha fina e miolo puxento",
    tier: "classic",
    origin: "Minas Gerais",
    whyGood: "Escaldar o polvilho com leite e óleo fervendo é o que deixa o miolo elástico, e não farinhento.",
    meals: ["breakfast", "snack"],
    cuisine: "mineira",
    difficulty: 2,
    activeMin: 25,
    totalMin: 55,
    servings: 8,
    cost: 2,
    moods: ["comfort", "meal_prep"],
    equipment: ["oven", "stove"],
    utensils: ["Tigela grande", "Panela pequena", "Assadeira", "Colher de pau"],
    imageAlt: "Cesta com pães de queijo dourados e rachadinhos, um deles aberto mostrando o miolo elástico.",
    groups: {
      Massa: `
        polvilho-azedo; 500 g; E base
        leite; 200 ml; E liquid
        oleo; 100 ml; E fat
        sal; 2 cc; I seasoning
        ovo; 2 un; E binder; em temperatura ambiente
        queijo-meia-cura; 300 g; E protein; ralado grosso`,
    },
    seasonings: [
      [
        "queijo-meia-cura",
        "Queijo meia cura",
        "É o tempero da receita. Quanto mais curado, mais sabor; prove antes do sal.",
      ],
      ["sal", "Sal no leite", "Dissolve no líquido quente e se espalha por igual."],
      ["+", "Parmesão", "Quer um toque a mais? Troque 50 g do meia cura por parmesão."],
    ],
    variations: [
      "Recheado: um cubo de requeijão firme ou goiabada no meio da bolinha.",
      "Com ervas: 2 colheres de sopa de alecrim ou cebolinha picados.",
      "Na airfryer: 180 °C por 12 a 15 minutos, sem encostar um no outro.",
      "Waffle de pão de queijo: asse a massa na máquina de waffle.",
    ],
    steps: [
      passo("Ferva o leite com o óleo e o sal. Forno a 200 °C.", "leite oleo sal", {
        cue: "fervura forte, com o leite subindo",
        warning: "O leite sobe rápido: não saia de perto.",
      }),
      passo("Escalde o polvilho com o líquido fervendo. Misture e espere amornar, 10 min.", "polvilho-azedo", {
        timer: 600,
        technique: "escaldar-polvilho",
        mistake: "Pôr o ovo com a massa quente: ele cozinha e vira pedacinho.",
      }),
      passo("Junte os ovos, um por vez, e amasse até alisar. Incorpore o queijo.", "ovo queijo-meia-cura"),
      passo("Faça bolinhas de 40 g com as mãos untadas. Deixe espaço entre elas."),
      passo("Asse a 200 °C por 20 a 25 min.", "", { cue: "crescidos, rachadinhos e dourados embaixo", timer: 1320 }),
    ],
    beginner: [
      passo(
        "Ligue o forno a 200 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Rale o queijo no ralo grosso. Tire os ovos da geladeira. Unte a assadeira com um fio de óleo.",
        "queijo-meia-cura ovo",
      ),
      passo(
        "Ponha o leite, o óleo e o sal na panela pequena, em fogo médio. Fique por perto e espere ferver de verdade, com o líquido subindo. Desligue.",
        "leite oleo sal",
        { cue: "fervura forte, com o leite subindo", warning: "O leite sobe rápido: não saia de perto." },
      ),
      passo(
        "Ponha o polvilho na tigela grande. Despeje o líquido fervendo aos poucos, mexendo com a colher de pau. Fica uma farofa úmida e empelotada: é assim mesmo. Espere 10 minutos.",
        "polvilho-azedo",
        {
          timer: 600,
          technique: "escaldar-polvilho",
          mistake: "Pôr o ovo com a massa quente: ele cozinha e vira pedacinho.",
        },
      ),
      passo("Encoste a mão na massa: ela deve estar morna, não quente. Desfaça os pedaços maiores com os dedos."),
      passo(
        "Junte um ovo e amasse com a mão até ele sumir. No começo escorrega, depois une. Repita com o outro.",
        "ovo",
      ),
      passo(
        "Junte o queijo e amasse por 3 minutos. A massa fica macia e gruda um pouco. Se estiver rachando, pingue leite, uma colher por vez. Se estiver mole demais, polvilhe mais polvilho.",
        "queijo-meia-cura",
      ),
      passo(
        "Unte as mãos com óleo e enrole bolinhas do tamanho de uma bola de pingue-pongue. Saem umas {28 bolinhas}. Deixe dois dedos de distância entre elas.",
      ),
      passo(
        "Leve ao forno já quente por 20 a 25 minutos. Não abra a porta nos primeiros 15, para não murchar. Se não couberem todas, asse em duas vezes.",
        "",
        { cue: "crescidos, rachadinhos e dourados embaixo", timer: 1320 },
      ),
      passo(
        "Tire com uma luva e espere 5 minutos. Coma morno. As bolinhas cruas que sobrarem podem ir ao congelador e do congelador direto para o forno.",
        "",
        { timer: 300 },
      ),
    ],
    plating: "Numa cesta forrada com pano, assim que saírem do forno.",
    leftovers: "Reaqueça 4 minutos na airfryer a 160 °C. No micro-ondas fica borrachudo.",
    storage: "Congele as bolinhas cruas por até 3 meses e asse direto do congelador, 5 minutos a mais.",
    safety: "Não prove a massa crua, por causa do ovo.",
    pairings: [
      { kind: "drink", text: "Café coado na hora" },
      { kind: "side", text: "Goiabada ou doce de leite" },
    ],
  }),
  receita({
    slug: "cuscuz-nordestino",
    title: "Cuscuz nordestino com ovo e queijo coalho",
    subtitle: "Fofinho, no vapor, com manteiga derretendo",
    tier: "simple_special",
    origin: "Nordeste do Brasil",
    whyGood: "O descanso de 10 minutos hidrata o flocão por dentro: cuscuz úmido, sem gosto de farinha.",
    meals: ["breakfast", "snack", "dinner"],
    cuisine: "nordestina",
    difficulty: 1,
    activeMin: 15,
    totalMin: 30,
    servings: 2,
    cost: 1,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Cuscuzeira (ou panela com peneira de metal e tampa)", "Frigideira", "Tigela"],
    imageAlt: "Cuscuz amarelo desenformado, com ovo frito de gema mole, cubos de queijo coalho e cebolinha.",
    groups: {
      Cuscuz: `
        flocao-de-milho; 1.5 xic; E base
        agua; 180 ml; E liquid
        sal; 0.5 cc; I seasoning
        manteiga; 1 cs; I fat`,
      "Para acompanhar": `
        ovo; 2 un; I protein
        queijo-coalho; 120 g; I protein; em cubos
        cebolinha; 1 cs; O garnish; picada`,
    },
    seasonings: [
      ["manteiga", "Manteiga no cuscuz quente", "Entra assim que sai do vapor, derrete e deixa os grãos soltos."],
      ["sal", "Sal na água", "Vai dissolvido na água, senão fica em pontos."],
      ["+", "Manteiga de garrafa", "Quer um toque a mais? Troque a manteiga comum por ela."],
    ],
    variations: [
      "Vegano: sem manteiga, com tomate, cebola e coentro refogados no azeite.",
      "Com carne-seca desfiada e cebola roxa.",
      "Doce: leite de coco, açúcar e coco ralado sobre o cuscuz quente.",
      "No micro-ondas: em tigela tampada, 3 minutos em potência alta.",
    ],
    steps: [
      passo("Misture flocão e sal, regue com a água aos poucos e descanse 10 min.", "flocao-de-milho sal agua", {
        timer: 600,
        technique: "hidratar-flocao",
      }),
      passo("Cozinhe no vapor, sem apertar, por 10 min depois que a água ferver.", "", {
        cue: "cheiro de milho cozido e massa firme, que solta da lateral",
        timer: 600,
        warning: "Abra a tampa para o lado oposto ao rosto: o vapor queima.",
      }),
      passo("Doure o queijo e frite os ovos.", "queijo-coalho ovo", {
        cue: "queijo com crosta dourada, clara firme e branca",
        timer: 240,
      }),
      passo("Desenforme, passe a manteiga e sirva com o queijo, os ovos e a cebolinha.", "manteiga cebolinha"),
    ],
    beginner: [
      passo(
        "Na tigela, misture o flocão com o sal. Regue com a água em três vezes, soltando os grumos com os dedos. Espere 10 minutos.",
        "flocao-de-milho sal agua",
        { timer: 600, technique: "hidratar-flocao" },
      ),
      passo(
        "Teste a massa: aperte um punhado na mão. Ele deve ficar junto e desmanchar ao toque. Se estiver seco e solto, pingue mais água, uma colher por vez.",
      ),
      passo(
        "Ponha dois dedos de água na parte de baixo da cuscuzeira, sem encostar no cesto. Na panela comum, use uma peneira de metal apoiada na borda.",
      ),
      passo(
        "Encha o cesto com a massa, sem apertar, e tampe. Leve ao fogo médio. Quando começar a sair vapor, conte 10 minutos.",
        "",
        {
          cue: "cheiro de milho cozido e massa firme, que solta da lateral",
          timer: 600,
          warning: "Abra a tampa para o lado oposto ao rosto: o vapor queima.",
        },
      ),
      passo("Enquanto isso, corte o queijo em cubos e pique a cebolinha.", "queijo-coalho cebolinha"),
      passo(
        "Aqueça a frigideira em fogo médio, sem óleo. Doure os cubos de queijo por uns 2 minutos de cada lado e passe para um prato.",
        "queijo-coalho",
        { cue: "queijo com crosta dourada", timer: 240 },
      ),
      passo(
        "Na mesma frigideira, derreta uma pontinha da manteiga e quebre os ovos. Deixe em fogo médio-baixo por 3 minutos. Para firmar a gema, tampe no último minuto.",
        "ovo manteiga",
        { cue: "clara toda branca e firme", timer: 180 },
      ),
      passo(
        "Desligue, tire o cesto com um pano e vire o cuscuz num prato. Espalhe o resto da manteiga por cima e espere derreter.",
        "manteiga cebolinha",
      ),
      passo("Arrume o queijo e os ovos ao lado, espalhe a cebolinha e sirva quente.", "queijo-coalho ovo cebolinha"),
    ],
    plating: "Desenforme inteiro no prato e deixe a gema escorrer por cima.",
    leftovers: "Esfarele na frigideira com manteiga e ovo: vira farofa de cuscuz.",
    storage: "Geladeira por até 3 dias. Reaqueça no vapor ou com um pouco de água no micro-ondas.",
    safety: "Gestantes, idosos e pessoas com imunidade baixa devem comer o ovo com a gema firme.",
    pairings: [{ kind: "drink", text: "Café com leite" }],
  }),
  receita({
    slug: "mingau-aveia-banana",
    title: "Mingau de aveia com banana caramelada",
    subtitle: "Cremoso, com canela e crocante de castanha",
    tier: "simple_special",
    whyGood: "A banana dourada na manteiga adoça o mingau quase sozinha.",
    meals: ["breakfast", "supper"],
    difficulty: 1,
    activeMin: 12,
    totalMin: 12,
    servings: 2,
    cost: 1,
    moods: ["comfort", "quick"],
    equipment: ["stove"],
    utensils: ["Panela média", "Frigideira", "Colher de pau"],
    imageAlt: "Tigela de mingau de aveia com rodelas de banana douradas, canela e castanhas picadas.",
    groups: {
      Mingau: `
        aveia-em-flocos; 80 g; E base
        leite; 500 ml; E liquid
        sal; pitada; I seasoning
        canela; 0.5 cc; I seasoning`,
      Cobertura: `
        banana; 2 un; E base; em rodelas grossas
        manteiga; 1 cs; I fat
        acucar-mascavo; 1 cs; I sweetener
        castanha-de-caju; 20 g; O garnish; picada`,
    },
    seasonings: [
      ["sal", "Pitada de sal", "Realça o doce da banana e tira o gosto chapado da aveia."],
      ["canela", "Canela", "Cozida junto com o leite, perfuma o mingau todo."],
      ["+", "Cardamomo", "Quer um toque a mais? Uma pitada com a canela."],
    ],
    variations: [
      "Vegano: bebida de aveia no lugar do leite e óleo de coco no lugar da manteiga.",
      "De maçã: cubos de maçã dourados no lugar da banana.",
      "De cacau: 1 colher de sopa de cacau no leite.",
      "Salgado: sem açúcar, com ovo mole e cebolinha.",
    ],
    steps: [
      passo(
        "Cozinhe a aveia com leite, sal e canela em fogo médio-baixo, 6 a 8 min.",
        "aveia-em-flocos leite sal canela",
        { cue: "a colher deixa um rastro que fecha devagar", timer: 420 },
      ),
      passo("Derreta a manteiga com o açúcar e doure a banana, 1 a 2 min por lado.", "manteiga acucar-mascavo banana", {
        cue: "banana com bordas douradas e calda brilhante",
        timer: 90,
        technique: "caramelo",
        warning: "Calda de açúcar queima a pele: não encoste nem prove quente.",
      }),
      passo("Sirva o mingau com a banana, a calda e a castanha.", "castanha-de-caju"),
    ],
    beginner: [
      passo(
        "Pique a castanha. Deixe para descascar a banana só na hora de dourar, porque ela escurece.",
        "castanha-de-caju",
      ),
      passo(
        "Com o fogo desligado, misture na panela a aveia, o leite, o sal e a canela. Leve ao fogo médio-baixo e mexa sempre, raspando o fundo, de 6 a 8 minutos.",
        "aveia-em-flocos leite sal canela",
        { cue: "a colher abre um caminho que fecha devagar", timer: 420 },
      ),
      passo(
        "Desligue quando o mingau estiver um pouco mais mole do que você gosta, porque ele engrossa parado. Tampe.",
        "",
        { cue: "cremoso, caindo da colher em gotas grossas" },
      ),
      passo("Descasque as bananas e corte em rodelas de 1 cm.", "banana"),
      passo(
        "Na frigideira, em fogo médio, derreta a manteiga com o açúcar. Quando borbulhar, deite as rodelas lado a lado e não mexa por 1 minuto. Vire uma a uma com duas colheres e doure mais 1 minuto.",
        "manteiga acucar-mascavo banana",
        {
          cue: "banana com bordas douradas e calda brilhante",
          timer: 90,
          technique: "caramelo",
          warning: "Calda de açúcar queima a pele: não encoste nem prove quente.",
        },
      ),
      passo(
        "Divida o mingau em {2 tigelas}. Ponha a banana por cima, regue com a calda, espalhe a castanha e sirva quente.",
        "castanha-de-caju",
      ),
    ],
    plating: "Tigela funda, banana em leque e a calda por último.",
    leftovers: "Engrossa ao esfriar: reaqueça com um pouco de leite.",
    storage: "Mingau na geladeira por até 3 dias. A banana é melhor na hora.",
    pairings: [{ kind: "drink", text: "Café preto" }],
  }),
  receita({
    slug: "aveia-gelada-morango",
    title: "Aveia gelada com iogurte e morango",
    subtitle: "Monta à noite, come de manhã",
    tier: "simple_special",
    whyGood: "A aveia amolece no iogurte durante a noite: café da manhã pronto sem ligar o fogão.",
    meals: ["breakfast", "snack"],
    difficulty: 1,
    activeMin: 8,
    totalMin: 368,
    servings: 2,
    cost: 2,
    moods: ["light", "meal_prep"],
    equipment: [],
    utensils: ["2 potes com tampa", "Tigela", "Garfo"],
    imageAlt: "Pote de vidro com camadas de aveia cremosa e morangos amassados, com morango fresco no topo.",
    groups: {
      Creme: `
        aveia-em-flocos; 80 g; E base
        iogurte-natural; 170 g; E acid
        leite; 150 ml; E liquid
        chia; 1 cs; I binder
        mel; 1 cs; I sweetener`,
      Frutas: `
        morango; 200 g; E base
        limao; 1 cc=5; I acid; só o suco`,
    },
    seasonings: [
      ["limao", "Limão no morango", "Solta o suco da fruta e deixa o sabor mais vivo."],
      ["mel", "Mel", "Adoça sem formar cristais no creme frio."],
      ["+", "Baunilha", "Quer um toque a mais? Meia colher de chá no creme."],
    ],
    variations: [
      "De manga com coco: manga em cubos e leite de coco no lugar do leite.",
      "De banana com pasta de amendoim.",
      "De cacau: 1 colher de sopa de cacau no creme.",
    ],
    steps: [
      passo("Misture aveia, iogurte, leite, chia e mel.", "aveia-em-flocos iogurte-natural leite chia mel", {
        technique: "hidratar-chia",
      }),
      passo("Amasse metade dos morangos com o limão.", "morango limao"),
      passo("Monte em camadas, tampe e deixe 6 h na geladeira.", "", { timer: 21600 }),
      passo("Mexa, ajuste com leite e sirva com o morango fresco.", "morango"),
    ],
    beginner: [
      passo(
        "Na tigela, misture a aveia, o iogurte, o leite, a chia e o mel até não ver aveia seca. Fica líquido mesmo: a aveia e a chia engrossam na geladeira.",
        "aveia-em-flocos iogurte-natural leite chia mel",
        { technique: "hidratar-chia" },
      ),
      passo(
        "Espere 5 minutos e mexa de novo. A chia gruda uma na outra no começo, e essa segunda mexida desfaz os grumos.",
        "",
        { timer: 300 },
      ),
      passo("Lave os morangos ainda com as folhas, para não encharcar. Seque e só depois tire as folhas.", "morango"),
      passo(
        "Corte metade dos morangos em pedaços e amasse com o garfo e o limão. Fatie o resto e guarde num potinho na geladeira para a hora de servir.",
        "morango limao",
      ),
      passo(
        "Em {2 potes}, faça camadas: um pouco de creme, um pouco de morango amassado, e repita. Tampe e leve à geladeira por pelo menos 6 horas, ou a noite toda.",
        "",
        { timer: 21600 },
      ),
      passo("Mexa antes de comer. Se ficou grosso demais, junte um gole de leite.", "morango"),
      passo("Cubra com as fatias de morango guardadas e coma gelado.", "morango"),
    ],
    plating: "No próprio pote de vidro, com as camadas aparecendo.",
    leftovers: "Vira base de vitamina: bata com mais leite.",
    storage: "Geladeira por até 3 dias, com o morango fresco só na hora.",
    pairings: [{ kind: "drink", text: "Chá gelado ou café" }],
  }),
  receita({
    slug: "omelete-de-queijo",
    title: "Omelete macia de queijo e tomate",
    subtitle: "Dourada por fora, cremosa por dentro",
    tier: "classic",
    origin: "Clássico francês, à moda de casa",
    whyGood: "Puxar as bordas para o centro cria camadas macias em vez de uma panqueca de ovo.",
    meals: ["breakfast", "dinner", "supper"],
    cuisine: "francesa",
    difficulty: 1,
    activeMin: 10,
    totalMin: 10,
    servings: 1,
    cost: 1,
    moods: ["quick", "light"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente de 20 cm", "Espátula de silicone", "Tigela e garfo"],
    imageAlt: "Omelete amarela dobrada, com queijo derretido saindo e tomate em cubos.",
    groups: {
      Omelete: `
        ovo; 3 un; E protein
        sal; pitada; I seasoning
        manteiga; 2 cc; I fat`,
      Recheio: `
        mucarela; 40 g; E fat; ralada
        tomate; 0.5 un; I base; sem semente, em cubos
        salsinha; 1 cs; O garnish; picada
        pimenta-do-reino; gosto; O seasoning`,
    },
    seasonings: [
      ["sal", "Sal nos ovos", "Batido junto, tempera por igual e segura a maciez."],
      ["salsinha", "Salsinha", "Frescor que equilibra o queijo."],
      ["+", "Noz-moscada", "Quer um toque a mais? Uma pitada ralada na hora combina com ovo e queijo."],
    ],
    variations: [
      "De cogumelos dourados com tomilho.",
      "De presunto e queijo prato.",
      "De espinafre com ricota.",
      "Aberta, de legumes: abobrinha e pimentão refogados antes.",
    ],
    steps: [
      passo("Bata os ovos com o sal.", "ovo sal"),
      passo("Manteiga em fogo médio. Despeje os ovos e puxe as bordas para o centro.", "manteiga", {
        cue: "embaixo firme, em cima ainda brilhante e úmido",
        timer: 60,
        technique: "omelete-dobra",
        mistake: "Deixar secar em cima: com o recheio ela passa do ponto.",
      }),
      passo("Fogo baixo, recheie metade, tampe 1 min e dobre.", "mucarela tomate", {
        cue: "queijo começando a escorrer",
        timer: 60,
      }),
      passo("Deslize para o prato e finalize com salsinha e pimenta.", "salsinha pimenta-do-reino"),
    ],
    beginner: [
      passo(
        "Rale o queijo. Corte o tomate, tire as sementes com a colher e pique em cubinhos. Pique a salsinha. Deixe tudo ao lado do fogão, porque a omelete leva 3 minutos.",
        "mucarela tomate salsinha",
      ),
      passo(
        "Quebre os ovos numa tigela, junte o sal e bata com o garfo por 30 segundos, só até misturar. Não precisa fazer espuma.",
        "ovo sal",
      ),
      passo(
        "Derreta a manteiga na frigideira em fogo médio e gire para cobrir o fundo. Quando ela espumar, despeje os ovos.",
        "manteiga ovo",
        { cue: "a manteiga espuma sem escurecer" },
      ),
      passo(
        "Com a espátula, puxe as bordas para o meio e incline a frigideira, para o ovo líquido correr para o lugar vazio. Repita por cerca de 1 minuto, em toda a volta.",
        "",
        {
          cue: "embaixo firme, em cima ainda brilhante e úmido",
          timer: 60,
          technique: "omelete-dobra",
          mistake: "Deixar secar em cima: com o recheio ela passa do ponto.",
        },
      ),
      passo(
        "Baixe o fogo. Espalhe o queijo e o tomate em metade da omelete e tampe por 1 minuto, só até o queijo amolecer.",
        "mucarela tomate",
        { cue: "queijo começando a escorrer", timer: 60 },
      ),
      passo("Solte a metade vazia com a espátula e dobre por cima do recheio.", "", {
        cue: "dourada de leve por baixo",
      }),
      passo(
        "Encoste a borda da frigideira no prato e deixe a omelete escorregar. Finalize com a salsinha e a pimenta e coma na hora.",
        "salsinha pimenta-do-reino",
      ),
    ],
    plating: "Dobrada, com uma salada de folhas do lado.",
    leftovers: "Fria, em tiras, vai bem no arroz frito.",
    storage: "Geladeira por até 2 dias.",
    safety: "Gestantes, idosos e pessoas com imunidade baixa devem cozinhar até o ovo ficar todo firme.",
    pairings: [
      { kind: "side", text: "Salada de folhas ou pão francês" },
      { kind: "drink", text: "Suco de laranja" },
    ],
  }),
  receita({
    slug: "torrada-abacate-ovo",
    title: "Torrada de abacate com ovo",
    subtitle: "Com limão e flocos de pimenta",
    tier: "simple_special",
    whyGood: "Limão e sal no abacate mudam tudo: sem eles é só creme em pão.",
    meals: ["breakfast", "snack"],
    difficulty: 1,
    activeMin: 12,
    totalMin: 12,
    servings: 2,
    cost: 2,
    moods: ["quick", "light"],
    equipment: ["stove"],
    utensils: ["Panela pequena", "Frigideira", "Garfo"],
    imageAlt: "Duas torradas com abacate amassado, ovo de gema cremosa cortado ao meio e gergelim.",
    groups: {
      Torrada: `
        pao-italiano; 4 fatia; E base
        azeite; 1 cs; I fat
        abacate; 200 g; E base; maduro
        limao; 1 cs=15; I acid; só o suco
        sal; 0.25 cc; I seasoning`,
      Cobertura: `
        ovo; 2 un; I protein
        pimenta-calabresa; pitada; O seasoning
        gergelim; 1 cc; O garnish; torrado`,
    },
    seasonings: [
      ["limao", "Limão", "Segura a cor verde e dá acidez à gordura do abacate."],
      ["pimenta-calabresa", "Pimenta calabresa", "Um ardido leve que acorda o creme."],
      ["+", "Alho esfregado no pão", "Quer um toque a mais? Meio dente na torrada ainda quente."],
    ],
    variations: [
      "Vegana: tomate e manjericão no lugar do ovo.",
      "Com queijo: lascas de parmesão ou minas frescal.",
      "Com salmão defumado e endro.",
    ],
    steps: [
      passo("Cozinhe os ovos por 7 min em água fervente. Esfrie em água gelada.", "ovo", {
        cue: "clara firme e gema cremosa, no tempo contado",
        timer: 420,
        technique: "ovo-cozido",
      }),
      passo("Toste o pão com azeite, 2 min por lado.", "pao-italiano azeite", {
        cue: "dourado e firme, mas macio no centro",
        timer: 120,
      }),
      passo("Amasse o abacate com limão e sal.", "abacate limao sal", { technique: "abacate-ponto" }),
      passo("Monte com o ovo, a pimenta e o gergelim.", "pimenta-calabresa gergelim"),
    ],
    beginner: [
      passo("Prepare uma tigela com água e gelo. Ela para o cozimento do ovo na hora certa."),
      passo(
        "Ferva água suficiente para cobrir os ovos. Baixe um pouco o fogo e, com uma colher, desça os ovos com cuidado até o fundo. Conte 7 minutos.",
        "ovo",
        { cue: "clara firme e gema cremosa, no tempo contado", timer: 420, technique: "ovo-cozido" },
      ),
      passo(
        "Passe os ovos para a água gelada e espere 3 minutos. Bata de leve na mesa, role para rachar a casca e descasque debaixo da torneira.",
        "ovo",
        { timer: 180 },
      ),
      passo(
        "Pincele o azeite dos dois lados do pão. Toste na frigideira em fogo médio, 2 minutos de cada lado, sem mexer.",
        "pao-italiano azeite",
        { cue: "dourado e firme, mas macio no centro", timer: 120 },
      ),
      passo(
        "Corte o abacate ao meio no comprimento, em volta do caroço, e gire as metades. Tire o caroço com uma colher e raspe a polpa para uma tigela.",
        "abacate",
        { warning: "Não tente tirar o caroço com a ponta da faca." },
      ),
      passo(
        "Junte o limão e o sal ao abacate e amasse com o garfo, deixando alguns pedaços. Prove: se parecer sem graça, falta sal ou limão.",
        "abacate limao sal",
        { technique: "abacate-ponto" },
      ),
      passo(
        "Espalhe o abacate nas torradas. Corte os ovos ao meio, ponha por cima e finalize com a pimenta e o gergelim. Coma na hora, com o pão crocante.",
        "ovo pimenta-calabresa gergelim",
      ),
    ],
    plating: "Ovo cortado na hora, com a gema para cima.",
    leftovers: "O abacate amassado vira molho de salada com mais limão.",
    storage: "Monte na hora. Ovo cozido dura até 5 dias na geladeira, com casca.",
    safety: "Gestantes, idosos e pessoas com imunidade baixa: cozinhe o ovo por 10 minutos.",
    pairings: [{ kind: "drink", text: "Café ou suco verde" }],
  }),
  receita({
    slug: "panqueca-banana-aveia",
    title: "Panqueca de banana e aveia",
    subtitle: "Três ingredientes, sem farinha de trigo e sem açúcar",
    tier: "simple_special",
    whyGood: "A banana madura faz o papel do açúcar e da liga ao mesmo tempo.",
    meals: ["breakfast", "snack"],
    difficulty: 1,
    activeMin: 15,
    totalMin: 20,
    servings: 2,
    cost: 1,
    moods: ["quick", "light"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente", "Tigela", "Garfo"],
    imageAlt: "Panquequinhas douradas empilhadas com rodelas de banana e canela.",
    groups: {
      Massa: `
        banana; 2 un; E base; bem maduras
        ovo; 2 un; E binder
        aveia-em-flocos; 60 g; E base
        canela; 0.5 cc; I seasoning
        fermento-quimico; 0.5 cc; I leavening
        sal; pitada; I seasoning
        oleo; 1 cs; I fat; para untar`,
    },
    seasonings: [
      ["canela", "Canela", "Reforça a sensação de doce sem pôr açúcar."],
      ["sal", "Pitada de sal", "Faz a banana parecer mais doce."],
      ["+", "Pasta de amendoim", "Quer um toque a mais? Uma colher por cima, ainda quente."],
    ],
    variations: [
      "Com gotas de chocolate meio amargo.",
      "De maçã: maçã ralada no lugar de uma das bananas.",
      "De cacau: 1 colher de sopa de cacau na massa.",
    ],
    steps: [
      passo(
        "Amasse as bananas, junte os ovos e o resto. Descanse 5 min.",
        "banana ovo aveia-em-flocos canela fermento-quimico sal",
        { timer: 300 },
      ),
      passo("Fogo médio-baixo, untada. Colheradas pequenas, 2 min de um lado e 1 do outro.", "oleo", {
        cue: "bordas firmes e bolhinhas por cima",
        timer: 120,
        technique: "panqueca-bolhas",
        mistake: "Fogo alto: a banana queima por fora e o centro fica cru.",
      }),
    ],
    beginner: [
      passo("Descasque as bananas e amasse com o garfo na tigela, até virar creme.", "banana"),
      passo(
        "Junte os ovos e misture bem. Depois junte a aveia, a canela, o fermento e o sal e mexa até ficar por igual.",
        "ovo aveia-em-flocos canela fermento-quimico sal",
      ),
      passo("Espere 5 minutos. A aveia absorve o líquido e a massa fica mais firme, fácil de virar.", "", {
        timer: 300,
      }),
      passo(
        "Aqueça a frigideira em fogo médio-baixo por 2 minutos e unte com um papel-toalha molhado no óleo.",
        "oleo",
      ),
      passo(
        "Ponha 2 colheres de sopa de massa para cada panqueca, no máximo 3 por vez, com espaço para virar. Espere 2 minutos sem mexer.",
        "oleo",
        {
          cue: "bordas firmes e bolhinhas por cima",
          timer: 120,
          technique: "panqueca-bolhas",
          mistake: "Fogo alto: a banana queima por fora e o centro fica cru.",
        },
      ),
      passo(
        "Quando as bordas firmarem, passe a espátula por baixo e vire. Doure mais 1 minuto. Se quebrar ao virar, espere mais 30 segundos na próxima.",
        "",
        { cue: "dourada dos dois lados e firme no centro", timer: 60 },
      ),
      passo(
        "Repita com o resto da massa, untando de novo a cada vez. Sirva quente, com fruta ou mel, se quiser.",
        "oleo",
      ),
    ],
    plating: "Empilhe e cubra com banana em rodelas.",
    leftovers: "Frias, viram lanche de mão.",
    storage: "Geladeira por até 2 dias. Congela por 2 meses, separadas por papel-manteiga.",
    pairings: [{ kind: "drink", text: "Leite gelado" }],
  }),
  receita({
    slug: "bolo-de-fuba",
    title: "Bolo de fubá cremoso",
    subtitle: "Com uma camada de creme no meio",
    tier: "classic",
    origin: "Interior do Brasil",
    whyGood: "A massa vai bem líquida ao forno e se separa sozinha: o creme do meio é da própria receita.",
    meals: ["breakfast", "snack"],
    cuisine: "caipira",
    difficulty: 1,
    activeMin: 15,
    totalMin: 75,
    servings: 12,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["blender", "oven"],
    utensils: ["Liquidificador", "Forma de 20 × 30 cm", "Peneira"],
    imageAlt: "Fatia de bolo de fubá amarelo com camada cremosa no meio e superfície dourada.",
    groups: {
      Massa: `
        ovo; 4 un; E binder
        leite; 1000 ml; E liquid
        acucar; 2 xic; E sweetener
        fuba; 1.5 xic; E base
        farinha-de-trigo; 3 cs; I base
        manteiga; 2 cs; I fat; derretida
        parmesao; 100 g; I protein; ralado
        fermento-quimico; 1 cs; E leavening
        sal; pitada; I seasoning`,
      "Para a forma": `
        oleo; 1 cs; I fat`,
    },
    seasonings: [
      ["parmesao", "Parmesão", "Não fica salgado: dá corpo ao creme e um fundo de queijo com goiabada."],
      ["sal", "Pitada de sal", "Equilibra o açúcar."],
      ["+", "Erva-doce", "Quer um toque a mais? Uma colher de chá na massa, como no interior."],
    ],
    variations: [
      "Com coco: 100 g de coco ralado na massa.",
      "Com goiabada: cubinhos enfarinhados espalhados na forma.",
      "Sem glúten: troque a farinha por amido de milho.",
    ],
    steps: [
      passo("Forno a 180 °C. Unte a forma.", "oleo"),
      passo("Bata tudo, menos o fermento, por 3 min.", "ovo leite acucar fuba farinha-de-trigo manteiga parmesao sal", {
        timer: 180,
      }),
      passo("Junte o fermento, pulse e despeje na forma.", "fermento-quimico", {
        mistake: "Achar que errou e pôr mais fubá: o creme não se forma.",
      }),
      passo("Asse 50 a 60 min.", "", {
        cue: "topo dourado e firme, balançando de leve no centro",
        timer: 3000,
        technique: "ponto-bolo",
      }),
      passo("Espere amornar 30 min antes de cortar."),
    ],
    beginner: [
      passo(
        "Ligue o forno a 180 °C, com a grade no meio. Espalhe o óleo na forma com um papel, inclusive nos cantos, e polvilhe um pouco de fubá.",
        "oleo",
      ),
      passo(
        "Derreta a manteiga por 20 segundos no micro-ondas. Rale o parmesão, se comprou em pedaço.",
        "manteiga parmesao",
      ),
      passo(
        "Ponha no liquidificador os ovos e o leite primeiro. Junte o açúcar, o fubá, a farinha, a manteiga, o queijo e o sal. Tampe e bata por 3 minutos. Se o copo for pequeno, bata em duas vezes e misture numa tigela.",
        "ovo leite acucar fuba farinha-de-trigo manteiga parmesao sal",
        { timer: 180 },
      ),
      passo(
        "Junte o fermento e dê 3 toques curtos no botão, só para misturar. A massa fica rala como leite grosso. Está certo: é isso que forma a camada de creme.",
        "fermento-quimico",
        { mistake: "Achar que errou e pôr mais fubá: o creme não se forma." },
      ),
      passo(
        "Ponha a forma na grade do forno e despeje a massa ali mesmo, com cuidado: assim não derrama no caminho.",
        "",
        { warning: "Use luva: a grade está quente." },
      ),
      passo("Asse de 50 a 60 minutos, sem abrir a porta nos primeiros 40.", "", {
        cue: "topo dourado e firme, balançando de leve no centro",
        timer: 3000,
        technique: "ponto-bolo",
      }),
      passo(
        "Espete um palito no centro. Ele sai limpo em cima e úmido no meio, por causa do creme. Se a massa ainda estiver líquida em cima, asse mais 5 minutos.",
        "",
        { cue: "topo dourado e firme" },
      ),
      passo("Deixe na forma, fora do forno, por pelo menos 30 minutos. Quente, o creme escorre.", "", { timer: 1800 }),
      passo("Passe uma faca nas laterais, corte em quadrados e tire com uma espátula."),
    ],
    plating: "Quadrados com o corte para cima, mostrando o creme.",
    leftovers: "Aqueça 15 segundos no micro-ondas para o creme voltar.",
    storage: "Geladeira por até 4 dias, coberto.",
    pairings: [{ kind: "drink", text: "Café coado" }],
  }),
];
