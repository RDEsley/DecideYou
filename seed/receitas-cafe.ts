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
      passo(
        "Doure o queijo coalho na frigideira seca, 2 min de cada lado. Reserve.",
        "Aqueça a frigideira em fogo médio, sem óleo. Coloque as fatias de queijo e não mexa por 2 minutos. Vire com a espátula, doure o outro lado e passe para um prato.",
        "queijo-coalho",
        { cue: "casquinha dourada e o queijo solta sozinho do fundo", timer: 120 },
      ),
      passo(
        "Com a frigideira limpa em fogo baixo, espalhe 4 colheres de goma em disco. Espere unir.",
        "Limpe a frigideira com papel e volte ao fogo baixo. Peneire metade da goma direto nela, cobrindo o fundo numa camada de uns 3 mm, e alise com as costas da colher. Não mexa até os grãos se juntarem.",
        "goma-de-tapioca sal",
        {
          cue: "os grãos viram um disco que desliza quando você balança a frigideira",
          timer: 90,
          technique: "goma-tapioca",
          mistake: "Fogo alto: a tapioca endurece e quebra ao dobrar.",
        },
      ),
      passo(
        "Vire, recheie metade com queijo, mel e orégano, dobre. Repita.",
        "Vire o disco e espere 30 segundos. Coloque metade do queijo em um dos lados, o mel e o orégano, e dobre com a espátula. Faça a segunda do mesmo jeito.",
        "queijo-coalho mel oregano",
        { cue: "a tapioca dobra sem rachar", timer: 30 },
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
      passo(
        "Misture o frango com o requeijão e a cebolinha.",
        "Numa tigela, junte o frango desfiado, o requeijão e a cebolinha. Mexa até ficar cremoso. Prove antes de pôr sal.",
        "frango-cozido requeijao cebolinha",
      ),
      passo(
        "Bata os ovos com a goma e o sal até ficar liso.",
        "Em outra tigela, bata os ovos, a goma e o sal com um garfo, uns 30 segundos, até não ver bolinhas brancas.",
        "ovo goma-de-tapioca sal",
        { mistake: "Deixar a massa parada: a goma desce. Mexa de novo antes de despejar." },
      ),
      passo(
        "Fogo médio-baixo, frigideira untada. Despeje e cozinhe até firmar, 2 min.",
        "Passe o óleo na frigideira com um papel e aqueça em fogo médio-baixo. Despeje a massa e gire para cobrir o fundo. Espere a parte de cima perder o brilho de cru.",
        "oleo",
        { cue: "bordas soltas e o centro quase sem líquido", timer: 120, technique: "omelete-dobra" },
      ),
      passo(
        "Vire, recheie metade, dobre e sirva.",
        "Vire com a espátula, cozinhe mais 1 minuto, espalhe o recheio em metade e dobre. Espere 30 segundos para aquecer o frango.",
        "",
        { cue: "manchinhas douradas embaixo e recheio quente", timer: 60 },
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
      passo(
        "Ferva o leite com o óleo e o sal. Forno a 200 °C.",
        "Ligue o forno a 200 °C. Leve o leite, o óleo e o sal ao fogo médio numa panela pequena e espere ferver de verdade.",
        "leite oleo sal",
        { cue: "fervura forte, com o leite subindo", warning: "O leite sobe rápido: não saia de perto." },
      ),
      passo(
        "Escalde o polvilho com o líquido fervendo. Misture e espere amornar, 10 min.",
        "Ponha o polvilho na tigela e despeje o líquido fervendo aos poucos, mexendo com a colher de pau. Vai ficar uma farofa úmida e empelotada: é assim mesmo. Espere 10 minutos.",
        "polvilho-azedo",
        {
          timer: 600,
          technique: "escaldar-polvilho",
          mistake: "Pôr o ovo com a massa quente: ele cozinha e vira pedacinho.",
        },
      ),
      passo(
        "Junte os ovos, um por vez, e amasse até alisar. Incorpore o queijo.",
        "Com a massa morna, junte um ovo e amasse com a mão até sumir. Repita com o outro. Some o queijo e amasse por 3 minutos. Ela gruda um pouco na mão. Se estiver seca e rachando, pingue leite.",
        "ovo queijo-meia-cura",
      ),
      passo(
        "Faça bolinhas de 40 g com as mãos untadas. Deixe espaço entre elas.",
        "Unte as mãos com óleo e enrole bolinhas do tamanho de uma bola de pingue-pongue, umas 28. Distribua na assadeira com dois dedos de distância.",
      ),
      passo(
        "Asse a 200 °C por 20 a 25 min.",
        "Leve ao forno já quente. Não abra nos primeiros 15 minutos, para não murchar.",
        "",
        { cue: "crescidos, rachadinhos e dourados embaixo", timer: 1320 },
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
      passo(
        "Misture flocão e sal, regue com a água aos poucos e descanse 10 min.",
        "Na tigela, misture o flocão com o sal. Molhe com a água em três vezes, soltando com os dedos. Espere 10 minutos. No ponto certo, um punhado apertado na mão fica junto e desmancha ao toque. Se estiver seco, pingue mais água.",
        "flocao-de-milho sal agua",
        { timer: 600, technique: "hidratar-flocao" },
      ),
      passo(
        "Cozinhe no vapor, sem apertar, por 10 min depois que a água ferver.",
        "Ponha água na parte de baixo da cuscuzeira, sem encostar no cesto. Encha o cesto com a massa, sem apertar, tampe e leve ao fogo médio. Conte 10 minutos a partir da hora em que sair vapor.",
        "",
        {
          cue: "cheiro de milho cozido e massa firme, que solta da lateral",
          timer: 600,
          warning: "Abra a tampa para o lado oposto ao rosto: o vapor queima.",
        },
      ),
      passo(
        "Doure o queijo e frite os ovos.",
        "Enquanto isso, doure os cubos de queijo na frigideira seca, uns 2 minutos por lado. Tire, ponha um fio de manteiga e frite os ovos.",
        "queijo-coalho ovo",
        { cue: "queijo com crosta dourada, clara firme e branca", timer: 240 },
      ),
      passo(
        "Desenforme, passe a manteiga e sirva com o queijo, os ovos e a cebolinha.",
        "Vire o cuscuz num prato, espalhe a manteiga por cima e espere derreter. Coloque o ovo e o queijo, e termine com cebolinha.",
        "manteiga cebolinha",
      ),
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
        "Junte aveia, leite, sal e canela na panela. Leve ao fogo médio-baixo e mexa sempre, raspando o fundo, para não grudar.",
        "aveia-em-flocos leite sal canela",
        { cue: "a colher deixa um rastro que fecha devagar", timer: 420 },
      ),
      passo(
        "Derreta a manteiga com o açúcar e doure a banana, 1 a 2 min por lado.",
        "Na frigideira em fogo médio, derreta a manteiga com o açúcar. Quando borbulhar, deite as rodelas e não mexa por 1 minuto. Vire com cuidado.",
        "manteiga acucar-mascavo banana",
        {
          cue: "banana com bordas douradas e calda brilhante",
          timer: 90,
          technique: "caramelo",
          warning: "Calda de açúcar queima a pele: não encoste nem prove quente.",
        },
      ),
      passo(
        "Sirva o mingau com a banana, a calda e a castanha.",
        "Divida o mingau em duas tigelas. Coloque a banana por cima, regue com a calda e espalhe a castanha.",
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
      passo(
        "Misture aveia, iogurte, leite, chia e mel.",
        "Na tigela, misture tudo do creme até não ver aveia seca. Parece líquido demais: ele engrossa na geladeira.",
        "aveia-em-flocos iogurte-natural leite chia mel",
        { technique: "hidratar-chia" },
      ),
      passo(
        "Amasse metade dos morangos com o limão.",
        "Lave os morangos e tire as folhas. Amasse metade com o garfo e o limão. Guarde o resto em fatias.",
        "morango limao",
      ),
      passo(
        "Monte em camadas, tampe e deixe 6 h na geladeira.",
        "Nos potes, alterne creme e morango amassado. Tampe e leve à geladeira por pelo menos 6 horas.",
        "",
        { timer: 21600 },
      ),
      passo(
        "Mexa, ajuste com leite e sirva com o morango fresco.",
        "Mexa antes de comer. Se ficou grosso demais, pingue leite. Cubra com as fatias de morango.",
        "morango",
      ),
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
      passo(
        "Bata os ovos com o sal.",
        "Quebre os ovos na tigela, junte o sal e bata com o garfo por 30 segundos, sem fazer espuma.",
        "ovo sal",
      ),
      passo(
        "Manteiga em fogo médio. Despeje os ovos e puxe as bordas para o centro.",
        "Derreta a manteiga em fogo médio. Despeje os ovos. Com a espátula, puxe as bordas para o meio e incline a frigideira para o líquido ocupar o lugar. Repita por 1 minuto.",
        "manteiga",
        {
          cue: "embaixo firme, em cima ainda brilhante e úmido",
          timer: 60,
          technique: "omelete-dobra",
          mistake: "Deixar secar em cima: com o recheio ela passa do ponto.",
        },
      ),
      passo(
        "Fogo baixo, recheie metade, tampe 1 min e dobre.",
        "Baixe o fogo, espalhe o queijo e o tomate em metade. Tampe por 1 minuto, só para o queijo amolecer, e dobre.",
        "mucarela tomate",
        { cue: "queijo começando a escorrer", timer: 60 },
      ),
      passo(
        "Deslize para o prato e finalize com salsinha e pimenta.",
        "Incline a frigideira sobre o prato e deixe a omelete escorregar. Finalize por cima.",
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
      passo(
        "Cozinhe os ovos por 7 min em água fervente. Esfrie em água gelada.",
        "Ferva água numa panela pequena. Com uma colher, desça os ovos com cuidado e conte 7 minutos. Passe para água gelada e descasque.",
        "ovo",
        { cue: "clara firme e gema cremosa, no tempo contado", timer: 420, technique: "ovo-cozido" },
      ),
      passo(
        "Toste o pão com azeite, 2 min por lado.",
        "Pincele o azeite nas fatias e toste na frigideira em fogo médio.",
        "pao-italiano azeite",
        { cue: "dourado e firme, mas macio no centro", timer: 120 },
      ),
      passo(
        "Amasse o abacate com limão e sal.",
        "Amasse com o garfo deixando alguns pedaços. Prove: se parecer sem graça, é falta de sal ou limão.",
        "abacate limao sal",
        { technique: "abacate-ponto" },
      ),
      passo(
        "Monte com o ovo, a pimenta e o gergelim.",
        "Espalhe o abacate nas torradas, ponha o ovo partido ao meio e finalize.",
        "pimenta-calabresa gergelim",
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
        "Amasse as bananas com o garfo até virar creme. Misture os ovos, depois a aveia, a canela, o fermento e o sal. Espere 5 minutos para a aveia absorver o líquido.",
        "banana ovo aveia-em-flocos canela fermento-quimico sal",
        { timer: 300 },
      ),
      passo(
        "Fogo médio-baixo, untada. Colheradas pequenas, 2 min de um lado e 1 do outro.",
        "Unte a frigideira com um papel com óleo e aqueça em fogo médio-baixo. Ponha 2 colheres de sopa de massa para cada panqueca. Só vire quando as bordas firmarem: pequenas são mais fáceis.",
        "oleo",
        {
          cue: "bordas firmes e bolhinhas por cima",
          timer: 120,
          technique: "panqueca-bolhas",
          mistake: "Fogo alto: a banana queima por fora e o centro fica cru.",
        },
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
      passo(
        "Forno a 180 °C. Unte a forma.",
        "Ligue o forno a 180 °C. Unte a forma com óleo e polvilhe um pouco de fubá.",
        "oleo",
      ),
      passo(
        "Bata tudo, menos o fermento, por 3 min.",
        "Ponha no liquidificador os ovos, o leite, o açúcar, o fubá, a farinha, a manteiga, o queijo e o sal. Se o copo for pequeno, bata em duas vezes.",
        "ovo leite acucar fuba farinha-de-trigo manteiga parmesao sal",
        { timer: 180 },
      ),
      passo(
        "Junte o fermento, pulse e despeje na forma.",
        "Acrescente o fermento e pulse 3 vezes. A massa é rala como leite grosso. Está certo.",
        "fermento-quimico",
        { mistake: "Achar que errou e pôr mais fubá: o creme não se forma." },
      ),
      passo(
        "Asse 50 a 60 min.",
        "Asse até dourar. O palito sai limpo em cima e úmido no meio, por causa do creme.",
        "",
        { cue: "topo dourado e firme, balançando de leve no centro", timer: 3000, technique: "ponto-bolo" },
      ),
      passo("Espere amornar 30 min antes de cortar.", "Quente, o creme escorre. Espere firmar e corte em quadrados."),
    ],
    plating: "Quadrados com o corte para cima, mostrando o creme.",
    leftovers: "Aqueça 15 segundos no micro-ondas para o creme voltar.",
    storage: "Geladeira por até 4 dias, coberto.",
    pairings: [{ kind: "drink", text: "Café coado" }],
  }),
];
