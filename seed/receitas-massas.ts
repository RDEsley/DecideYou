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
        sal; 1 cs=3; I seasoning; para 4 litros de água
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
      passo(
        "Aqueça o azeite com o alho em fogo baixo por 3 min.",
        "Comece com tudo frio. O alho deve chiar de leve e ficar dourado-claro. Se escurecer, troque.",
        "azeite alho",
        { cue: "alho dourado-claro e cheiro doce", timer: 180, mistake: "Fogo alto queima o alho e amarga o molho." },
      ),
      passo(
        "Junte o tomate, os talos de manjericão e o sal. Fogo baixo por 25 min.",
        "Deixe borbulhar de leve, com a panela meio tampada por causa dos respingos. Mexa de vez em quando.",
        "tomate-pelado manjericao sal",
        { cue: "o azeite volta à superfície e a colher deixa rastro no fundo", timer: 1500 },
      ),
      passo(
        "Cozinhe a massa 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Ponha a massa quando a água estiver fervendo forte e mexa no primeiro minuto para não grudar.",
        "espaguete",
        { cue: "firme, com um pontinho branco no centro", timer: 480, technique: "massa-al-dente" },
      ),
      passo(
        "Termine a massa no molho por 2 min, com um pouco da água guardada.",
        "Retire o alho e os talos. Junte a massa ao molho, regue com a água aos poucos e mexa sem parar.",
        "",
        { cue: "o molho abraça o fio e não escorre", timer: 120, technique: "agua-da-massa" },
      ),
      passo("Sirva com as folhas de manjericão e o parmesão.", "Rasgue as folhas com a mão.", "manjericao parmesao"),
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
        sal; 1 cc=2; I seasoning; para 1,5 litro de água`,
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
      passo(
        "Toste a pimenta na frigideira seca por 1 min.",
        "Fogo médio, mexendo. Quando o cheiro subir, desligue.",
        "pimenta-do-reino",
        { cue: "perfume forte, sem fumaça", timer: 60, technique: "tostar-especiarias" },
      ),
      passo(
        "Cozinhe a massa em pouca água, 2 min a menos que o pacote.",
        "Use cerca de 1,5 litro: com menos água ela fica mais cheia de amido, que segura o molho. Guarde 2 xícaras.",
        "espaguete sal",
        { cue: "firme no centro e água bem turva", timer: 480, technique: "agua-da-massa" },
      ),
      passo(
        "Misture o queijo com 5 colheres da água morna até virar pasta.",
        "Espere a água esfriar 2 minutos antes de usar. Ponha aos poucos e mexa até ficar como um creme grosso.",
        "pecorino",
        { technique: "queijo-sem-grumo", mistake: "Água fervendo empelota o queijo na hora." },
      ),
      passo(
        "Passe a massa para a frigideira com meia xícara da água. Fogo médio por 1 min.",
        "Mexa com a pimenta até restar um líquido leitoso no fundo.",
        "",
        { cue: "líquido branco e levemente grosso", timer: 60 },
      ),
      passo(
        "Fora do fogo, junte o creme de queijo e mexa rápido.",
        "Espere 30 segundos com o fogo desligado. Se ficar grosso demais, pingue mais água morna.",
        "",
        { mistake: "Com o fogo ligado o queijo vira borracha." },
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
        sal; 1 cs=3; I seasoning; para 4 litros de água`,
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
      passo(
        "Doure o guanciale em frigideira fria, fogo médio-baixo, por 8 min.",
        "Sem óleo: a própria gordura derrete. Mexa de vez em quando e reserve metade das tiras para o final.",
        "guanciale",
        { cue: "tiras douradas e crocantes nas bordas", timer: 480 },
      ),
      passo(
        "Vinho na frigideira. Raspe o fundo e deixe secar.",
        "Afaste o rosto por causa do vapor. Espere o cheiro de álcool sumir.",
        "vinho-branco",
        { cue: "quase sem líquido e sem cheiro de álcool", timer: 90 },
      ),
      passo(
        "Junte o tomate e a pimenta. Fogo médio-baixo por 15 min.",
        "Não ponha sal ainda: o guanciale e o queijo já salgam.",
        "tomate-pelado pimenta-calabresa",
        { cue: "molho grosso, com gordura brilhando em volta", timer: 900 },
      ),
      passo(
        "Cozinhe a massa 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Comece quando faltarem 10 minutos para o molho ficar pronto.",
        "espaguete sal",
        { cue: "firme no centro", timer: 480, technique: "massa-al-dente" },
      ),
      passo(
        "Termine a massa no molho por 2 min. Desligue e junte o pecorino.",
        "Regue com a água guardada se precisar. O queijo entra fora do fogo, para não empelotar.",
        "pecorino",
        { cue: "molho grudado no fio", timer: 120, technique: "agua-da-massa" },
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
        sal; 1 cs=3; I seasoning; para 4 litros de água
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
      passo(
        "Alho no azeite frio, fogo baixo por 3 min. Junte a pimenta por 30 s.",
        "A pimenta queima rápido: ponha só quando o alho já estiver dourado-claro.",
        "azeite alho pimenta-calabresa",
        { cue: "azeite alaranjado e perfumado", timer: 210, mistake: "Pimenta queimada amarga e faz tossir." },
      ),
      passo("Tomate e sal. Fogo médio por 12 min.", "Mexa de vez em quando, até engrossar.", "tomate-pelado sal", {
        cue: "molho grosso, com azeite nas bordas",
        timer: 720,
      }),
      passo(
        "Cozinhe o penne 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Faça isso enquanto o molho apura.",
        "macarrao-curto",
        { cue: "firme ao morder", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Junte tudo por 2 min em fogo alto, com um pouco da água.",
        "Mexa até o molho entrar nos furos da massa.",
        "",
        { cue: "penne brilhante e coberto", timer: 120, technique: "agua-da-massa" },
      ),
      passo("Desligue e misture a salsinha.", "Prove o sal agora.", "salsinha"),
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
        anchova; 20 g; I protein; cerca de 5 filés
        pimenta-calabresa; 0.5 cc=1; I seasoning
        tomate-pelado; 600 g; E base; amassado
        azeitona-preta; 80 g; E base; sem caroço, rasgada
        alcaparra; 25 g; E seasoning; lavada`,
      Massa: `
        espaguete; 400 g; E base
        sal; 1 cs=3; I seasoning; para 4 litros de água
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
        "Amasse os filés com a colher até sumirem. Junte a pimenta no final.",
        "azeite alho anchova pimenta-calabresa",
        { cue: "anchova desmanchada e alho claro", timer: 180, mistake: "Alho escuro amarga o prato todo." },
      ),
      passo(
        "Junte tomate, azeitona e alcaparra. Fogo médio por 12 min.",
        "Não ponha sal: azeitona, alcaparra e anchova já têm bastante.",
        "tomate-pelado azeitona-preta alcaparra",
        { cue: "molho encorpado", timer: 720 },
      ),
      passo(
        "Cozinhe a massa 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Use menos sal na água do que o normal.",
        "espaguete sal",
        { cue: "firme no centro", timer: 480, technique: "massa-al-dente" },
      ),
      passo("Massa no molho por 2 min. Salsinha e sirva.", "Solte com um pouco da água guardada.", "salsinha", {
        cue: "molho preso no fio",
        timer: 120,
        technique: "agua-da-massa",
      }),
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
        sal; 1 cc=2; I seasoning; para 2 litros de água`,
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
      passo(
        "Cozinhe a massa 1 min a menos que o pacote. Guarde 1 xícara da água.",
        "Mexa no começo: o fettuccine gruda fácil.",
        "fettuccine sal",
        { cue: "macia por fora, firme no centro", timer: 420, technique: "massa-al-dente" },
      ),
      passo(
        "Na frigideira, em fogo baixo, derreta a manteiga com meia xícara da água.",
        "Gire a frigideira até a mistura ficar leitosa. Não deixe ferver forte.",
        "manteiga",
        { cue: "líquido amarelo-claro e uniforme", timer: 60 },
      ),
      passo(
        "Junte a massa e desligue o fogo. Parmesão aos poucos, mexendo sem parar.",
        "Um punhado de cada vez, esperando derreter. Se secar, mais uma colher da água.",
        "parmesao",
        {
          technique: "queijo-sem-grumo",
          mistake: "Pôr o queijo todo de uma vez, no fogo: ele vira um bolo no fundo.",
        },
      ),
      passo("Pimenta por cima e sirva na hora.", "O molho engrossa em poucos minutos.", "pimenta-do-reino"),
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
        sal; 1 cs=3; I seasoning; para 4 litros de água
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
      passo(
        "Refogue a cebola no azeite por 5 min. Alho por 30 s.",
        "Fogo médio, até a cebola ficar transparente.",
        "azeite cebola alho",
        { cue: "cebola macia e transparente", timer: 330, technique: "dourar-cebola" },
      ),
      passo(
        "Extrato por 1 min. Tomate e sal por 10 min.",
        "Frite o extrato mexendo, até escurecer um pouco. Só então ponha o tomate.",
        "extrato-de-tomate tomate-pelado sal",
        { cue: "molho grosso e vermelho-escuro", timer: 660 },
      ),
      passo(
        "Cozinhe o penne 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Enquanto o molho apura.",
        "macarrao-curto",
        { cue: "firme ao morder", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Fogo baixo: creme, massa e um pouco da água. 1 min.",
        "Não deixe ferver forte depois do creme.",
        "creme-de-leite",
        { cue: "molho rosado e liso", timer: 60, mistake: "Fervura forte pode talhar o creme." },
      ),
      passo("Parmesão e manjericão. Sirva.", "Prove o sal depois do queijo.", "parmesao manjericao"),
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
        sal; 1 cs=3; I seasoning; para 4 litros de água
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
      passo(
        "Forno a 220 °C. Berinjela com azeite e sal, espalhada, por 25 min.",
        "Uma camada só, com espaço entre os cubos. Vire na metade do tempo.",
        "berinjela azeite sal",
        { cue: "bordas bem douradas e centro macio", timer: 1500, technique: "legumes-assados" },
      ),
      passo(
        "Alho no azeite por 1 min. Tomate por 15 min em fogo médio-baixo.",
        "Faça enquanto a berinjela assa.",
        "alho tomate-pelado",
        { cue: "molho grosso", timer: 960 },
      ),
      passo(
        "Cozinhe a massa 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Água fervendo forte e salgada.",
        "macarrao-curto",
        { cue: "firme ao morder", timer: 540, technique: "massa-al-dente" },
      ),
      passo("Massa e metade da berinjela no molho, 2 min.", "Solte com a água guardada.", "", {
        cue: "molho brilhante e preso na massa",
        timer: 120,
      }),
      passo(
        "Finalize com o resto da berinjela, ricota e manjericão.",
        "Rasgue as folhas na hora.",
        "ricota manjericao",
      ),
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
      passo(
        "Cozinhe a massa 2 min a menos que o pacote. Guarde 1 xícara da água.",
        "Comece por ela: o resto é muito rápido.",
        "espaguete sal",
        { cue: "firme no centro", timer: 480, technique: "massa-al-dente" },
      ),
      passo(
        "Azeite bem quente: camarão, 1 min de cada lado. Reserve.",
        "Seque com papel e tempere com uma pitada de sal. Não encha demais a frigideira.",
        "camarao azeite",
        {
          cue: "rosado e curvado em C",
          timer: 120,
          technique: "ponto-camarao",
          mistake: "Camarão em O passou do ponto.",
        },
      ),
      passo(
        "Fogo baixo: manteiga e alho por 1 min. Vinho até reduzir à metade.",
        "Junte a pimenta com o alho e raspe o fundo da frigideira.",
        "manteiga alho vinho-branco pimenta-calabresa",
        { cue: "sem cheiro de álcool", timer: 150 },
      ),
      passo("Massa com meia xícara da água, 1 min em fogo alto.", "Mexa sem parar até o líquido engrossar.", "", {
        cue: "molho brilhante que gruda no fio",
        timer: 60,
        technique: "agua-da-massa",
      }),
      passo(
        "Desligue. Volte o camarão, com suco e raspas de limão e salsinha.",
        "Comece com metade do suco e prove.",
        "limao salsinha",
      ),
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
        sal; 1 cs=3; I seasoning; para 4 litros de água`,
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
      passo(
        "Cozinhe a massa 1 min a menos que o pacote. Guarde 1 xícara da água.",
        "Comece o molho enquanto a água esquenta.",
        "macarrao-curto sal",
        { cue: "firme ao morder", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Derreta a manteiga e cozinhe a farinha por 1 min.",
        "Fogo médio-baixo, mexendo com o batedor. Não precisa dourar.",
        "manteiga farinha-de-trigo",
        { cue: "espuma clara, com cheiro de biscoito", timer: 60, technique: "molho-branco" },
      ),
      passo(
        "Leite aos poucos, batendo. Cozinhe 5 min.",
        "Ponha um gole, misture até ficar liso, repita. Depois mexa até engrossar.",
        "leite",
        { cue: "cobre as costas da colher", timer: 300, mistake: "Leite de uma vez só forma grumos." },
      ),
      passo(
        "Fogo desligado: junte os queijos e mexa até derreter.",
        "Comece pela muçarela. O calor da panela basta. Só prove o sal depois.",
        "mucarela gorgonzola requeijao parmesao noz-moscada pimenta-do-reino",
        { technique: "queijo-sem-grumo" },
      ),
      passo("Misture a massa e ajuste com a água guardada.", "O molho deve escorrer devagar da colher."),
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
      passo(
        "Doure a carne em fogo alto por 8 min. Reserve.",
        "Espalhe e não mexa nos primeiros 3 minutos. A água que soltar precisa secar.",
        "azeite carne-moida",
        { cue: "marrom e chiando, sem líquido", timer: 480, technique: "selar-carne" },
      ),
      passo(
        "Cebola e cenoura por 6 min, alho por 30 s. Volte a carne, tomate, água e sal. 25 min em fogo baixo.",
        "O molho deve ficar mais solto que o de macarrão: a massa vai absorver.",
        "cebola cenoura alho tomate-pelado agua sal",
        { cue: "molho solto e saboroso", timer: 1500 },
      ),
      passo(
        "Molho branco: manteiga e farinha por 1 min, leite aos poucos, 6 min mexendo.",
        "Tempere com noz-moscada e uma pitada de sal. Deixe mais fino que mingau.",
        "manteiga farinha-de-trigo leite noz-moscada",
        { cue: "cobre as costas da colher", timer: 420, technique: "molho-branco" },
      ),
      passo(
        "Monte: molho de carne, massa, carne, branco e muçarela. Repita 3 ou 4 vezes.",
        "Comece com molho no fundo para não grudar. Termine com molho branco, muçarela e parmesão. Cubra toda a massa.",
        "massa-de-lasanha mucarela parmesao",
        { mistake: "Pontas de massa sem molho ficam duras." },
      ),
      passo(
        "Forno a 200 °C: 25 min com alumínio e 15 min sem.",
        "O alumínio não deve encostar no queijo. Teste com a faca no centro.",
        "",
        {
          cue: "faca entra fácil e o topo está dourado",
          timer: 2400,
          warning: "Borbulha forte: use luvas e assadeira embaixo.",
        },
      ),
      passo("Espere 15 min antes de cortar.", "É o que faz a fatia sair inteira."),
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
      passo(
        "Asse as batatas inteiras e furadas a 200 °C por 1 h.",
        "Fure com o garfo. Estão prontas quando a faca entra sem esforço.",
        "batata",
        { cue: "macias até o centro e casca seca", timer: 3600 },
      ),
      passo(
        "Faça o sugo: azeite, alho e tomate, 20 min em fogo baixo.",
        "Tempere com uma pitada de sal e retire o alho no fim.",
        "azeite alho tomate-pelado",
        { cue: "molho grosso e brilhante", timer: 1200 },
      ),
      passo(
        "Esprema as batatas ainda quentes e deixe o vapor sair por 5 min.",
        "Segure com um pano e descasque. Não use liquidificador: vira cola.",
        "",
        { technique: "nhoque-leve", warning: "A batata sai muito quente: use um pano para segurar." },
      ),
      passo(
        "Junte gemas, parmesão, sal e farinha. Una sem sovar.",
        "Ponha a farinha em duas vezes. Pare assim que a massa não grudar na mão.",
        "gema parmesao sal farinha-de-trigo",
        { mistake: "Sovar ou pôr farinha demais deixa o nhoque pesado." },
      ),
      passo(
        "Faça rolinhos de 2 cm e corte em pedaços. Teste um na água antes.",
        "Se o teste desmanchar, junte mais uma colher de farinha à massa.",
      ),
      passo(
        "Cozinhe em levas na água fervendo. Subiu, espere 20 s e tire.",
        "Use a escumadeira e passe direto para o molho.",
        "",
        { cue: "nhoques boiando", timer: 120 },
      ),
      passo(
        "Envolva no molho com cuidado. Manjericão e parmesão.",
        "Balance a frigideira em vez de mexer.",
        "manjericao",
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
        sal; 1 cs=3; I seasoning; para 5 litros de água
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
        "O molho precisa ficar um pouco líquido.",
        "oleo cebola alho tomate-pelado sal oregano",
        { cue: "molho saboroso, ainda solto", timer: 900, technique: "dourar-cebola" },
      ),
      passo(
        "Cozinhe a massa pela metade do tempo do pacote e escorra.",
        "Ela deve estar dura no centro: o forno termina.",
        "macarrao-curto",
        { cue: "flexível, mas ainda dura no meio", timer: 300, technique: "massa-al-dente" },
      ),
      passo(
        "Misture massa, molho, creme, milho, presunto e metade da muçarela.",
        "Se parecer seco, ponha meia xícara de água.",
        "creme-de-leite milho-verde presunto mucarela",
      ),
      passo(
        "No refratário, cubra com o resto dos queijos. Forno a 200 °C por 25 min.",
        "Se dourar rápido demais, cubra com alumínio.",
        "parmesao",
        { cue: "borbulhando nas bordas e dourado em cima", timer: 1500 },
      ),
      passo("Espere 5 min e sirva.", "O molho assenta e a porção sai mais firme."),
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
        brocolis; 200 g; I base; em floretes pequenos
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
      passo(
        "Cozinhe o macarrão, escorra bem e solte com 1 colher de óleo.",
        "Siga o tempo do pacote, menos 1 minuto. Espalhe para secar.",
        "macarrao-yakisoba oleo",
        { cue: "solto e firme", timer: 180, technique: "massa-al-dente" },
      ),
      passo(
        "Misture o molho. Passe a carne no amido.",
        "Mexa o molho de novo antes de usar: o amido desce.",
        "shoyu agua amido-de-milho acucar patinho",
      ),
      passo(
        "Fogo alto: carne em duas levas, 2 min cada. Reserve.",
        "Frigideira soltando fumaça leve. Não mexa no primeiro minuto.",
        "patinho oleo",
        { cue: "dourada por fora", timer: 240, technique: "fogo-alto-wok" },
      ),
      passo(
        "Cenoura e brócolis por 3 min. Cebola, repolho e gengibre por 2 min.",
        "Dos mais duros aos mais macios. Se secar, um gole de água.",
        "cenoura brocolis cebola repolho gengibre",
        { cue: "cores vivas e ainda crocantes", timer: 300 },
      ),
      passo(
        "Volte carne e macarrão. Molho por cima, 2 min mexendo.",
        "Levante de baixo para cima com dois utensílios.",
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
        brocolis; 350 g; E base; em floretes
        linguica-calabresa; 250 g; E protein; em cubinhos
        alho; 4 dente; E aromatic; em lâminas
        azeite; 2 cs; E fat
        pimenta-calabresa; 0.5 cc=1; O seasoning
        parmesao; 50 g; I garnish; ralado
        limao; 0.5 un; O acid; raspas e gotas
        sal; 1 cs=3; I seasoning; para 4 litros de água`,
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
      passo(
        "Doure a calabresa no azeite por 6 min, em fogo médio.",
        "Deixe criar cor antes de mexer. Se soltar gordura demais, tire um pouco.",
        "linguica-calabresa azeite",
        { cue: "bordas crocantes", timer: 360 },
      ),
      passo(
        "Cozinhe a massa. Nos últimos 4 min, junte o brócolis.",
        "Tudo na mesma panela. Guarde 1 xícara da água antes de escorrer.",
        "macarrao-curto brocolis sal",
        { cue: "brócolis verde-vivo e macio", timer: 540, technique: "massa-al-dente" },
      ),
      passo("Alho e pimenta na frigideira por 1 min, em fogo baixo.", "Junto da calabresa.", "alho pimenta-calabresa", {
        cue: "alho dourado-claro",
        timer: 60,
      }),
      passo("Massa, brócolis e meia xícara da água. 2 min em fogo alto.", "Amasse alguns floretes com a colher.", "", {
        cue: "molho verde e grudado na massa",
        timer: 120,
        technique: "agua-da-massa",
      }),
      passo("Desligue: parmesão e limão.", "Prove o sal: a calabresa já salga.", "parmesao limao"),
    ],
    plating: "Calabresa e floretes inteiros por cima, parmesão.",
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
      passo(
        "Doure o frango no óleo em fogo alto por 6 min. Reserve.",
        "Seque e tempere com parte do sal e a páprica. Faça em duas levas.",
        "peito-de-frango oleo paprica-defumada sal",
        { cue: "dourado por fora", timer: 360, technique: "selar-frango" },
      ),
      passo("Cebola por 4 min, alho por 30 s.", "Na mesma panela, raspando o dourado do fundo.", "cebola alho", {
        cue: "cebola transparente",
        timer: 270,
      }),
      passo(
        "Massa crua, água quente e sal. Tampe, fogo médio, 11 min.",
        "A água deve quase cobrir a massa. Mexa a cada 2 minutos, para não grudar no fundo.",
        "macarrao-curto agua",
        { cue: "massa al dente e pouco líquido no fundo", timer: 660, technique: "agua-da-massa" },
      ),
      passo(
        "Volte o frango, com espinafre e creme. 3 min em fogo baixo.",
        "Corte um cubo: o frango não pode estar rosado.",
        "espinafre creme-de-leite",
        { cue: "molho cremoso e frango branco por dentro", timer: 180 },
      ),
      passo("Desligue e junte o parmesão.", "Descanse 2 minutos: o molho engrossa.", "parmesao"),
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
        sal; 1 cs=3; I seasoning; para 3 litros de água`,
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
      passo(
        "Cozinhe a massa pelo tempo do pacote e passe na água fria.",
        "Aqui vale cozinhar até o fim: ela endurece na geladeira. A água fria interrompe o cozimento.",
        "macarrao-curto sal",
        { cue: "macia, sem centro duro", timer: 600, technique: "escorrer-bem" },
      ),
      passo(
        "Misture os ingredientes do molho.",
        "Prove: deve estar um pouco mais ácido e salgado do que você quer no fim.",
        "iogurte-natural maionese mostarda limao azeite pimenta-do-reino",
      ),
      passo(
        "Junte tudo, com o atum por último.",
        "Misture de baixo para cima para o atum não virar pasta.",
        "tomate milho-verde azeitona-preta cebola-roxa salsinha atum-em-conserva",
      ),
      passo("Geladeira por 10 min e sirva.", "Guarde um pouco do molho para soltar na hora."),
    ],
    plating: "Travessa rasa, salsinha e azeitonas por cima.",
    leftovers: "Melhor no dia seguinte.",
    storage: "Geladeira por até 2 dias. Não congela.",
    safety: "Não deixe fora da geladeira por mais de 2 horas.",
    pairings: [{ kind: "drink", text: "Limonada" }],
  }),
];
