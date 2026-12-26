import { passo, receita } from "./escrita";

/** Massas: dos clássicos italianos à macarronada brasileira de domingo. */
export const MASSAS = [
  receita({
    slug: "espaguete-ao-sugo",
    title: "Espaguete ao sugo",
    subtitle: "O molho de tomate que serve para tudo",
    tier: "classic",
    origin: "Itália",
    whyGood: "Poucos ingredientes e fogo baixo: o tomate fica doce sem precisar de açúcar.",
    meals: ["lunch", "dinner"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 40,
    servings: 4,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira funda", "Pegador"],
    imageAlt: "Espaguete envolvido em molho de tomate vermelho-vivo, com folhas de manjericão e parmesão.",
    groups: {
      Molho: `
        tomate-pelado; 800 g; E base; amassado com a mão
        azeite; 4 cs; E fat
        alho; 4 dente; E aromatic; amassados e inteiros
        manjericao; 10 g; I aromatic; com os talos
        sal; 1 cc; I seasoning`,
      Massa: `
        espaguete; 400 g; E base
        sal; 1 cs=3; I seasoning; para {4 litros} de água
        parmesao; 40 g; O garnish; ralado`,
    },
    seasonings: [
      ["alho", "Alho inteiro", "Perfuma o azeite e sai no fim: sabor sem ardência."],
      ["manjericao", "Manjericão", "Os talos vão no cozimento, as folhas só no final, para não escurecer."],
      ["+", "Casca de parmesão", "Quer um toque a mais? Cozinhe um pedaço da casca no molho e retire depois."],
    ],
    variations: [
      "Picante: pimenta-calabresa no azeite.",
      "Com azeitona e alcaparra, vira quase uma puttanesca.",
      "Com atum em lata, entra na última fervura.",
    ],
    steps: [
      passo("Aqueça o azeite com o alho em fogo baixo por 3 min.", "azeite alho", {
        cue: "alho dourado-claro e cheiro doce",
        timer: 180,
        mistake: "Fogo alto queima o alho e amarga o molho.",
      }),
      passo("Junte o tomate, os talos de manjericão e o sal. Fogo baixo por 25 min.", "tomate-pelado manjericao sal", {
        cue: "o azeite volta à superfície e a colher deixa rastro no fundo",
        timer: 1500,
      }),
      passo("Cozinhe a massa 2 min a menos que o pacote. Guarde {1 xícara} da água.", "espaguete sal#2", {
        cue: "firme, com um pontinho branco no centro",
        timer: 480,
        technique: "massa-al-dente",
      }),
      passo("Termine a massa no molho por 2 min, com um pouco da água guardada.", "", {
        cue: "o molho abraça o fio e não escorre",
        timer: 120,
        technique: "agua-da-massa",
      }),
      passo("Sirva com as folhas de manjericão e o parmesão.", "manjericao parmesao"),
    ],
    beginner: [
      passo(
        "Ponha o tomate numa tigela e amasse com a mão, tirando os cabinhos duros. Descasque os dentes de alho e amasse com o lado da faca, sem picar.",
        "tomate-pelado alho",
      ),
      passo(
        "Lave o manjericão e separe os talos das folhas. Os talos cozinham no molho; as folhas entram no fim. Rale o parmesão.",
        "manjericao",
      ),
      passo(
        "Ponha o azeite e o alho na frigideira ainda fria e ligue o fogo baixo. Em uns 3 minutos o alho chia de leve e fica dourado-claro. Se escurecer, jogue fora e recomece.",
        "azeite alho",
        { cue: "alho dourado-claro e cheiro doce", timer: 180, mistake: "Fogo alto queima o alho e amarga o molho." },
      ),
      passo(
        "Junte o tomate com cuidado, porque espirra, os talos de manjericão e {1 colher de chá} de sal. Quando borbulhar, deixe em fogo baixo por 25 minutos, com a tampa pela metade. Mexa a cada 5 minutos.",
        "tomate-pelado manjericao sal",
        { cue: "o azeite volta à superfície e a colher abre um caminho no fundo", timer: 1500 },
      ),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal.",
        "sal#2",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Quando faltarem 10 minutos para o molho, ponha o espaguete na água e mexa no primeiro minuto. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8.",
        "espaguete",
        { cue: "firme, com um pontinho branco no centro", timer: 480, technique: "massa-al-dente" },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo("Tire o alho e os talos do molho. Prove e, se estiver sem graça, ponha mais uma pitada de sal.", "sal"),
      passo(
        "Junte a massa ao molho e ligue o fogo médio. Regue com {0,5 xícara} da água guardada e mexa por 2 minutos.",
        "espaguete",
        { cue: "o molho abraça o fio e não escorre", timer: 120, technique: "agua-da-massa" },
      ),
      passo(
        "Desligue. Rasgue as folhas de manjericão com a mão, misture e sirva com o parmesão por cima.",
        "manjericao parmesao",
      ),
    ],
    plating: "Gire o espaguete com o pegador e solte no centro. Uma folha de manjericão por cima.",
    leftovers: "O molho vira base de pizza, shakshuka ou lasanha.",
    storage: "Molho: 4 dias na geladeira ou 3 meses no congelador. Massa pronta: 2 dias.",
    pairings: [
      { kind: "side", recipe: "pao-de-alho" },
      { kind: "side", recipe: "almondegas-ao-molho" },
    ],
  }),
  receita({
    slug: "cacio-e-pepe",
    title: "Cacio e pepe",
    subtitle: "Só queijo, pimenta e técnica",
    tier: "classic",
    origin: "Roma",
    whyGood: "Queijo com água morna vira creme antes de encontrar a massa. É o que evita os grumos.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 20,
    totalMin: 20,
    servings: 2,
    cost: 2,
    moods: ["quick", "impress"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira grande", "Tigela", "Ralador fino", "Pegador"],
    imageAlt: "Ninho de espaguete com molho claro e cremoso de queijo, coberto de pimenta-do-reino moída grossa.",
    groups: {
      Massa: `
        espaguete; 200 g; E base
        pecorino; 100 g; E protein; ralado bem fino
        pimenta-do-reino; 1.5 cc; E seasoning; moída grossa
        sal; 1 cc=2; I seasoning; para {1,5 litro} de água`,
    },
    seasonings: [
      ["pimenta-do-reino", "Pimenta tostada", "O calor seco solta o perfume. Moída na hora faz toda a diferença."],
      ["pecorino", "Pecorino", "Salgado e intenso: por isso a água leva menos sal que o normal."],
    ],
    variations: [
      "Mais suave: metade pecorino, metade parmesão.",
      "Com raspas de limão no final.",
      "Com abobrinha em fitas, salteada antes.",
    ],
    steps: [
      passo("Toste a pimenta na frigideira seca por 1 min.", "pimenta-do-reino", {
        cue: "perfume forte, sem fumaça",
        timer: 60,
        technique: "tostar-especiarias",
      }),
      passo("Cozinhe a massa em pouca água, 2 min a menos que o pacote.", "espaguete sal", {
        cue: "firme no centro e água bem turva",
        timer: 480,
        technique: "agua-da-massa",
      }),
      passo("Misture o queijo com 5 colheres da água morna até virar pasta.", "pecorino", {
        technique: "queijo-sem-grumo",
        mistake: "Água fervendo empelota o queijo na hora.",
      }),
      passo("Passe a massa para a frigideira com {0,5 xícara} da água. Fogo médio por 1 min.", "", {
        cue: "líquido branco e levemente grosso",
        timer: 60,
      }),
      passo("Fora do fogo, junte o creme de queijo e mexa rápido.", "", {
        mistake: "Com o fogo ligado o queijo vira borracha.",
      }),
    ],
    beginner: [
      passo(
        "Rale o pecorino no ralo mais fino que tiver, até virar pó. Queijo em fiapo grosso empelota. Ponha numa tigela.",
        "pecorino",
      ),
      passo(
        "Ponha {1,5 litro} de água na panela grande e leve ao fogo alto. É pouca água de propósito: ela fica cheia de amido. Quando ferver, junte o sal.",
        "sal",
        { cue: "bolhas grandes que não param" },
      ),
      passo(
        "Moa a pimenta bem grossa. Aqueça a frigideira seca em fogo médio, ponha a pimenta e mexa por 1 minuto. Quando o cheiro subir, desligue. Guarde uma pitada para o final.",
        "pimenta-do-reino",
        { cue: "perfume forte, sem fumaça", timer: 60, technique: "tostar-especiarias" },
      ),
      passo(
        "Ponha o espaguete na água e mexa no primeiro minuto e de vez em quando. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8. Não escorra na pia: ela vai direto para a frigideira.",
        "espaguete",
        { cue: "firme no centro e água bem turva", timer: 480, technique: "agua-da-massa" },
      ),
      passo(
        "Quando faltar 1 minuto para a massa ficar pronta, guarde {2 xícaras} da água numa tigela e deixe amornar.",
        "",
        { timer: 120 },
      ),
      passo(
        "Junte {5 colheres de sopa} da água morna ao queijo, uma de cada vez, mexendo até virar um creme grosso e liso.",
        "pecorino",
        { technique: "queijo-sem-grumo", mistake: "Água fervendo empelota o queijo na hora." },
      ),
      passo(
        "Com o pegador, passe a massa da panela para a frigideira da pimenta. Junte {0,5 xícara} da água e mexa por 1 minuto em fogo médio.",
        "espaguete pimenta-do-reino",
        { cue: "líquido branco e levemente grosso", timer: 60 },
      ),
      passo(
        "Desligue o fogo e conte 30 segundos. Junte o creme de queijo e mexa rápido, sem parar, até cobrir os fios.",
        "pecorino",
        { mistake: "Com o fogo ligado o queijo vira uma bola borrachuda." },
      ),
      passo(
        "Se ficar grosso, pingue água morna; se ficar ralo, mexa mais um pouco. Sirva na hora, com a pimenta guardada.",
        "",
        { cue: "molho cremoso que gruda no fio" },
      ),
    ],
    plating: "Ninho no prato aquecido, com mais pimenta por cima. Sirva na hora.",
    leftovers: "Não reaquece bem. Se sobrar, doure na frigideira com um ovo.",
    storage: "Melhor na hora; 1 dia na geladeira.",
    pairings: [{ kind: "side", text: "Salada de folhas amargas com limão" }],
  }),
  receita({
    slug: "macarrao-amatriciana",
    title: "Macarrão à amatriciana",
    subtitle: "Tomate, guanciale e pecorino",
    tier: "classic",
    origin: "Amatrice, Itália",
    whyGood: "A gordura do guanciale é o único óleo do prato e carrega o sabor do molho inteiro.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 20,
    totalMin: 35,
    servings: 4,
    cost: 3,
    moods: ["comfort", "impress"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira funda", "Pegador"],
    imageAlt: "Espaguete em molho de tomate com tiras douradas de guanciale e pecorino ralado.",
    groups: {
      Molho: `
        guanciale; 150 g; E protein; em tiras
        vinho-branco; 80 ml; I acid
        tomate-pelado; 600 g; E base; amassado
        pimenta-calabresa; 0.5 cc=1; I seasoning`,
      Massa: `
        espaguete; 400 g; E base
        pecorino; 60 g; E garnish; ralado fino
        sal; 1 cs=3; I seasoning; para {4 litros} de água`,
    },
    seasonings: [
      ["pimenta-calabresa", "Pimenta", "Corta a gordura do guanciale."],
      ["vinho-branco", "Vinho branco", "Solta o dourado do fundo e traz acidez."],
      ["+", "Pimenta-do-reino", "Quer um toque a mais? Moída na hora, junto com o queijo."],
    ],
    variations: [
      "Sem tomate: vira gricia, outro clássico romano.",
      "Com bacon no lugar do guanciale: mais defumado e fácil de achar.",
      "Com macarrão curto, que segura mais molho.",
    ],
    steps: [
      passo("Doure o guanciale em frigideira fria, fogo médio-baixo, por 8 min.", "guanciale", {
        cue: "tiras douradas e crocantes nas bordas",
        timer: 480,
      }),
      passo("Vinho na frigideira. Raspe o fundo e deixe secar.", "vinho-branco", {
        cue: "quase sem líquido e sem cheiro de álcool",
        timer: 90,
      }),
      passo("Junte o tomate e a pimenta. Fogo médio-baixo por 15 min.", "tomate-pelado pimenta-calabresa", {
        cue: "molho grosso, com gordura brilhando em volta",
        timer: 900,
      }),
      passo("Cozinhe a massa 2 min a menos que o pacote. Guarde {1 xícara} da água.", "espaguete sal", {
        cue: "firme no centro",
        timer: 480,
        technique: "massa-al-dente",
      }),
      passo("Termine a massa no molho por 2 min. Desligue e junte o pecorino.", "pecorino", {
        cue: "molho grudado no fio",
        timer: 120,
        technique: "agua-da-massa",
      }),
    ],
    beginner: [
      passo(
        "Corte o guanciale em tiras de 1 cm, rale o pecorino bem fino e amasse o tomate com a mão.",
        "guanciale pecorino tomate-pelado",
      ),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal. Enquanto isso, comece o molho.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Ponha o guanciale na frigideira fria, sem óleo, e ligue o fogo médio-baixo. Mexa de vez em quando por 8 minutos. Tire metade das tiras e reserve para o final.",
        "guanciale",
        { cue: "tiras douradas e crocantes nas bordas", timer: 480 },
      ),
      passo(
        "Aumente para fogo médio e despeje o vinho, com o rosto afastado do vapor. Raspe o fundo com a colher e espere secar.",
        "vinho-branco",
        { cue: "quase sem líquido e sem cheiro de álcool", timer: 90 },
      ),
      passo(
        "Junte o tomate e a pimenta. Cozinhe por 15 minutos em fogo médio-baixo, mexendo de vez em quando. Não ponha sal: o guanciale e o queijo já salgam.",
        "tomate-pelado pimenta-calabresa",
        { cue: "molho grosso, com gordura brilhando em volta", timer: 900 },
      ),

      passo(
        "Quando o molho estiver na metade do tempo, ponha o espaguete na água fervendo e mexa no primeiro minuto. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8.",
        "espaguete",
        { cue: "firme no centro", timer: 480, technique: "massa-al-dente" },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo("Junte a massa ao molho e mexa por 2 minutos em fogo médio, com um pouco da água guardada.", "espaguete", {
        cue: "molho grudado no fio",
        timer: 120,
        technique: "agua-da-massa",
      }),
      passo(
        "Desligue o fogo, espere 30 segundos e misture o pecorino aos poucos. Sirva com as tiras crocantes por cima.",
        "pecorino guanciale",
        { mistake: "Pôr o queijo com o fogo ligado: ele empelota." },
      ),
    ],
    plating: "Finalize com o guanciale crocante reservado e mais pecorino.",
    leftovers: "Bata com ovos e asse: fritada de macarrão.",
    storage: "Molho: 3 dias na geladeira. Massa pronta: 2 dias.",
    pairings: [{ kind: "side", recipe: "bruschetta-tomate" }],
  }),
  receita({
    slug: "penne-arrabbiata",
    title: "Penne all’arrabbiata",
    subtitle: "Molho de tomate “bravo”, bem picante",
    tier: "classic",
    origin: "Roma",
    whyGood: "A pimenta vai no azeite, não no tomate: o ardor se espalha por igual.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 25,
    servings: 4,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira funda"],
    imageAlt: "Penne em molho de tomate vermelho brilhante com flocos de pimenta e salsinha picada.",
    groups: {
      Molho: `
        azeite; 4 cs; E fat
        alho; 4 dente; E aromatic; em lâminas
        pimenta-calabresa; 1.5 cc=3; E seasoning
        tomate-pelado; 600 g; E base; amassado
        sal; 1 cc; I seasoning`,
      Massa: `
        macarrao-curto; 400 g; E base; tipo penne
        sal; 1 cs=3; I seasoning; para {4 litros} de água
        salsinha; 4 cs; I garnish; picada`,
    },
    seasonings: [
      ["pimenta-calabresa", "Pimenta-calabresa", "Comece com metade se não tem costume: dá para subir depois."],
      ["salsinha", "Salsinha", "O frescor equilibra o picante."],
      ["+", "Pecorino", "Quer um toque a mais? Um punhado ralado por cima."],
    ],
    variations: [
      "Com camarão, salteado antes e devolvido no fim.",
      "Com azeitona preta.",
      "Menos picante: meia colher de chá de pimenta.",
    ],
    steps: [
      passo("Alho no azeite frio, fogo baixo por 3 min. Junte a pimenta por 30 s.", "azeite alho pimenta-calabresa", {
        cue: "azeite alaranjado e perfumado",
        timer: 210,
        mistake: "Pimenta queimada amarga e faz tossir.",
      }),
      passo("Tomate e sal. Fogo médio por 12 min.", "tomate-pelado sal", {
        cue: "molho grosso, com azeite nas bordas",
        timer: 720,
      }),
      passo("Cozinhe o penne 2 min a menos que o pacote. Guarde {1 xícara} da água.", "macarrao-curto sal#2", {
        cue: "firme ao morder",
        timer: 540,
        technique: "massa-al-dente",
      }),
      passo("Junte tudo por 2 min em fogo alto, com um pouco da água.", "", {
        cue: "penne brilhante e coberto",
        timer: 120,
        technique: "agua-da-massa",
      }),
      passo("Desligue e misture a salsinha.", "salsinha"),
    ],
    beginner: [
      passo(
        "Descasque o alho e corte em lâminas finas. Amasse o tomate com a mão. Pique a salsinha.",
        "alho tomate-pelado salsinha",
      ),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal. Enquanto isso, comece o molho.",
        "sal#2",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Ponha o azeite e o alho na frigideira fria e ligue o fogo baixo por 3 minutos. Quando o alho ficar dourado-claro, junte a pimenta e mexa por 30 segundos.",
        "azeite alho pimenta-calabresa",
        { cue: "azeite alaranjado e perfumado", timer: 210, mistake: "Pimenta queimada amarga e faz tossir." },
      ),
      passo(
        "Junte o tomate e {1 colher de chá} de sal logo em seguida, para a pimenta não queimar. Cozinhe por 12 minutos em fogo médio, mexendo de vez em quando.",
        "tomate-pelado sal",
        { cue: "molho grosso, com azeite nas bordas", timer: 720 },
      ),

      passo(
        "Enquanto o molho cozinha, ponha o penne e mexa no primeiro minuto. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8.",
        "macarrao-curto",
        { cue: "firme ao morder", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Junte a massa ao molho com {0,5 xícara} da água guardada. Mexa por 2 minutos em fogo alto, até o molho entrar nos furos.",
        "macarrao-curto",
        { cue: "penne brilhante e coberto", timer: 120, technique: "agua-da-massa" },
      ),
      passo("Desligue, prove o sal, misture a salsinha e sirva bem quente.", "salsinha"),
    ],
    plating: "Prato fundo, salsinha e um fio de azeite.",
    leftovers: "Leve ao forno com muçarela por cima.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", text: "Salada de pepino com iogurte, para refrescar" }],
  }),
  receita({
    slug: "espaguete-puttanesca",
    title: "Espaguete à puttanesca",
    subtitle: "Azeitona, alcaparra e anchova",
    tier: "classic",
    origin: "Nápoles",
    whyGood: "Tudo de despensa: a anchova derrete no azeite e some, deixando só o sabor.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 25,
    servings: 4,
    cost: 2,
    moods: ["quick"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira funda", "Pegador"],
    imageAlt: "Espaguete com molho de tomate, azeitonas pretas, alcaparras e salsinha.",
    groups: {
      Molho: `
        azeite; 4 cs; E fat
        alho; 3 dente; E aromatic; picado
        anchova; 20 g; I protein; cerca de {5 filés}
        pimenta-calabresa; 0.5 cc=1; I seasoning
        tomate-pelado; 600 g; E base; amassado
        azeitona-preta; 80 g; E base; sem caroço, rasgada
        alcaparra; 25 g; E seasoning; lavada`,
      Massa: `
        espaguete; 400 g; E base
        sal; 1 cs=3; I seasoning; para {4 litros} de água
        salsinha; 3 cs; I garnish; picada`,
    },
    seasonings: [
      ["anchova", "Anchova", "Não deixa gosto de peixe: dá profundidade, como um caldo forte."],
      ["alcaparra", "Alcaparra", "Lave antes: tira o excesso de sal e deixa a acidez."],
      ["+", "Orégano", "Quer um toque a mais? Uma pitada no molho."],
    ],
    variations: ["Sem peixe: capriche na azeitona.", "Com atum em lata no fim.", "Com macarrão curto."],
    steps: [
      passo(
        "Em fogo baixo, derreta a anchova no azeite com o alho por 3 min.",
        "azeite alho anchova pimenta-calabresa",
        { cue: "anchova desmanchada e alho claro", timer: 180, mistake: "Alho escuro amarga o prato todo." },
      ),
      passo("Junte tomate, azeitona e alcaparra. Fogo médio por 12 min.", "tomate-pelado azeitona-preta alcaparra", {
        cue: "molho encorpado",
        timer: 720,
      }),
      passo("Cozinhe a massa 2 min a menos que o pacote. Guarde {1 xícara} da água.", "espaguete sal", {
        cue: "firme no centro",
        timer: 480,
        technique: "massa-al-dente",
      }),
      passo("Massa no molho por 2 min. Salsinha e sirva.", "salsinha", {
        cue: "molho preso no fio",
        timer: 120,
        technique: "agua-da-massa",
      }),
    ],
    beginner: [
      passo(
        "Lave as alcaparras e escorra. Rasgue as azeitonas ao meio, conferindo se não sobrou caroço. Pique o alho e a salsinha e amasse o tomate.",
        "alcaparra azeitona-preta alho salsinha tomate-pelado",
      ),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal. Enquanto isso, comece o molho.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Ponha o azeite, o alho e a anchova na frigideira em fogo baixo. Amasse os filés com a colher por 3 minutos, até sumirem no azeite. Junte a pimenta.",
        "azeite alho anchova pimenta-calabresa",
        { cue: "anchova desmanchada e alho claro", timer: 180, mistake: "Alho escuro amarga o prato todo." },
      ),
      passo(
        "Junte o tomate, a azeitona e a alcaparra. Cozinhe por 12 minutos em fogo médio, mexendo de vez em quando. Não ponha sal: esses três já salgam bastante.",
        "tomate-pelado azeitona-preta alcaparra",
        { cue: "molho encorpado", timer: 720 },
      ),

      passo(
        "Ponha o espaguete e mexa no primeiro minuto. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8.",
        "espaguete",
        {
          cue: "firme no centro",
          timer: 480,
          technique: "massa-al-dente",
        },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo("Junte a massa ao molho com um pouco da água guardada e mexa por 2 minutos em fogo médio.", "espaguete", {
        cue: "molho preso no fio",
        timer: 120,
        technique: "agua-da-massa",
      }),
      passo("Desligue, prove o sal, misture a salsinha e sirva.", "salsinha"),
    ],
    plating: "Azeitonas e alcaparras visíveis por cima, salsinha fresca.",
    leftovers: "Fria, vira salada de macarrão.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", text: "Pão para limpar o prato" }],
  }),
  receita({
    slug: "fettuccine-alfredo",
    title: "Fettuccine Alfredo",
    subtitle: "Manteiga e parmesão, sem creme de leite",
    tier: "classic",
    origin: "Roma",
    whyGood: "A versão original não leva creme: manteiga, queijo e água da massa já formam o molho.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 15,
    totalMin: 20,
    servings: 2,
    cost: 2,
    moods: ["quick", "comfort", "impress"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira grande", "Pegador"],
    imageAlt: "Fettuccine brilhante em molho claro de manteiga e parmesão, com pimenta-do-reino.",
    groups: {
      Massa: `
        fettuccine; 200 g; E base
        manteiga; 60 g; E fat; em cubos, fria
        parmesao; 80 g; E protein; ralado bem fino
        pimenta-do-reino; 0.25 cc; O seasoning
        sal; 1 cc=2; I seasoning; para {2 litros} de água`,
    },
    seasonings: [
      ["parmesao", "Parmesão de peça", "O ralado de pacote tem antiaglutinante e não derrete bem."],
      ["pimenta-do-reino", "Pimenta-do-reino", "Corta a gordura."],
      ["+", "Noz-moscada", "Quer um toque a mais? Só uma raspada."],
    ],
    variations: [
      "Com frango grelhado em tiras.",
      "Com cogumelos dourados na manteiga.",
      "Com ervilha e raspas de limão.",
    ],
    steps: [
      passo("Cozinhe a massa 1 min a menos que o pacote. Guarde {1 xícara} da água.", "fettuccine sal", {
        cue: "macia por fora, firme no centro",
        timer: 420,
        technique: "massa-al-dente",
      }),
      passo("Na frigideira, em fogo baixo, derreta a manteiga com {0,5 xícara} da água.", "manteiga", {
        cue: "líquido amarelo-claro e uniforme",
        timer: 60,
      }),
      passo("Junte a massa e desligue o fogo. Parmesão aos poucos, mexendo sem parar.", "parmesao", {
        technique: "queijo-sem-grumo",
        mistake: "Pôr o queijo todo de uma vez, no fogo: ele vira um bolo no fundo.",
      }),
      passo("Pimenta por cima e sirva na hora.", "pimenta-do-reino"),
    ],
    beginner: [
      passo("Rale o parmesão no ralo mais fino. Corte a manteiga em cubos e deixe na geladeira.", "parmesao manteiga"),
      passo(
        "Ponha {2 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 10 minutos para ferver de verdade. Só então junte o sal.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Ponha o fettuccine e mexa bem no começo, porque ele gruda fácil. Cozinhe 1 minuto a menos que o tempo do pacote: se ele diz 10, conte 9.",
        "fettuccine",
        { cue: "macia por fora, firme no centro", timer: 420, technique: "massa-al-dente" },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Na frigideira grande, em fogo baixo, ponha a manteiga e {0,5 xícara} da água guardada. Gire a frigideira até a mistura ficar leitosa, sem ferver forte.",
        "manteiga",
        { cue: "líquido amarelo-claro e uniforme", timer: 60 },
      ),
      passo("Junte a massa e mexa até ela ficar coberta. Desligue o fogo.", "fettuccine", {
        cue: "fios brilhantes, com pouco líquido no fundo",
      }),
      passo(
        "Polvilhe um punhado de parmesão e mexa até derreter. Repita até acabar o queijo. Se secar, junte uma colher da água quente.",
        "parmesao",
        {
          cue: "molho liso, que cobre os fios",
          technique: "queijo-sem-grumo",
          mistake: "Pôr o queijo todo de uma vez, no fogo: ele vira um bolo no fundo.",
        },
      ),
      passo(
        "Moa a pimenta por cima, prove o sal e sirva na mesma hora: o molho engrossa em minutos.",
        "pimenta-do-reino",
      ),
    ],
    plating: "Prato aquecido, massa em ondas e parmesão por cima.",
    leftovers: "Reaqueça em fogo baixo, com um pouco de leite.",
    storage: "Geladeira por até 2 dias.",
    pairings: [{ kind: "side", text: "Brócolis no vapor com limão" }],
  }),
  receita({
    slug: "penne-molho-rose",
    title: "Penne ao molho rosé",
    subtitle: "Tomate com creme, na medida",
    tier: "classic",
    origin: "Ítalo-brasileiro",
    whyGood: "O extrato frita antes do tomate: cor forte e sabor concentrado, mesmo com creme.",
    meals: ["lunch", "dinner"],
    cuisine: "ítalo-brasileira",
    difficulty: 1,
    activeMin: 15,
    totalMin: 25,
    servings: 4,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira funda"],
    imageAlt: "Penne em molho rosado e cremoso, com parmesão ralado e manjericão.",
    groups: {
      Molho: `
        azeite; 2 cs; E fat
        cebola; 1 un; E aromatic; picada fina
        alho; 2 dente; I aromatic; picado
        extrato-de-tomate; 2 cs; I base
        tomate-pelado; 400 g; E base; amassado
        creme-de-leite; 200 g; E liquid
        sal; 1 cc; I seasoning`,
      Massa: `
        macarrao-curto; 400 g; E base; tipo penne
        sal; 1 cs=3; I seasoning; para {4 litros} de água
        parmesao; 50 g; I garnish; ralado
        manjericao; 10 g; O garnish`,
    },
    seasonings: [
      ["extrato-de-tomate", "Extrato frito", "Um minuto no azeite tira o gosto de lata e puxa o doce."],
      ["manjericao", "Manjericão", "Perfume fresco para quebrar o creme."],
      ["+", "Pimenta-calabresa", "Quer um toque a mais? Uma pitada junto do alho."],
    ],
    variations: ["Com frango desfiado.", "Com bacon dourado antes da cebola.", "Com camarão, só no fim."],
    steps: [
      passo("Refogue a cebola no azeite por 5 min. Alho por 30 s.", "azeite cebola alho", {
        cue: "cebola macia e transparente",
        timer: 330,
        technique: "dourar-cebola",
      }),
      passo("Extrato por 1 min. Tomate e sal por 10 min.", "extrato-de-tomate tomate-pelado sal", {
        cue: "molho grosso e vermelho-escuro",
        timer: 660,
      }),
      passo("Cozinhe o penne 2 min a menos que o pacote. Guarde {1 xícara} da água.", "macarrao-curto sal#2", {
        cue: "firme ao morder",
        timer: 540,
        technique: "massa-al-dente",
      }),
      passo("Fogo baixo: creme, massa e um pouco da água. 1 min.", "creme-de-leite", {
        cue: "molho rosado e liso",
        timer: 60,
        mistake: "Fervura forte pode talhar o creme.",
      }),
      passo("Parmesão e manjericão. Sirva.", "parmesao manjericao"),
    ],
    beginner: [
      passo(
        "Amasse o tomate com a mão e rale o parmesão. Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal. Enquanto isso, comece o molho.",
        "sal#2",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Aqueça o azeite na frigideira em fogo médio. Refogue a cebola por 5 minutos, até ficar transparente, e o alho por 30 segundos.",
        "azeite cebola alho",
        { cue: "cebola macia e transparente", timer: 330, technique: "dourar-cebola" },
      ),
      passo(
        "Junte o extrato e mexa por 1 minuto, até escurecer um pouco. Ponha o tomate e {1 colher de chá} de sal e cozinhe por 10 minutos, mexendo às vezes.",
        "extrato-de-tomate tomate-pelado sal",
        { cue: "molho grosso e vermelho-escuro", timer: 660 },
      ),

      passo(
        "Ponha o penne e mexa no primeiro minuto. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8.",
        "macarrao-curto",
        {
          cue: "firme ao morder",
          timer: 540,
          technique: "massa-al-dente",
        },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Baixe o fogo do molho e misture o creme de leite. Junte a massa e um pouco da água guardada e mexa por 1 minuto.",
        "creme-de-leite macarrao-curto",
        { cue: "molho rosado e liso", timer: 60, mistake: "Fervura forte pode talhar o creme." },
      ),
      passo(
        "Desligue e misture o parmesão. Prove o sal só agora, porque o queijo salga. Rasgue o manjericão por cima e sirva.",
        "parmesao manjericao",
      ),
    ],
    plating: "Prato fundo, parmesão e uma folha de manjericão.",
    leftovers: "Vira macarrão de forno com muçarela.",
    storage: "Geladeira por até 2 dias.",
    pairings: [{ kind: "side", recipe: "pao-de-alho" }],
  }),
  receita({
    slug: "macarrao-alla-norma",
    title: "Macarrão alla Norma",
    subtitle: "Berinjela dourada, tomate e ricota",
    tier: "classic",
    origin: "Catânia, Sicília",
    whyGood: "Berinjela no forno bem quente: dourada e macia, com um terço do óleo da fritura.",
    meals: ["lunch", "dinner"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 25,
    totalMin: 45,
    servings: 4,
    cost: 2,
    moods: ["comfort", "impress"],
    equipment: ["oven", "stove"],
    utensils: ["Assadeira", "Panela grande", "Frigideira funda"],
    imageAlt: "Macarrão curto com cubos de berinjela dourada, molho de tomate, ricota esfarelada e manjericão.",
    groups: {
      Berinjela: `
        berinjela; 600 g; E base; em cubos de 2 cm
        azeite; 4 cs; E fat
        sal; 1 cc; I seasoning`,
      "Molho e massa": `
        azeite; 2 cs; E fat
        alho; 3 dente; E aromatic; picado
        tomate-pelado; 600 g; E base; amassado
        manjericao; 15 g; I garnish
        macarrao-curto; 400 g; E base
        sal; 1 cs=3; I seasoning; para {4 litros} de água
        ricota; 150 g; I protein; esfarelada`,
    },
    seasonings: [
      ["manjericao", "Manjericão", "Bastante: ele faz parte do prato, não é enfeite."],
      ["ricota", "Ricota", "A original é salgada e curada. Com a fresca, ponha uma pitada de sal."],
      ["+", "Pimenta-calabresa", "Quer um toque a mais? No azeite, com o alho."],
    ],
    variations: [
      "Com abobrinha no lugar da berinjela.",
      "Com muçarela em cubos, que derrete no prato.",
      "Com azeitona preta.",
    ],
    steps: [
      passo("Forno a 220 °C. Berinjela com azeite e sal, espalhada, por 25 min.", "berinjela azeite sal", {
        cue: "bordas bem douradas e centro macio",
        timer: 1500,
        technique: "legumes-assados",
      }),
      passo("Alho no azeite por 1 min. Tomate por 15 min em fogo médio-baixo.", "alho tomate-pelado azeite#2", {
        cue: "molho grosso",
        timer: 960,
      }),
      passo("Cozinhe a massa 2 min a menos que o pacote. Guarde {1 xícara} da água.", "macarrao-curto sal#2", {
        cue: "firme ao morder",
        timer: 540,
        technique: "massa-al-dente",
      }),
      passo("Massa e metade da berinjela no molho, 2 min.", "", {
        cue: "molho brilhante e preso na massa",
        timer: 120,
      }),
      passo("Finalize com o resto da berinjela, ricota e manjericão.", "ricota manjericao"),
    ],
    beginner: [
      passo(
        "Ligue o forno a 220 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo("Lave a berinjela, corte as pontas e faça cubos de 2 cm, com a casca.", "berinjela"),
      passo(
        "Na assadeira, misture a berinjela com {4 colheres de sopa} de azeite e {1 colher de chá} de sal. Espalhe numa camada só, com espaço. Asse por 25 minutos, virando na metade.",
        "berinjela azeite sal",
        { cue: "bordas bem douradas e centro macio", timer: 1500, technique: "legumes-assados" },
      ),
      passo("Pique o alho, amasse o tomate com a mão e esfarele a ricota com o garfo.", "alho tomate-pelado ricota"),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal. Enquanto isso, comece o molho.",
        "sal#2",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Na frigideira funda, aqueça o resto do azeite em fogo médio e mexa o alho por 1 minuto. Junte o tomate e uma pitada de sal e cozinhe por 15 minutos em fogo médio-baixo.",
        "azeite#2 alho tomate-pelado",
        { cue: "molho grosso", timer: 960 },
      ),

      passo(
        "Ponha a massa e mexa no primeiro minuto. Cozinhe 2 minutos a menos que o tempo do pacote: se ele diz 10, conte 8.",
        "macarrao-curto",
        {
          cue: "firme ao morder",
          timer: 540,
          technique: "massa-al-dente",
        },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Junte ao molho a massa, metade da berinjela e um pouco da água guardada. Mexa por 2 minutos em fogo médio. Prove o sal.",
        "macarrao-curto berinjela",
        { cue: "molho brilhante e preso na massa", timer: 120 },
      ),
      passo("Sirva com o resto da berinjela, a ricota e o manjericão rasgado por cima.", "berinjela ricota manjericao"),
    ],
    plating: "Berinjela por cima, ricota esfarelada e folhas inteiras de manjericão.",
    leftovers: "Ao forno com mais queijo no dia seguinte.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", text: "Salada de rúcula com limão" }],
  }),
  receita({
    slug: "espaguete-camarao-limao",
    title: "Espaguete com camarão e limão",
    subtitle: "Pronto em 20 minutos, cara de restaurante",
    tier: "simple_special",
    whyGood: "O camarão sai da frigideira antes do molho e volta no fim: nunca borrachudo.",
    meals: ["dinner", "lunch"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 20,
    totalMin: 20,
    servings: 2,
    cost: 3,
    moods: ["quick", "impress", "light"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira grande", "Pegador"],
    imageAlt: "Espaguete brilhante com camarões rosados, salsinha, alho e raspas de limão.",
    groups: {
      Prato: `
        camarao; 300 g; E protein; limpo e bem seco
        espaguete; 200 g; E base
        azeite; 2 cs; E fat
        manteiga; 30 g; I fat
        alho; 4 dente; E aromatic; em lâminas
        vinho-branco; 80 ml; I acid
        limao; 1 un; E acid; raspas e suco
        pimenta-calabresa; 0.25 cc=0.5; O seasoning
        salsinha; 3 cs; I garnish; picada
        sal; 1 cs=3; I seasoning; para a água e o camarão`,
    },
    seasonings: [
      ["limao", "Limão em dois tempos", "Raspas perfumam, suco dá acidez. Os dois só no fim."],
      ["manteiga", "Manteiga", "Junto da água da massa, deixa o molho aveludado."],
    ],
    variations: ["Com tomate-cereja estourado na frigideira.", "Com lula em anéis.", "Com aspargo ou ervilha."],
    steps: [
      passo("Cozinhe a massa 2 min a menos que o pacote. Guarde {1 xícara} da água.", "espaguete sal", {
        cue: "firme no centro",
        timer: 480,
        technique: "massa-al-dente",
      }),
      passo("Azeite bem quente: camarão, 1 min de cada lado. Reserve.", "camarao azeite", {
        cue: "rosado e curvado em C",
        timer: 120,
        technique: "ponto-camarao",
        mistake: "Camarão em O passou do ponto.",
      }),
      passo(
        "Fogo baixo: manteiga e alho por 1 min. Vinho até reduzir à metade.",
        "manteiga alho vinho-branco pimenta-calabresa",
        { cue: "sem cheiro de álcool", timer: 150 },
      ),
      passo("Massa com {0,5 xícara} da água, 1 min em fogo alto.", "", {
        cue: "molho brilhante que gruda no fio",
        timer: 60,
        technique: "agua-da-massa",
      }),
      passo("Desligue. Volte o camarão, com suco e raspas de limão e salsinha.", "limao salsinha"),
    ],
    beginner: [
      passo(
        "Seque os camarões com papel-toalha. Se tiverem o fio escuro nas costas, faça um corte raso e puxe. Volte para a geladeira.",
        "camarao",
      ),
      passo(
        "Lave o limão, raspe só a parte verde da casca e depois esprema. Corte o alho em lâminas e pique a salsinha.",
        "limao alho salsinha",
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
          cue: "firme no centro",
          timer: 480,
          technique: "massa-al-dente",
        },
      ),
      passo(
        "Enquanto a massa cozinha, tempere o camarão com uma pitada de sal. Aqueça o azeite na frigideira em fogo alto e doure por 1 minuto de cada lado, sem amontoar. Passe para um prato.",
        "camarao azeite sal",
        {
          cue: "rosado e curvado em C",
          timer: 120,
          technique: "ponto-camarao",
          mistake: "Camarão em O passou do ponto.",
        },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),

      passo(
        "Baixe o fogo. Derreta a manteiga com o alho e a pimenta por 1 minuto. Despeje o vinho, raspe o fundo e deixe ferver até sobrar metade do líquido.",
        "manteiga alho vinho-branco pimenta-calabresa",
        { cue: "sem cheiro de álcool", timer: 150 },
      ),
      passo(
        "Junte a massa e {0,5 xícara} da água guardada. Mexa sem parar por 1 minuto em fogo alto, até o líquido engrossar.",
        "espaguete",
        { cue: "molho brilhante que gruda no fio", timer: 60, technique: "agua-da-massa" },
      ),
      passo(
        "Desligue. Volte o camarão com o caldinho do prato, metade do suco de limão, as raspas e a salsinha. Mexa.",
        "camarao limao salsinha",
      ),
      passo("Prove, ponha mais limão e sal se faltar e sirva na hora.", "limao sal"),
    ],
    plating: "Camarões por cima do ninho, raspas de limão e azeite.",
    leftovers: "Melhor na hora: o camarão endurece ao reaquecer.",
    storage: "Geladeira por até 1 dia.",
    safety: "Compre camarão com cheiro de mar, nunca de amônia, e mantenha na geladeira até usar.",
    pairings: [{ kind: "dessert", recipe: "mousse-de-maracuja" }],
  }),
  receita({
    slug: "macarrao-quatro-queijos",
    title: "Macarrão aos quatro queijos",
    subtitle: "Cremoso de verdade, sem empelotar",
    tier: "classic",
    origin: "Ítalo-brasileiro",
    whyGood: "Um molho branco leve segura os queijos: fica liso mesmo depois de esfriar um pouco.",
    meals: ["dinner", "lunch"],
    cuisine: "ítalo-brasileira",
    difficulty: 2,
    activeMin: 25,
    totalMin: 30,
    servings: 4,
    cost: 3,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Panela média", "Batedor de arame"],
    imageAlt:
      "Tigela de macarrão curto em molho de queijos claro e cremoso, com pedacinhos de gorgonzola e parmesão ralado.",
    groups: {
      Molho: `
        manteiga; 30 g; E fat
        farinha-de-trigo; 2 cs; E binder
        leite; 500 ml; E liquid
        mucarela; 120 g; E protein; ralada
        gorgonzola; 80 g; I protein; em pedaços
        requeijao; 80 g; I protein
        parmesao; 50 g; E protein; ralado
        noz-moscada; pitada; O seasoning
        pimenta-do-reino; 0.25 cc; O seasoning`,
      Massa: `
        macarrao-curto; 400 g; E base
        sal; 1 cs=3; I seasoning; para {4 litros} de água`,
    },
    seasonings: [
      ["noz-moscada", "Noz-moscada", "Realça o leite e o queijo. Pouca: ela domina."],
      ["gorgonzola", "Gorgonzola", "É o sabor marcante. Use metade se achar forte."],
      ["+", "Nozes picadas", "Quer um toque a mais? Por cima, pela crocância."],
    ],
    variations: [
      "Gratinado: mais parmesão e 10 min no forno quente.",
      "Com brócolis cozido na água da massa.",
      "Com bacon crocante.",
    ],
    steps: [
      passo("Cozinhe a massa 1 min a menos que o pacote. Guarde {1 xícara} da água.", "macarrao-curto sal", {
        cue: "firme ao morder",
        timer: 540,
        technique: "massa-al-dente",
      }),
      passo("Derreta a manteiga e cozinhe a farinha por 1 min.", "manteiga farinha-de-trigo", {
        cue: "espuma clara, com cheiro de biscoito",
        timer: 60,
        technique: "molho-branco",
      }),
      passo("Leite aos poucos, batendo. Cozinhe 5 min.", "leite", {
        cue: "cobre as costas da colher",
        timer: 300,
        mistake: "Leite de uma vez só forma grumos.",
      }),
      passo(
        "Fogo desligado: junte os queijos e mexa até derreter.",
        "mucarela gorgonzola requeijao parmesao noz-moscada pimenta-do-reino",
        { technique: "queijo-sem-grumo" },
      ),
      passo("Misture a massa e ajuste com a água guardada."),
    ],
    beginner: [
      passo(
        "Rale a muçarela e o parmesão e corte o gorgonzola em pedaços. Tire o leite da geladeira: em temperatura ambiente ele forma menos grumos.",
        "mucarela parmesao gorgonzola leite",
      ),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Ponha a massa e mexa no primeiro minuto. Cozinhe 1 minuto a menos que o tempo do pacote: se ele diz 10, conte 9 e já comece o molho enquanto ela cozinha.",
        "macarrao-curto",
        { cue: "firme ao morder", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Na panela média, em fogo médio-baixo, derreta a manteiga. Junte a farinha de uma vez e mexa com o batedor por 1 minuto. Não precisa dourar.",
        "manteiga farinha-de-trigo",
        { cue: "espuma clara, com cheiro de biscoito", timer: 60, technique: "molho-branco" },
      ),
      passo(
        "Ponha um gole de leite e bata até ficar liso. Repita até acabar o leite. Continue mexendo por 5 minutos, até engrossar.",
        "leite",
        { cue: "cobre as costas da colher", timer: 300, mistake: "Leite de uma vez só forma grumos." },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Desligue o fogo do molho. Junte os queijos, começando pela muçarela, e mexa até derreter. Tempere com a noz-moscada e a pimenta. Prove antes de pôr sal.",
        "mucarela gorgonzola requeijao parmesao noz-moscada pimenta-do-reino",
        { technique: "queijo-sem-grumo" },
      ),
      passo("Misture a massa no molho. Se ficar pesado, solte com a água guardada, aos poucos.", "macarrao-curto"),
      passo("Sirva na hora: este molho endurece quando esfria."),
    ],
    plating: "Prato fundo, pimenta e um pouco de parmesão.",
    leftovers: "Gratine com farinha de rosca por cima.",
    storage: "Geladeira por até 3 dias. Reaqueça com um pouco de leite.",
    pairings: [{ kind: "side", text: "Salada verde com vinagrete ácido" }],
  }),
  receita({
    slug: "lasanha-bolonhesa",
    title: "Lasanha à bolonhesa",
    subtitle: "Com molho branco e casquinha dourada",
    tier: "classic",
    origin: "Emília-Romanha, com jeito brasileiro",
    whyGood: "Molho mais líquido que o normal: a massa bebe no forno e a fatia sai inteira.",
    meals: ["lunch", "dinner"],
    cuisine: "ítalo-brasileira",
    difficulty: 2,
    activeMin: 45,
    totalMin: 105,
    servings: 6,
    cost: 2,
    moods: ["comfort", "impress", "meal_prep"],
    equipment: ["stove", "oven"],
    utensils: ["Refratário de 30 × 20 cm", "Panela", "Panela média", "Batedor de arame", "Papel-alumínio"],
    imageAlt: "Fatia de lasanha com camadas de massa, carne em molho de tomate, molho branco e queijo gratinado.",
    groups: {
      "Molho de carne": `
        azeite; 2 cs; E fat
        cebola; 1 un; E aromatic; picada fina
        cenoura; 80 g; I aromatic; ralada
        alho; 3 dente; I aromatic; picado
        carne-moida; 500 g; E protein
        tomate-pelado; 800 g; E base; amassado
        agua; 200 ml; I liquid
        sal; 1.5 cc; I seasoning`,
      "Molho branco": `
        manteiga; 50 g; E fat
        farinha-de-trigo; 50 g; E binder
        leite; 700 ml; E liquid
        noz-moscada; pitada; I seasoning`,
      Montagem: `
        massa-de-lasanha; 250 g; E base; que vai direto ao forno
        mucarela; 250 g; E protein; ralada
        parmesao; 50 g; I garnish; ralado`,
    },
    seasonings: [
      ["cenoura", "Cenoura", "Doçura natural para equilibrar o tomate."],
      ["noz-moscada", "Noz-moscada", "É o perfume clássico do molho branco."],
      ["+", "Manjericão", "Quer um toque a mais? Folhas entre as camadas."],
    ],
    variations: [
      "Com presunto entre as camadas.",
      "De berinjela: fatias assadas no lugar da massa.",
      "Vegetariana: lentilha cozida no lugar da carne.",
    ],
    steps: [
      passo("Doure a carne em fogo alto por 8 min. Reserve.", "azeite carne-moida", {
        cue: "marrom e chiando, sem líquido",
        timer: 480,
        technique: "selar-carne",
      }),
      passo(
        "Cebola e cenoura por 6 min, alho por 30 s. Volte a carne, tomate, água e sal. 25 min em fogo baixo.",
        "cebola cenoura alho tomate-pelado agua sal",
        { cue: "molho solto e saboroso", timer: 1500 },
      ),
      passo(
        "Molho branco: manteiga e farinha por 1 min, leite aos poucos, 6 min mexendo.",
        "manteiga farinha-de-trigo leite noz-moscada",
        { cue: "cobre as costas da colher", timer: 420, technique: "molho-branco" },
      ),
      passo(
        "Monte: molho de carne, massa, carne, branco e muçarela. Repita 3 ou 4 vezes.",
        "massa-de-lasanha mucarela parmesao",
        { mistake: "Pontas de massa sem molho ficam duras." },
      ),
      passo("Forno a 200 °C: 25 min com alumínio e 15 min sem.", "", {
        cue: "faca entra fácil e o topo está dourado",
        timer: 2400,
        warning: "Borbulha forte: use luvas e assadeira embaixo.",
      }),
      passo("Espere 15 min antes de cortar."),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Descasque e rale a cenoura. Amasse o tomate. Rale a muçarela e o parmesão.",
        "cenoura tomate-pelado mucarela parmesao",
      ),
      passo(
        "Aqueça o azeite na panela em fogo alto. Espalhe a carne e não mexa por 3 minutos. Depois quebre com a colher e mexa até a água secar e ela dourar. Passe para um prato.",
        "azeite carne-moida",
        { cue: "marrom e chiando, sem líquido", timer: 480, technique: "selar-carne" },
      ),
      passo(
        "Na mesma panela, em fogo médio, refogue a cebola e a cenoura por 6 minutos e o alho por 30 segundos.",
        "cebola cenoura alho",
        { cue: "cebola transparente e cenoura macia", timer: 390 },
      ),
      passo(
        "Volte a carne e junte o tomate, a água e o sal. Quando ferver, baixe o fogo e cozinhe por 25 minutos, mexendo às vezes. O molho fica mais solto que o de macarrão, porque a massa absorve.",
        "carne-moida tomate-pelado agua sal",
        { cue: "molho solto e saboroso", timer: 1500 },
      ),
      passo(
        "Na panela média, derreta a manteiga em fogo médio-baixo, junte a farinha e mexa por 1 minuto com o batedor.",
        "manteiga farinha-de-trigo",
        { cue: "espuma clara, com cheiro de biscoito", timer: 60, technique: "molho-branco" },
      ),
      passo(
        "Junte o leite aos poucos, batendo até ficar liso a cada vez. Mexa por mais 6 minutos. Tempere com a noz-moscada e uma pitada de sal.",
        "leite noz-moscada",
        {
          cue: "cobre as costas da colher, mais fino que mingau",
          timer: 360,
          mistake: "Pôr o leite de uma vez: forma grumos.",
        },
      ),
      passo(
        "Ligue o forno a 200 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "No refratário, espalhe uma concha de molho de carne, para não grudar. Cubra com massa, sem sobrepor muito.",
        "massa-de-lasanha mucarela parmesao",
        { mistake: "Pontas de massa sem molho ficam duras." },
      ),
      passo(
        "Repita as camadas: carne, molho branco, muçarela e massa, 3 ou 4 vezes. Termine com molho branco, o resto da muçarela e o parmesão. Confira se toda a massa está coberta.",
        "massa-de-lasanha mucarela parmesao",
      ),
      passo(
        "Cubra com papel-alumínio, sem encostar no queijo, e ponha uma assadeira embaixo. Asse por 25 minutos.",
        "",
        { cue: "molho borbulhando nas bordas", timer: 1500, warning: "Borbulha forte: use luvas e assadeira embaixo." },
      ),
      passo("Tire o papel-alumínio com cuidado e asse mais 15 minutos, para dourar.", "", {
        cue: "queijo dourado em cima",
        timer: 900,
        warning: "Sai vapor quente quando você abre o papel: afaste o rosto.",
      }),
      passo(
        "Enfie uma faca no centro: ela deve entrar fácil. Se a massa ainda resistir, cubra e asse mais 10 minutos.",
        "",
        { cue: "faca entra sem esforço" },
      ),
      passo("Tire com luvas e espere 15 minutos antes de cortar. É o que faz a fatia sair inteira.", "", {
        timer: 900,
      }),
    ],
    plating: "Corte com faca afiada e tire com espátula larga. Manjericão por cima.",
    leftovers: "Fatias congelam muito bem, já porcionadas.",
    storage: "Geladeira por até 3 dias; congelador por 3 meses.",
    pairings: [
      { kind: "side", text: "Salada verde simples" },
      { kind: "dessert", recipe: "pudim-de-leite" },
    ],
  }),
  receita({
    slug: "nhoque-ao-sugo",
    title: "Nhoque de batata ao sugo",
    subtitle: "Leve, feito em casa, para o dia 29",
    tier: "classic",
    origin: "Norte da Itália, tradição no Brasil",
    whyGood: "Batata assada em vez de cozida: menos água, menos farinha, nhoque mais leve.",
    meals: ["lunch", "dinner"],
    cuisine: "ítalo-brasileira",
    difficulty: 3,
    activeMin: 50,
    totalMin: 120,
    servings: 4,
    cost: 1,
    moods: ["comfort", "impress"],
    equipment: ["oven", "stove"],
    utensils: ["Espremedor de batata", "Panela grande", "Frigideira funda", "Escumadeira"],
    imageAlt: "Nhoques de batata macios em molho de tomate, com parmesão e folhas de manjericão.",
    groups: {
      Nhoque: `
        batata; 1000 g; E base; com casca, de tamanho parecido
        farinha-de-trigo; 200 g; E binder; mais um pouco para a bancada
        gema; 2 un; I binder
        parmesao; 30 g; I seasoning; ralado fino
        sal; 1 cs=8; I seasoning; para a massa e a água`,
      Molho: `
        azeite; 3 cs; E fat
        alho; 3 dente; E aromatic; amassados
        tomate-pelado; 800 g; E base; amassado
        manjericao; 10 g; I garnish`,
    },
    seasonings: [
      ["parmesao", "Parmesão na massa", "Dá sabor e ajuda a firmar sem mais farinha."],
      ["manjericao", "Manjericão", "Fresco, só na hora de servir."],
      ["+", "Noz-moscada", "Quer um toque a mais? Uma raspada na massa."],
    ],
    variations: [
      "Na manteiga com sálvia, sem molho vermelho.",
      "Gratinado com muçarela.",
      "De batata-doce: pede um pouco mais de farinha.",
    ],
    steps: [
      passo("Asse as batatas inteiras e furadas a 200 °C por 1 h.", "batata", {
        cue: "macias até o centro e casca seca",
        timer: 3600,
      }),
      passo("Faça o sugo: azeite, alho e tomate, 20 min em fogo baixo.", "azeite alho tomate-pelado", {
        cue: "molho grosso e brilhante",
        timer: 1200,
      }),
      passo("Esprema as batatas ainda quentes e deixe o vapor sair por 5 min.", "", {
        technique: "nhoque-leve",
        warning: "A batata sai muito quente: use um pano para segurar.",
      }),
      passo("Junte gemas, parmesão, sal e farinha. Una sem sovar.", "gema parmesao sal farinha-de-trigo", {
        mistake: "Sovar ou pôr farinha demais deixa o nhoque pesado.",
      }),
      passo("Faça rolinhos de 2 cm e corte em pedaços. Teste um na água antes."),
      passo("Cozinhe em partes na água fervendo. Subiu, espere 20 s e tire.", "", {
        cue: "nhoques boiando",
        timer: 120,
      }),
      passo("Envolva no molho com cuidado. Manjericão e parmesão.", "manjericao"),
    ],
    beginner: [
      passo(
        "Ligue o forno a 200 °C. Lave as batatas e fure cada uma várias vezes com o garfo, para não estourarem.",
        "batata",
      ),
      passo(
        "Asse as batatas inteiras, com casca, por 1 hora. Teste a maior com uma faca: ela deve entrar sem esforço. Assada, a batata fica seca, e o nhoque pede menos farinha.",
        "batata",
        { cue: "macias até o centro e casca seca", timer: 3600 },
      ),
      passo(
        "Enquanto isso, rale o parmesão e faça o molho. Descasque e amasse o alho e amasse o tomate com a mão. Aqueça o azeite com o alho em fogo baixo por 2 minutos. Junte o tomate e uma pitada de sal e cozinhe por 20 minutos. Tire o alho.",
        "azeite alho tomate-pelado",
        { cue: "molho grosso e brilhante", timer: 1200 },
      ),
      passo(
        "Segure cada batata com um pano, tire a casca e passe pelo espremedor ainda quente. Espalhe na bancada e espere 5 minutos para o vapor sair.",
        "batata",
        { timer: 300, technique: "nhoque-leve", warning: "A batata sai muito quente: use um pano para segurar." },
      ),
      passo(
        "Junte as gemas, o parmesão, {1 colher de chá} do sal e metade da farinha. Aperte com as mãos. Ponha o resto da farinha aos poucos e pare quando a massa não grudar mais.",
        "gema parmesao sal farinha-de-trigo",
        { mistake: "Sovar ou pôr farinha demais deixa o nhoque pesado." },
      ),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Polvilhe farinha na bancada. Faça rolinhos da grossura de um dedo e corte em pedaços de 2 cm. Deixe espalhados, sem encostar.",
      ),
      passo(
        "Cozinhe um nhoque para testar. Se ele desmanchar, junte mais uma colher de farinha à massa.",
        "farinha-de-trigo",
        { cue: "nhoque inteiro e macio" },
      ),
      passo(
        "Cozinhe uns 20 por vez. Quando boiarem, conte 20 segundos e tire com a escumadeira. Passe direto para o molho.",
        "",
        { cue: "nhoques boiando", timer: 120 },
      ),
      passo(
        "Aqueça tudo por 1 minuto em fogo baixo, balançando a frigideira em vez de mexer. Desligue, ponha o manjericão e mais parmesão e sirva.",
        "manjericao parmesao",
      ),
    ],
    plating: "Molho no fundo, nhoques por cima e parmesão.",
    leftovers: "Doure na manteiga: fica crocante por fora.",
    storage: "Congele cru, separado, numa assadeira. Vai direto do congelador para a água.",
    pairings: [{ kind: "side", recipe: "bruschetta-tomate" }],
  }),
  receita({
    slug: "macarrao-de-forno",
    title: "Macarrão de forno com presunto",
    subtitle: "A macarronada de domingo",
    tier: "classic",
    origin: "Brasil",
    whyGood: "Massa bem firme e molho de sobra: ela termina de cozinhar no forno, sem ressecar.",
    meals: ["lunch", "dinner"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 25,
    totalMin: 55,
    servings: 6,
    cost: 2,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove", "oven"],
    utensils: ["Refratário grande", "Panela grande", "Panela média"],
    imageAlt: "Refratário de macarrão gratinado com muçarela dourada, molho de tomate e cubos de presunto.",
    groups: {
      Molho: `
        oleo; 2 cs; E fat
        cebola; 1 un; E aromatic; picada
        alho; 3 dente; I aromatic; picado
        tomate-pelado; 800 g; E base; amassado
        milho-verde; 150 g; O base; escorrido
        creme-de-leite; 200 g; I liquid
        sal; 1 cc; I seasoning
        oregano; 1 cc; I seasoning`,
      Montagem: `
        macarrao-curto; 500 g; E base
        sal; 1 cs=3; I seasoning; para {5 litros} de água
        presunto; 200 g; I protein; em cubos
        mucarela; 300 g; E protein; ralada
        parmesao; 40 g; I garnish; ralado`,
    },
    seasonings: [
      ["oregano", "Orégano", "O cheiro de pizzaria que combina com o gratinado."],
      ["parmesao", "Parmesão", "Dá a casquinha dourada; a muçarela sozinha só derrete."],
    ],
    variations: ["Com frango desfiado.", "Com calabresa dourada.", "Vegetariano: brócolis no lugar do presunto."],
    steps: [
      passo(
        "Refogue cebola por 5 min e alho por 30 s. Tomate, sal e orégano por 15 min.",
        "oleo cebola alho tomate-pelado sal oregano",
        { cue: "molho saboroso, ainda solto", timer: 900, technique: "dourar-cebola" },
      ),
      passo("Cozinhe a massa pela metade do tempo do pacote e escorra.", "macarrao-curto sal#2", {
        cue: "flexível, mas ainda dura no meio",
        timer: 300,
        technique: "massa-al-dente",
      }),
      passo(
        "Misture massa, molho, creme, milho, presunto e metade da muçarela.",
        "creme-de-leite milho-verde presunto mucarela",
      ),
      passo("No refratário, cubra com o resto dos queijos. Forno a 200 °C por 25 min.", "parmesao", {
        cue: "borbulhando nas bordas e dourado em cima",
        timer: 1500,
      }),
      passo("Espere 5 min e sirva."),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Corte o presunto em cubos, rale os queijos, escorra o milho e amasse o tomate com a mão.",
        "presunto mucarela parmesao milho-verde",
      ),
      passo(
        "Aqueça o óleo na panela média em fogo médio. Refogue a cebola por 5 minutos e o alho por 30 segundos.",
        "oleo cebola alho",
        { cue: "cebola transparente e macia", timer: 330, technique: "dourar-cebola" },
      ),
      passo(
        "Junte o tomate, {1 colher de chá} de sal e o orégano. Cozinhe por 15 minutos em fogo baixo. O molho deve ficar um pouco líquido.",
        "tomate-pelado sal oregano",
        { cue: "molho saboroso, ainda solto", timer: 900 },
      ),
      passo(
        "Ligue o forno a 200 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Ponha {5 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 18 minutos para ferver de verdade. Só então junte o sal.",
        "sal#2",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Cozinhe a massa só pela metade do tempo do pacote. Ela sai dura no centro: o forno termina. Escorra.",
        "macarrao-curto",
        { cue: "flexível, mas ainda dura no meio", timer: 300, technique: "massa-al-dente" },
      ),
      passo(
        "Na panela da massa, com o fogo desligado, misture a massa, o molho, o creme de leite, o milho, o presunto e metade da muçarela. Se parecer seco, junte {0,5 xícara} de água.",
        "macarrao-curto creme-de-leite milho-verde presunto mucarela",
      ),
      passo("Passe para o refratário, alise e cubra com o resto da muçarela e o parmesão.", "mucarela parmesao"),
      passo("Asse por 25 minutos. Se dourar rápido demais, cubra com papel-alumínio.", "", {
        cue: "borbulhando nas bordas e dourado em cima",
        timer: 1500,
      }),
      passo("Tire com luvas e espere 5 minutos: o molho assenta e a porção sai firme.", "", { timer: 300 }),
    ],
    plating: "Sirva no próprio refratário, com colher grande, para aparecer o queijo.",
    leftovers: "Reaqueça coberto, com um pouco de água.",
    storage: "Geladeira por até 3 dias; congelador por 2 meses.",
    pairings: [{ kind: "side", text: "Salada de alface e tomate" }],
  }),
  receita({
    slug: "yakisoba",
    title: "Yakisoba de carne e legumes",
    subtitle: "Legumes crocantes e molho brilhante",
    tier: "classic",
    origin: "Nipo-brasileiro",
    whyGood: "Cada coisa passa sozinha pelo fogo alto: nada cozinha no próprio vapor.",
    meals: ["dinner", "lunch"],
    cuisine: "japonesa",
    difficulty: 2,
    activeMin: 35,
    totalMin: 40,
    servings: 4,
    cost: 2,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira grande ou wok", "Panela grande", "Tigela"],
    imageAlt: "Macarrão de yakisoba com tiras de carne, brócolis, cenoura e repolho em molho escuro brilhante.",
    groups: {
      Base: `
        macarrao-yakisoba; 400 g; E base
        patinho; 350 g; E protein; em tiras finas
        amido-de-milho; 1 cs; I binder; para a carne
        brocolis; 200 g; I base; em buquezinhos pequenos
        cenoura; 100 g; I base; em rodelas finas
        repolho; 200 g; I base; em pedaços
        cebola; 1 un; I aromatic; em gomos
        gengibre; 10 g; I aromatic; ralado
        oleo; 4 cs; E fat`,
      Molho: `
        shoyu; 100 ml; E seasoning
        agua; 250 ml; E liquid
        amido-de-milho; 2 cs; E binder
        acucar; 1 cs; I sweetener`,
    },
    seasonings: [
      ["shoyu", "Shoyu", "Já salga tudo: não ponha sal antes de provar."],
      ["gengibre", "Gengibre", "Levanta o molho e corta a gordura."],
      ["+", "Gergelim", "Quer um toque a mais? Torrado, por cima."],
    ],
    variations: ["De frango ou camarão.", "Só de legumes, com tofu dourado.", "Com cogumelo shiitake."],
    steps: [
      passo("Cozinhe o macarrão, escorra bem e solte com 1 colher de óleo.", "macarrao-yakisoba oleo", {
        cue: "solto e firme",
        timer: 180,
        technique: "massa-al-dente",
      }),
      passo("Misture o molho. Passe a carne no amido.", "shoyu agua amido-de-milho acucar patinho amido-de-milho#2"),
      passo("Fogo alto: carne em duas vezes, 2 min cada. Reserve.", "patinho oleo", {
        cue: "dourada por fora",
        timer: 240,
        technique: "fogo-alto-wok",
      }),
      passo(
        "Cenoura e brócolis por 3 min. Cebola, repolho e gengibre por 2 min.",
        "cenoura brocolis cebola repolho gengibre",
        { cue: "cores vivas e ainda crocantes", timer: 300 },
      ),
      passo("Volte carne e macarrão. Molho por cima, 2 min mexendo.", "", {
        cue: "molho transparente, grosso e brilhante",
        timer: 120,
      }),
    ],
    beginner: [
      passo(
        "Corte a carne em tiras finas. Olhe os risquinhos da carne (as fibras) e corte atravessado a eles, para ficar macia. Meia hora de congelador antes facilita o corte.",
        "patinho",
      ),
      passo(
        "Lave e corte os legumes: brócolis em buquezinhos pequenos, cenoura em rodelas finas, repolho em pedaços e cebola em gomos. Rale o gengibre.",
        "brocolis cenoura repolho cebola gengibre",
      ),
      passo("Ponha {3 litros} de água para ferver na panela grande, sem sal: o shoyu já salga.", "", {
        cue: "bolhas grandes que não param",
      }),
      passo(
        "Cozinhe o macarrão 1 minuto a menos que o pacote. Escorra, misture {1 colher de sopa} do óleo e espalhe num prato grande para secar.",
        "macarrao-yakisoba oleo",
        { cue: "solto e firme", timer: 180, technique: "massa-al-dente" },
      ),
      passo(
        "Na tigela, dissolva {2 colheres de sopa} de amido na água fria e junte o shoyu e o açúcar.",
        "shoyu agua amido-de-milho#2 acucar",
      ),
      passo("Seque a carne com papel e passe em {1 colher de sopa} de amido.", "patinho amido-de-milho"),
      passo(
        "Aqueça {1 colher de sopa} de óleo em fogo alto até soltar uma fumaça leve. Espalhe metade da carne, não mexa no primeiro minuto e doure por 2 minutos. Passe para um prato limpo e repita.",
        "patinho oleo",
        { cue: "dourada por fora", timer: 240, technique: "fogo-alto-wok" },
      ),
      passo(
        "Ponha mais {1 colher de sopa} de óleo. Frite, mexendo sempre, a cenoura e o brócolis por 3 minutos. Junte a cebola, o repolho e o gengibre por 2 minutos. Se secar, pingue água.",
        "cenoura brocolis cebola repolho gengibre",
        { cue: "cores vivas e ainda crocantes", timer: 300 },
      ),
      passo(
        "Volte a carne e o macarrão. Mexa o molho de novo, porque o amido desce, e despeje.",
        "patinho macarrao-yakisoba",
      ),
      passo(
        "Levante tudo de baixo para cima com dois garfos por 2 minutos, até o molho engrossar. Sirva na hora.",
        "",
        { cue: "molho transparente, grosso e brilhante", timer: 120 },
      ),
    ],
    plating: "Tigela funda, carne e brócolis por cima.",
    leftovers: "Reaqueça na frigideira, com um gole de água.",
    storage: "Geladeira por até 2 dias.",
    pairings: [{ kind: "drink", text: "Chá gelado de limão com gengibre" }],
  }),
  receita({
    slug: "macarrao-calabresa-brocolis",
    title: "Macarrão com calabresa e brócolis",
    subtitle: "Uma panela de água para os dois",
    tier: "simple_special",
    whyGood: "O brócolis cozinha na água da massa e desmancha um pouco: vira parte do molho.",
    meals: ["dinner", "lunch"],
    cuisine: "ítalo-brasileira",
    difficulty: 1,
    activeMin: 20,
    totalMin: 25,
    servings: 4,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Frigideira grande"],
    imageAlt: "Macarrão curto com pedaços de calabresa dourada, brócolis verde e parmesão.",
    groups: {
      Prato: `
        macarrao-curto; 400 g; E base
        brocolis; 350 g; E base; em buquezinhos
        linguica-calabresa; 250 g; E protein; em cubinhos
        alho; 4 dente; E aromatic; em lâminas
        azeite; 2 cs; E fat
        pimenta-calabresa; 0.5 cc=1; O seasoning
        parmesao; 50 g; I garnish; ralado
        limao; 0.5 un; O acid; raspas e gotas
        sal; 1 cs=3; I seasoning; para {4 litros} de água`,
    },
    seasonings: [
      ["linguica-calabresa", "Calabresa", "A gordura que ela solta tempera o prato."],
      ["limao", "Limão", "Umas gotas no fim cortam a gordura."],
    ],
    variations: [
      "Com couve no lugar do brócolis.",
      "Com linguiça fresca esfarelada.",
      "Sem carne: grão-de-bico tostado.",
    ],
    steps: [
      passo("Doure a calabresa no azeite por 6 min, em fogo médio.", "linguica-calabresa azeite", {
        cue: "bordas crocantes",
        timer: 360,
      }),
      passo("Cozinhe a massa. Nos últimos 4 min, junte o brócolis.", "macarrao-curto brocolis sal", {
        cue: "brócolis verde-vivo e macio",
        timer: 540,
        technique: "massa-al-dente",
      }),
      passo("Alho e pimenta na frigideira por 1 min, em fogo baixo.", "alho pimenta-calabresa", {
        cue: "alho dourado-claro",
        timer: 60,
      }),
      passo("Massa, brócolis e {0,5 xícara} da água. 2 min em fogo alto.", "", {
        cue: "molho verde e grudado na massa",
        timer: 120,
        technique: "agua-da-massa",
      }),
      passo("Desligue: parmesão e limão.", "parmesao limao"),
    ],
    beginner: [
      passo(
        "Tire a pele da calabresa, se soltar fácil, e corte em cubinhos. Lave o brócolis e separe em buquezinhos. Corte o alho em lâminas e rale o parmesão.",
        "linguica-calabresa brocolis alho",
      ),
      passo("Lave o limão, raspe a parte verde da casca e guarde uma metade para espremer.", "limao"),
      passo(
        "Ponha {4 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 15 minutos para ferver de verdade. Só então junte o sal.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Aqueça o azeite na frigideira em fogo médio. Doure a calabresa por 6 minutos, deixando criar cor antes de mexer. Se soltar gordura demais, tire um pouco.",
        "linguica-calabresa azeite",
        { cue: "bordas crocantes", timer: 360 },
      ),
      passo(
        "Ponha a massa na água e mexa. Quando faltarem 4 minutos para o tempo do pacote, junte o brócolis na mesma panela.",
        "macarrao-curto brocolis",
        { cue: "brócolis verde-vivo e macio", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Baixe o fogo da frigideira e junte o alho e a pimenta à calabresa. Mexa por 1 minuto.",
        "alho pimenta-calabresa",
        { cue: "alho dourado-claro", timer: 60 },
      ),
      passo(
        "Junte a massa, o brócolis e {0,5 xícara} da água guardada. Aumente o fogo e mexa por 2 minutos, amassando alguns buquezinhos com a colher.",
        "macarrao-curto brocolis",
        { cue: "molho verde e grudado na massa", timer: 120, technique: "agua-da-massa" },
      ),
      passo(
        "Desligue. Misture o parmesão, as raspas e umas gotas do limão. Prove antes de pôr sal e sirva.",
        "parmesao limao",
      ),
    ],
    plating: "Calabresa e buquezinhos inteiros por cima, parmesão.",
    leftovers: "Boa fria, na marmita.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", text: "Tomate fatiado com azeite" }],
  }),
  receita({
    slug: "macarrao-cremoso-frango",
    title: "Macarrão cremoso de frango na panela única",
    subtitle: "Uma panela só, sem escorrer",
    tier: "simple_special",
    whyGood: "A massa cozinha no próprio molho: o amido fica todo ali e deixa cremoso.",
    meals: ["dinner", "lunch"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 20,
    totalMin: 35,
    servings: 4,
    cost: 2,
    moods: ["quick", "comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela larga e funda"],
    imageAlt: "Prato fundo de macarrão curto cremoso com cubos de frango dourado, espinafre e parmesão.",
    groups: {
      Panela: `
        peito-de-frango; 500 g; E protein; em cubos de 2 cm
        oleo; 2 cs; E fat
        cebola; 1 un; E aromatic; picada
        alho; 3 dente; E aromatic; picado
        paprica-defumada; 1 cc; I seasoning
        macarrao-curto; 350 g; E base
        agua; 900 ml; E liquid; quente
        sal; 1.5 cc; I seasoning
        espinafre; 100 g; O garnish
        creme-de-leite; 200 g; I liquid
        parmesao; 50 g; I garnish; ralado`,
    },
    seasonings: [
      ["paprica-defumada", "Páprica defumada", "Cor e um fundo de churrasco."],
      ["parmesao", "Parmesão", "Engrossa e salga no fim."],
      ["+", "Mostarda", "Quer um toque a mais? Uma colher de chá com o creme."],
    ],
    variations: ["Com cogumelos.", "Com tomate pelado no lugar de parte da água.", "Com milho e requeijão."],
    steps: [
      passo("Doure o frango no óleo em fogo alto por 6 min. Reserve.", "peito-de-frango oleo paprica-defumada sal", {
        cue: "dourado por fora",
        timer: 360,
        technique: "selar-frango",
      }),
      passo("Cebola por 4 min, alho por 30 s.", "cebola alho", { cue: "cebola transparente", timer: 270 }),
      passo("Massa crua, água quente e sal. Tampe, fogo médio, 11 min.", "macarrao-curto agua", {
        cue: "massa al dente e pouco líquido no fundo",
        timer: 660,
        technique: "agua-da-massa",
      }),
      passo("Volte o frango, com espinafre e creme. 3 min em fogo baixo.", "espinafre creme-de-leite", {
        cue: "molho cremoso e frango branco por dentro",
        timer: 180,
      }),
      passo("Desligue e junte o parmesão.", "parmesao"),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Seque o frango com papel, corte em cubos de 2 cm e tempere com a páprica e metade do sal.",
        "peito-de-frango paprica-defumada sal",
        {
          warning:
            "Depois de cortar frango cru, lave as mãos, a faca e a tábua com água e sabão antes de tocar em outro alimento.",
        },
      ),
      passo("Lave o espinafre. Rale o parmesão. Ponha a água para esquentar.", "espinafre parmesao agua"),
      passo(
        "Aqueça o óleo na panela em fogo alto. Doure metade do frango por 3 minutos, virando uma vez. Tire e repita com o resto. Reserve num prato limpo.",
        "peito-de-frango oleo",
        { cue: "dourado por fora", timer: 360, technique: "selar-frango" },
      ),
      passo(
        "Baixe para fogo médio. Refogue a cebola por 4 minutos, raspando o dourado do fundo, e o alho por 30 segundos.",
        "cebola alho",
        { cue: "cebola transparente", timer: 270 },
      ),
      passo(
        "Junte a massa crua, a água quente e o resto do sal. A água deve quase cobrir a massa. Tampe e cozinhe por 11 minutos em fogo médio, mexendo a cada 2.",
        "macarrao-curto agua sal",
        { cue: "massa al dente e pouco líquido no fundo", timer: 660, technique: "agua-da-massa" },
      ),
      passo(
        "Prove um pedaço. Se ainda estiver duro e a água tiver acabado, junte {0,5 xícara} de água quente e cozinhe mais 2 minutos.",
        "",
        { cue: "massa firme e pouco líquido no fundo" },
      ),
      passo(
        "Volte o frango com o caldinho. Junte o espinafre e o creme de leite e mexa por 3 minutos em fogo baixo. Corte um cubo para conferir se não há rosa.",
        "peito-de-frango espinafre creme-de-leite",
        { cue: "molho cremoso e frango branco por dentro", timer: 180 },
      ),
      passo("Desligue, misture o parmesão e espere 2 minutos: o molho engrossa. Prove o sal e sirva.", "parmesao", {
        timer: 120,
      }),
    ],
    plating: "Leve a panela à mesa, com parmesão por cima.",
    leftovers: "Solte com leite ao reaquecer.",
    storage: "Geladeira por até 3 dias.",
    safety: "Frango pronto: 74 °C no centro, sem partes rosadas.",
    pairings: [{ kind: "side", text: "Salada de folhas" }],
  }),
  receita({
    slug: "salada-de-macarrao",
    title: "Salada de macarrão com atum",
    subtitle: "Fria, para marmita e dia quente",
    tier: "simple_special",
    whyGood: "Molho de iogurte com limão no lugar de um pote de maionese: leve e não pesa no calor.",
    meals: ["lunch", "dinner", "snack"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 20,
    totalMin: 30,
    servings: 4,
    cost: 1,
    moods: ["light", "quick", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela grande", "Tigela grande", "Escorredor"],
    imageAlt: "Salada fria de macarrão curto com atum, tomate, milho, azeitona preta e salsinha.",
    groups: {
      Salada: `
        macarrao-curto; 300 g; E base; tipo parafuso
        atum-em-conserva; 240 g; E protein; escorrido
        tomate; 200 g; I base; em cubos, sem sementes
        milho-verde; 150 g; I base; escorrido
        azeitona-preta; 60 g; I base; fatiada
        cebola-roxa; 60 g; I aromatic; picada fina
        salsinha; 4 cs; I garnish; picada
        sal; 1 cs=3; I seasoning; para {3 litros} de água`,
      Molho: `
        iogurte-natural; 170 g; E liquid
        maionese; 2 cs; I fat
        mostarda; 1 cc; I seasoning
        limao; 2 cs=30; E acid; só o suco
        azeite; 1 cs; I fat
        pimenta-do-reino; 0.25 cc; O seasoning`,
    },
    seasonings: [
      ["limao", "Limão", "Frio pede mais acidez: prove de novo antes de servir."],
      ["mostarda", "Mostarda", "Ajuda o molho a não separar."],
    ],
    variations: ["Com frango desfiado.", "Vegetariana: grão-de-bico.", "Com muçarela em cubos e manjericão."],
    steps: [
      passo("Cozinhe a massa pelo tempo do pacote e passe na água fria.", "macarrao-curto sal", {
        cue: "macia, sem centro duro",
        timer: 600,
        technique: "escorrer-bem",
      }),
      passo("Misture os ingredientes do molho.", "iogurte-natural maionese mostarda limao azeite pimenta-do-reino"),
      passo(
        "Junte tudo, com o atum por último.",
        "tomate milho-verde azeitona-preta cebola-roxa salsinha atum-em-conserva",
      ),
      passo("Geladeira por 10 min e sirva."),
    ],
    beginner: [
      passo(
        "Ponha {3 litros} de água na panela grande, tampe e leve ao fogo alto. Leva uns 12 minutos para ferver de verdade. Só então junte o sal.",
        "sal",
        { cue: "bolhas grandes, que não param quando você mexe" },
      ),
      passo(
        "Cozinhe a massa pelo tempo completo do pacote, até ficar macia: ela endurece na geladeira.",
        "macarrao-curto",
        { cue: "macia, sem centro duro", timer: 600, technique: "escorrer-bem" },
      ),
      passo(
        "Escorra e passe na água fria até esfriar. Balance bem o escorredor, para não aguar o molho.",
        "macarrao-curto",
        { technique: "escorrer-bem" },
      ),
      passo(
        "Tire as sementes do tomate e corte em cubos. Pique a cebola roxa e a salsinha, fatie as azeitonas, escorra o milho e esprema o limão.",
        "tomate cebola-roxa salsinha azeitona-preta milho-verde",
      ),
      passo("Abra o atum e escorra, apertando até parar de pingar.", "atum-em-conserva", {
        warning: "A borda da lata corta: cuidado com os dedos.",
      }),
      passo(
        "Na tigela grande, misture o iogurte, a maionese, a mostarda, o limão, o azeite e a pimenta. Prove: o molho deve estar um pouco mais forte do que você quer no fim. Guarde {3 colheres de sopa}.",
        "iogurte-natural maionese mostarda limao azeite pimenta-do-reino",
      ),
      passo(
        "Junte a massa e os legumes e misture. O atum entra por último, virando de baixo para cima, para não virar pasta.",
        "macarrao-curto tomate milho-verde azeitona-preta cebola-roxa salsinha atum-em-conserva",
      ),
      passo("Cubra e leve à geladeira por 10 minutos.", "", { timer: 600 }),
      passo("Na hora de servir, misture o molho guardado e prove o sal.", "sal"),
    ],
    plating: "Travessa rasa, salsinha e azeitonas por cima.",
    leftovers: "Melhor no dia seguinte.",
    storage: "Geladeira por até 2 dias. Não congela.",
    safety: "Não deixe fora da geladeira por mais de 2 horas.",
    pairings: [{ kind: "drink", text: "Limonada" }],
  }),
];
