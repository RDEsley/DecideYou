import { passo, receita } from "./escrita";

/** Lanches e petiscos. */
export const LANCHE = [
  receita({
    slug: "bolo-de-cenoura",
    title: "Bolo de cenoura com cobertura de chocolate",
    subtitle: "Macio, com casquinha que quebra",
    tier: "classic",
    origin: "Clássico brasileiro",
    whyGood: "A farinha entra na mão, fora do liquidificador: é o que separa o bolo fofo do solado.",
    meals: ["snack", "breakfast"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 20,
    totalMin: 70,
    servings: 12,
    cost: 1,
    moods: ["comfort"],
    equipment: ["blender", "oven", "stove"],
    utensils: ["Liquidificador", "Tigela", "Forma de 20 × 30 cm", "Panela pequena"],
    imageAlt: "Pedaço de bolo de cenoura laranja vivo com cobertura de chocolate brilhante e rachada.",
    groups: {
      Massa: `
        cenoura; 250 g; E base; descascada, em rodelas
        ovo; 3 un; E binder
        oleo; 180 ml; E fat
        acucar; 1.5 xic; E sweetener
        farinha-de-trigo; 2 xic; E base; peneirada
        fermento-quimico; 1 cs; E leavening
        sal; pitada; I seasoning`,
      Cobertura: `
        cacau-em-po; 4 cs; I base
        acucar; 6 cs; I sweetener
        manteiga; 2 cs; I fat
        leite; 4 cs; I liquid`,
    },
    seasonings: [
      ["sal", "Pitada de sal", "Equilibra o doce e realça a cenoura."],
      ["cacau-em-po", "Cacau em pó", "Mais amargo que achocolatado, não deixa a cobertura enjoativa."],
      ["+", "Café na cobertura", "Quer um toque a mais? Uma colher de chá de café solúvel aprofunda o chocolate."],
    ],
    variations: [
      "Cobertura cremosa: ganache de chocolate meio amargo com creme de leite.",
      "De laranja: raspas na massa e calda de suco com açúcar.",
      "Cupcakes: forminhas, 20 a 25 minutos de forno.",
      "Sem leite: cobertura com água e óleo no lugar de leite e manteiga.",
    ],
    steps: [
      passo("Forno a 180 °C. Unte e enfarinhe a forma."),
      passo("Bata cenoura, ovos, óleo e açúcar por 4 min.", "cenoura ovo oleo acucar", {
        timer: 240,
        mistake: "Pôr cenoura demais: o bolo fica baixo e pesado. Pese se puder.",
      }),
      passo("Misture a farinha e o sal à mão, depois o fermento.", "farinha-de-trigo sal fermento-quimico"),
      passo("Asse 35 a 45 min.", "", {
        cue: "palito limpo e o bolo volta quando você aperta de leve",
        timer: 2400,
        technique: "ponto-bolo",
      }),
      passo("Ferva a cobertura por 3 a 4 min e despeje no bolo ainda morno.", "cacau-em-po acucar#2 manteiga leite", {
        cue: "bolhas grossas, calda que cai da colher em fita",
        timer: 200,
        warning: "Calda fervendo queima: mexa com colher de cabo longo.",
      }),
    ],
    beginner: [
      passo(
        "Ligue o forno a 180 °C. Passe óleo na forma com um papel, inclusive nos cantos. Polvilhe farinha, gire para cobrir tudo e bata na pia para tirar o excesso.",
      ),
      passo(
        "Descasque as cenouras e corte em rodelas finas. Pese, se puder. Peneire a farinha numa tigela.",
        "cenoura farinha-de-trigo",
      ),
      passo(
        "Ponha os ovos e o óleo no liquidificador. Junte a cenoura aos poucos e depois o açúcar. Bata por 4 minutos, até não sobrar pedacinho.",
        "cenoura ovo oleo acucar",
        { timer: 240, mistake: "Pôr cenoura demais: o bolo fica baixo e pesado. Pese se puder." },
      ),
      passo(
        "Passe o creme para uma tigela grande. Junte a farinha e o sal em duas vezes, mexendo com a colher só até sumir.",
        "farinha-de-trigo sal",
      ),
      passo(
        "Junte o fermento por último e misture devagar, de baixo para cima. Despeje na forma na mesma hora.",
        "fermento-quimico",
      ),
      passo("Asse de 35 a 45 minutos no meio do forno. Não abra antes dos 30, senão o bolo murcha.", "", {
        cue: "palito limpo e o bolo volta quando você aperta de leve",
        timer: 2400,
        technique: "ponto-bolo",
      }),
      passo(
        "Espete um palito no centro. Se sair com massa crua, asse mais 5 minutos e teste de novo. Pronto, tire do forno e deixe amornar por 15 minutos.",
        "",
        { cue: "palito limpo", timer: 900 },
      ),
      passo(
        "Na panela pequena, misture o cacau, o açúcar, a manteiga e o leite. Leve ao fogo médio, mexendo. Quando ferver, conte de 3 a 4 minutos.",
        "cacau-em-po acucar#2 manteiga leite",
        {
          cue: "bolhas grossas, calda que cai da colher em fita",
          timer: 200,
          warning: "Calda fervendo queima: mexa com colher de cabo longo.",
        },
      ),
      passo(
        "Despeje a calda logo sobre o bolo e espalhe com a colher, porque ela endurece rápido. Espere 15 minutos para cortar.",
        "",
        { timer: 900 },
      ),
    ],
    plating: "Quadrados, com a casquinha quebrando no corte.",
    leftovers: "Em cubos, vira camada de pavê.",
    storage: "Temperatura ambiente por 2 dias, coberto; geladeira por até 5.",
    pairings: [{ kind: "drink", text: "Café ou leite gelado" }],
  }),
  receita({
    slug: "wrap-atum-iogurte",
    title: "Wrap de atum com molho de iogurte e limão",
    subtitle: "Lanche frio, pronto em 10 minutos",
    tier: "simple_special",
    whyGood: "Iogurte no lugar da maionese: cremoso, leve e com acidez própria.",
    meals: ["snack", "lunch", "supper"],
    difficulty: 1,
    activeMin: 10,
    totalMin: 10,
    servings: 2,
    cost: 2,
    moods: ["quick", "light"],
    equipment: [],
    utensils: ["Tigela", "Garfo", "Faca"],
    imageAlt: "Wrap cortado na diagonal mostrando atum cremoso, alface, cenoura e pepino.",
    groups: {
      Recheio: `
        atum-em-conserva; 170 g; E protein; escorrido
        iogurte-natural; 4 cs; I acid
        mostarda; 1 cc; I seasoning
        limao; 1 cs=15; I acid; só o suco
        cebola-roxa; 0.25 un; I aromatic; bem picada
        sal; pitada; I seasoning
        pimenta-do-reino; gosto; O seasoning`,
      Montagem: `
        pao-folha; 2 un; E base
        alface; 4 un=40; I base; folhas secas
        cenoura; 60 g; I base; ralada
        pepino; 80 g; O base; em tiras`,
    },
    seasonings: [
      ["limao", "Limão", "Tira o gosto de lata do atum."],
      ["mostarda", "Mostarda", "Dá corpo ao molho e um leve picante."],
      ["+", "Alcaparras", "Quer um toque a mais? Uma colher de chá picada."],
    ],
    variations: [
      "De frango desfiado no lugar do atum.",
      "Vegetariano: grão-de-bico amassado com o mesmo molho.",
      "Quente: feche e doure na frigideira, 2 minutos por lado.",
    ],
    steps: [
      passo(
        "Misture iogurte, mostarda, limão, cebola, sal e pimenta. Junte o atum.",
        "iogurte-natural mostarda limao cebola-roxa sal pimenta-do-reino atum-em-conserva",
        { technique: "escorrer-bem", mistake: "Atum mal escorrido: o wrap encharca e rasga." },
      ),
      passo("Forre o pão com alface e distribua o recheio na metade de baixo.", "pao-folha alface cenoura pepino"),
      passo("Dobre as laterais, enrole firme e corte na diagonal."),
    ],
    beginner: [
      passo(
        "Lave a alface e seque folha por folha. Rale a cenoura e corte o pepino em tiras finas. Pique a cebola roxa bem miúda e esprema o limão.",
        "alface cenoura pepino cebola-roxa",
      ),
      passo(
        "Abra a lata de atum e escorra, apertando com a tampa ou numa peneira, até parar de pingar.",
        "atum-em-conserva",
        { warning: "A borda da lata corta: cuidado com os dedos." },
      ),
      passo(
        "Na tigela, misture o iogurte, a mostarda, o limão, a cebola, o sal e a pimenta. Prove. Junte o atum e desfaça com o garfo.",
        "iogurte-natural mostarda limao cebola-roxa sal pimenta-do-reino atum-em-conserva",
        { technique: "escorrer-bem", mistake: "Atum mal escorrido: o wrap encharca e rasga." },
      ),
      passo(
        "Aqueça cada pão na frigideira seca por 15 segundos de cada lado. Morno, ele dobra sem rasgar.",
        "pao-folha",
      ),
      passo(
        "Forre o pão com a alface, que protege da umidade. Na metade de baixo, faça uma fileira com o atum, a cenoura e o pepino. Deixe 3 cm livres nas bordas.",
        "pao-folha alface cenoura pepino",
      ),
      passo(
        "Dobre os dois lados para dentro. Puxe a parte de baixo por cima do recheio e enrole apertando, até o fim.",
      ),
      passo("Deixe a emenda para baixo por 1 minuto, para colar, e corte na diagonal com uma faca afiada."),
    ],
    plating: "As duas metades em pé, com o corte à mostra.",
    leftovers: "O recheio serve para salada ou torrada.",
    storage: "Recheio na geladeira por até 2 dias. Monte na hora.",
    pairings: [{ kind: "drink", text: "Água com gás e limão" }],
  }),
  receita({
    slug: "sanduiche-de-pernil",
    title: "Sanduíche de pernil com vinagrete",
    subtitle: "Pernil desfiado no próprio molho",
    tier: "classic",
    origin: "São Paulo",
    whyGood: "A pressão desmancha o pernil em menos de uma hora, e o caldo reduzido volta para a carne.",
    meals: ["snack", "lunch", "dinner"],
    cuisine: "paulistana",
    difficulty: 2,
    activeMin: 30,
    totalMin: 90,
    servings: 6,
    cost: 2,
    moods: ["comfort", "meal_prep"],
    equipment: ["pressure_cooker", "stove"],
    utensils: ["Panela de pressão", "Tigela", "2 garfos", "Tábua e faca"],
    imageAlt: "Pão francês recheado com pernil desfiado suculento e vinagrete colorido.",
    groups: {
      Pernil: `
        pernil-suino; 1000 g; E protein; sem osso, em cubos de 5 cm
        alho; 5 dente; I aromatic; amassado
        limao; 2 un; I acid; só o suco
        sal; 2 cc; I seasoning
        paprica-doce; 2 cc; I seasoning
        cominho; 0.5 cc; O seasoning
        oleo; 2 cs; I fat
        cebola; 1 un; I aromatic; em fatias
        agua; 300 ml; E liquid
        louro; 2 un; O seasoning`,
      Vinagrete: `
        tomate; 2 un; I base; em cubinhos
        cebola-roxa; 0.5 un; I aromatic; em cubinhos
        pimentao-verde; 0.5 un; O base; em cubinhos
        vinagre-de-vinho; 3 cs; I acid
        azeite; 2 cs; I fat
        salsinha; 2 cs; O garnish; picada`,
      Montagem: `
        pao-frances; 6 un; E base`,
    },
    seasonings: [
      ["limao", "Limão", "A acidez corta a gordura do porco."],
      ["cominho", "Cominho", "Pouco: dá fundo sem dominar."],
      ["vinagre-de-vinho", "Vinagre do vinagrete", "Equilibra a carne e renova cada mordida."],
      ["+", "Cerveja no lugar da água", "Quer um toque a mais? Amarga de leve e escurece o molho."],
    ],
    variations: [
      "Com queijo derretido e abacaxi grelhado.",
      "No prato: com arroz, farofa e couve.",
      "Com molho barbecue, no estilo pulled pork.",
      "Sem pressão: panela comum com tampa, 2 h 30 em fogo baixo, repondo água.",
    ],
    steps: [
      passo(
        "Tempere a carne com alho, limão, sal, páprica e cominho. Descanse 15 min.",
        "pernil-suino alho limao sal paprica-doce cominho",
        { timer: 900 },
      ),
      passo("Doure a carne no óleo em duas vezes, 4 min por leva.", "oleo", {
        cue: "crosta marrom em pelo menos dois lados",
        timer: 240,
        technique: "selar-carne",
      }),
      passo("Refogue a cebola, junte água, louro e a carne. Pressão por 45 min.", "cebola agua louro", {
        cue: "chiado constante durante todo o tempo",
        timer: 2700,
        technique: "panela-de-pressao",
        warning: "Só abra quando a pressão sair sozinha e o pino baixar.",
      }),
      passo("Misture o vinagrete enquanto isso.", "tomate cebola-roxa pimentao-verde vinagre-de-vinho azeite salsinha"),
      passo("Desfie a carne e reduza o caldo com ela, 8 min em fogo alto.", "", {
        cue: "carne brilhante, com molho só no fundo",
        timer: 480,
      }),
      passo("Recheie o pão com a carne e o vinagrete escorrido.", "pao-frances"),
    ],
    beginner: [
      passo(
        "Corte o pernil em cubos de 5 cm e seque com papel. Amasse o alho, esprema os limões e corte a cebola em fatias.",
        "pernil-suino alho limao cebola",
      ),
      passo(
        "Numa tigela, misture o alho, o limão, o sal, a páprica e o cominho. Junte a carne e massageie com as mãos. Espere 15 minutos, ou deixe na geladeira de um dia para o outro.",
        "pernil-suino alho limao sal paprica-doce cominho",
        { timer: 900 },
      ),
      passo(
        "Aqueça o óleo na panela de pressão aberta, em fogo alto. Doure metade da carne por 4 minutos, virando uma vez. Passe para um prato e guarde o líquido do tempero.",
        "pernil-suino oleo",
        { cue: "crosta marrom em pelo menos dois lados", timer: 240, technique: "selar-carne" },
      ),
      passo("Doure a outra metade do mesmo jeito.", "pernil-suino", {
        cue: "crosta marrom em pelo menos dois lados",
        timer: 240,
      }),
      passo(
        "Baixe para fogo médio e refogue a cebola por 3 minutos. Junte a água e raspe bem o fundo. Volte a carne com o tempero e o louro.",
        "cebola agua louro",
        { cue: "cebola murcha e fundo da panela limpo", timer: 180 },
      ),
      passo(
        "Feche a panela e leve ao fogo alto. Quando a válvula chiar sem parar, baixe o fogo e conte 45 minutos.",
        "",
        {
          cue: "chiado constante durante todo o tempo",
          timer: 2700,
          technique: "panela-de-pressao",
          warning: "Só abra quando a pressão sair sozinha e o pino baixar.",
        },
      ),
      passo(
        "Enquanto isso, corte em cubinhos o tomate, a cebola roxa e o pimentão. Misture com o vinagre, o azeite, a salsinha picada e uma pitada de sal. Leve à geladeira.",
        "tomate cebola-roxa pimentao-verde vinagre-de-vinho azeite salsinha",
      ),
      passo(
        "Desligue o fogo e espere a pressão sair sozinha, uns 10 a 15 minutos. Só abra quando o pino baixar e não sair mais vapor.",
        "",
        { warning: "Nunca force a tampa nem ponha a panela debaixo da torneira para apressar." },
      ),
      passo(
        "Tire o louro e desfie a carne com dois garfos, dentro da própria panela. Ferva sem tampa, em fogo alto, por uns 8 minutos, mexendo.",
        "",
        { cue: "carne brilhante, com molho só no fundo", timer: 480 },
      ),
      passo("Prove a carne e acerte o sal. Aqueça os pães por 3 minutos no forno ou na frigideira.", "pao-frances"),
      passo(
        "Abra os pães, recheie com a carne quente e cubra com o vinagrete, escorrendo o líquido com a colher. Sirva na hora.",
        "pao-frances",
      ),
    ],
    plating: "No papel-manteiga, cortado ao meio.",
    leftovers: "O pernil recheia tapioca, panqueca e escondidinho.",
    storage: "Carne na geladeira por até 3 dias ou congelada por 3 meses, com o caldo.",
    safety: "Porco precisa chegar a pelo menos 63 °C no centro; na pressão passa disso com folga.",
    pairings: [{ kind: "drink", text: "Suco de abacaxi com hortelã" }],
  }),
  receita({
    slug: "bolinho-de-chuva",
    title: "Bolinho de chuva com canela",
    subtitle: "Redondinho e sequinho",
    tier: "classic",
    origin: "Clássico brasileiro",
    whyGood: "Óleo em fogo médio e bolinho pequeno: cozinha por dentro antes de escurecer.",
    meals: ["snack"],
    cuisine: "brasileira",
    difficulty: 2,
    activeMin: 25,
    totalMin: 30,
    servings: 6,
    cost: 1,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Panela funda", "Escumadeira", "2 colheres de chá", "Papel-toalha"],
    imageAlt: "Tigela de bolinhos de chuva dourados cobertos de açúcar e canela.",
    groups: {
      Massa: `
        ovo; 2 un; E binder
        acucar; 4 cs; I sweetener
        leite; 160 ml; E liquid
        farinha-de-trigo; 2 xic; E base
        fermento-quimico; 1 cs; E leavening
        sal; pitada; I seasoning
        oleo; gosto; E fat; para fritar, uns 4 dedos na panela`,
      "Para passar": `
        acucar; 4 cs; I sweetener
        canela; 2 cc; I seasoning`,
    },
    seasonings: [
      ["canela", "Canela", "Misturada ao açúcar, gruda no bolinho quente e perfuma."],
      ["sal", "Pitada de sal", "Tira o gosto de massa crua."],
      ["+", "Raspas de limão", "Quer um toque a mais? Na massa, deixam o bolinho mais leve no paladar."],
    ],
    variations: [
      "De banana: duas bananas picadas na massa.",
      "Recheado: cubinho de goiabada dentro de cada um.",
      "De queijo: sem açúcar, com 100 g de queijo ralado.",
      "Na airfryer: colheradas em forminhas, 180 °C por 10 minutos. Fica mais para bolinho assado.",
    ],
    steps: [
      passo(
        "Bata ovos, açúcar e leite. Junte farinha e sal, e por fim o fermento.",
        "ovo acucar leite farinha-de-trigo sal fermento-quimico",
      ),
      passo("Aqueça o óleo em fogo médio.", "oleo", {
        cue: "o pingo de massa sobe devagar e borbulha, sem escurecer na hora",
        technique: "fritura",
        warning: "Nunca deixe óleo quente sozinho. Se pegar fogo, desligue e tampe; jamais jogue água.",
      }),
      passo("Frite colheradas pequenas, 6 por vez, 3 a 4 min.", "", {
        cue: "dourado por igual e sem massa crua ao abrir um",
        timer: 210,
        mistake: "Bolinho grande em óleo muito quente: queima fora e fica cru dentro.",
      }),
      passo("Escorra e passe no açúcar com canela ainda quentes.", "canela acucar#2"),
    ],
    beginner: [
      passo(
        "Forre um prato com papel-toalha. Em outro prato fundo, misture o açúcar de passar com a canela.",
        "acucar#2 canela",
      ),
      passo(
        "Bata os ovos com o açúcar e o leite. Junte a farinha e o sal e misture com o garfo até ficar uma massa grossa e lisa. O fermento entra por último.",
        "ovo acucar leite farinha-de-trigo sal fermento-quimico",
      ),
      passo(
        "Levante a colher: a massa deve cair em bloco, devagar. Se escorrer, junte uma colher de farinha.",
        "farinha-de-trigo",
      ),
      passo(
        "Ponha 4 dedos de óleo na panela funda, sem passar da metade. Aqueça em fogo médio por uns 5 minutos e teste com um pingo de massa: ele desce e sobe em 2 segundos, borbulhando de leve.",
        "oleo",
        {
          cue: "o pingo de massa sobe devagar e borbulha, sem escurecer na hora",
          technique: "fritura",
          warning: "Nunca deixe óleo quente sozinho. Se pegar fogo, desligue e tampe; jamais jogue água.",
        },
      ),
      passo(
        "Pegue meia colher de chá de massa e empurre com a outra colher, bem perto do óleo. Frite no máximo 6 por vez, de 3 a 4 minutos, virando os que ficarem parados.",
        "",
        {
          cue: "dourado por igual e sem massa crua ao abrir um",
          timer: 210,
          mistake: "Bolinho grande em óleo muito quente: queima fora e fica cru dentro.",
        },
      ),
      passo(
        "Abra o primeiro bolinho para conferir. Se estiver cru no meio, baixe o fogo e faça os próximos menores.",
        "",
        { cue: "miolo seco e fofo" },
      ),
      passo(
        "Tire com a escumadeira e escorra no papel por 30 segundos. Ainda quentes, role no açúcar com canela.",
        "canela acucar#2",
      ),
      passo(
        "Repita até acabar a massa, esperando o óleo esquentar de novo entre uma fritada e outra. Desligue o fogo e só guarde o óleo depois de frio. Sirva os bolinhos mornos.",
      ),
    ],
    plating: "Numa tigela funda, com mais canela por cima.",
    leftovers: "Reaqueça 3 minutos na airfryer a 160 °C.",
    storage: "Melhor no dia. Pote fechado por até 1 dia.",
    pairings: [{ kind: "drink", text: "Café com leite" }],
  }),
  receita({
    slug: "homus-legumes",
    title: "Homus com legumes crocantes",
    subtitle: "Liso, com azeite e páprica",
    tier: "simple_special",
    origin: "Oriente Médio",
    whyGood: "Bater o tahine com limão e água gelada antes do grão deixa o creme leve e claro.",
    meals: ["snack", "supper"],
    cuisine: "árabe",
    difficulty: 1,
    activeMin: 15,
    totalMin: 15,
    servings: 4,
    cost: 2,
    moods: ["light", "quick", "impress"],
    equipment: ["blender"],
    utensils: ["Liquidificador ou processador", "Espátula", "Faca"],
    imageAlt: "Prato de homus com redemoinho de azeite e páprica, rodeado de palitos de cenoura e pepino.",
    groups: {
      Homus: `
        grao-de-bico-cozido; 400 g; E base; escorrido e lavado
        tahine; 4 cs; E fat
        limao; 3 cs=45; E acid; só o suco
        alho; 1 dente; I aromatic
        agua; 60 ml; I liquid; gelada
        sal; 0.75 cc; I seasoning
        cominho; 0.5 cc; O seasoning`,
      "Para servir": `
        azeite; 2 cs; I fat
        paprica-defumada; 0.5 cc; O garnish
        cenoura; 200 g; I base; em palitos
        pepino; 200 g; I base; em palitos`,
    },
    seasonings: [
      ["limao", "Limão", "Acidez que levanta o grão-de-bico."],
      ["cominho", "Cominho", "Dá o sabor que a gente reconhece como homus."],
      ["paprica-defumada", "Páprica defumada", "Cor e um leve defumado por cima."],
      ["+", "Zaatar", "Quer um toque a mais? Uma colher de chá sobre o azeite."],
    ],
    variations: [
      "De beterraba: uma beterraba pequena cozida batida junto.",
      "De pimentão assado.",
      "De feijão-branco no lugar do grão-de-bico.",
      "Com carne moída temperada por cima, vira jantar.",
    ],
    steps: [
      passo("Bata tahine, limão, alho e sal por 1 min. Junte a água gelada.", "tahine limao alho sal agua", {
        technique: "homus-liso",
      }),
      passo("Junte o grão-de-bico e o cominho e bata até ficar liso, 3 a 4 min.", "grao-de-bico-cozido cominho", {
        timer: 200,
        mistake: "Parar cedo demais: fica arenoso.",
      }),
      passo("Sirva com azeite, páprica e os legumes.", "azeite paprica-defumada cenoura pepino"),
    ],
    beginner: [
      passo(
        "Escorra o grão-de-bico, lave na peneira e reserve uns 10 grãos para enfeitar. Ponha a água para gelar com uma pedra de gelo.",
        "grao-de-bico-cozido agua",
      ),
      passo("Para um homus mais liso, esfregue os grãos entre as mãos e tire as cascas que soltarem. É opcional."),
      passo(
        "Esprema o limão e descasque o alho. Bata no liquidificador o tahine, o limão, o alho e o sal por 1 minuto. A mistura engrossa e parece ter dado errado. Junte a água gelada e bata de novo: ela clareia e alisa.",
        "tahine limao alho sal agua",
        { technique: "homus-liso" },
      ),
      passo(
        "Junte o cominho e o grão-de-bico aos poucos. Bata por 3 a 4 minutos, desligando para raspar as laterais. Se travar, pingue mais água gelada.",
        "grao-de-bico-cozido cominho",
        { timer: 200, mistake: "Parar cedo demais: fica arenoso." },
      ),
      passo("Prove e acerte o limão e o sal. Bata mais uns segundos.", "limao sal"),
      passo("Descasque a cenoura e corte a cenoura e o pepino em palitos da grossura de um dedo.", "cenoura pepino"),
      passo(
        "Espalhe o homus num prato com as costas da colher, fazendo um sulco em círculo. Encha o sulco com o azeite, polvilhe a páprica e ponha os palitos em volta.",
        "azeite paprica-defumada cenoura pepino",
      ),
    ],
    plating: "Prato raso, sulco em espiral e legumes em volta.",
    leftovers: "Passe no pão do sanduíche no lugar da maionese.",
    storage: "Geladeira por até 4 dias, com um fio de azeite por cima.",
    pairings: [
      { kind: "side", text: "Pão sírio tostado" },
      { kind: "drink", text: "Chá de hortelã gelado" },
    ],
  }),
  receita({
    slug: "batata-doce-airfryer",
    title: "Palitos de batata-doce na airfryer",
    subtitle: "Com páprica e molho de iogurte",
    tier: "simple_special",
    whyGood: "Uma colher de amido seca a superfície e cria casquinha sem fritura.",
    meals: ["snack", "dinner"],
    difficulty: 1,
    activeMin: 10,
    totalMin: 30,
    servings: 2,
    cost: 1,
    moods: ["light", "comfort"],
    equipment: ["airfryer"],
    utensils: ["Airfryer", "Tigela", "Pano limpo"],
    imageAlt: "Palitos de batata-doce dourados numa cestinha, com potinho de molho de iogurte.",
    groups: {
      Batata: `
        batata-doce; 500 g; E base; em palitos de 1 cm
        amido-de-milho; 1 cs; I binder
        azeite; 1 cs; I fat
        paprica-defumada; 1 cc; I seasoning
        alho-em-po; 0.5 cc; O seasoning
        sal; 0.5 cc; I seasoning`,
      Molho: `
        iogurte-natural; 100 g; O acid
        limao; 2 cc=10; O acid; só o suco
        salsinha; 1 cs; O garnish; picada`,
    },
    seasonings: [
      ["paprica-defumada", "Páprica defumada", "Contraste com o doce da batata."],
      ["sal", "Sal no fim", "Sal cedo puxa água e amolece o palito."],
      ["+", "Pimenta-caiena", "Quer um toque a mais? Uma pitada com a páprica."],
    ],
    variations: [
      "Com batata comum: 200 °C por 20 a 25 minutos.",
      "Com mandioca pré-cozida.",
      "Com parmesão nos 2 minutos finais.",
      "Vegana: molho de tahine com limão.",
    ],
    steps: [
      passo(
        "Seque bem os palitos. Passe no amido e depois no azeite com os temperos, sem o sal.",
        "batata-doce amido-de-milho azeite paprica-defumada alho-em-po",
      ),
      passo("Airfryer a 190 °C, em uma camada, 15 a 18 min. Sacuda na metade.", "", {
        cue: "bordas escuras e crocantes, centro macio no garfo",
        timer: 960,
        technique: "airfryer-sem-lotar",
        mistake: "Encher o cesto: cozinha no vapor e murcha.",
      }),
      passo("Salgue e sirva com o molho.", "sal iogurte-natural limao salsinha"),
    ],
    beginner: [
      passo(
        "Lave e descasque a batata-doce. Corte em fatias de 1 cm e depois em palitos da mesma grossura, para assarem por igual.",
        "batata-doce",
        { warning: "Batata-doce crua é dura: corte uma lasca embaixo para ela não rolar na tábua." },
      ),
      passo(
        "Seque os palitos com o pano, esfregando. Na tigela, envolva no amido até não ver pó branco solto.",
        "batata-doce amido-de-milho",
      ),
      passo(
        "Junte o azeite, a páprica e o alho em pó e misture com as mãos. O sal fica para o fim, porque ele puxa água e amolece a batata.",
        "azeite paprica-defumada alho-em-po",
      ),
      passo("Ligue a airfryer vazia a 190 °C por 3 minutos.", "", { timer: 180 }),
      passo("Espalhe os palitos no cesto, sem empilhar. Se não couber, faça em duas vezes. Asse por 8 minutos.", "", {
        cue: "palitos começando a amolecer",
        timer: 480,
        technique: "airfryer-sem-lotar",
        mistake: "Encher o cesto: cozinha no vapor e murcha.",
      }),
      passo("Sacuda o cesto para virar os palitos e asse mais 7 a 10 minutos.", "", {
        cue: "bordas escuras e crocantes, centro macio no garfo",
        timer: 480,
      }),
      passo(
        "Enquanto assa, esprema o limão e pique a salsinha. Misture os dois com o iogurte. Prove o molho e ponha uma pitada de sal.",
        "iogurte-natural limao salsinha",
      ),
      passo(
        "Passe os palitos para um prato, ponha o sal na mesma hora e sirva com o molho. Eles amolecem quando esfriam.",
        "sal",
      ),
    ],
    plating: "Em copo ou cestinha, com o molho à parte.",
    leftovers: "Reaqueça 4 minutos a 180 °C.",
    storage: "Geladeira por até 2 dias. Perde a crocância.",
    pairings: [{ kind: "side", recipe: "frango-iogurte-airfryer" }],
  }),
  receita({
    slug: "pao-de-alho",
    title: "Pão de alho cremoso",
    subtitle: "Do churrasco para o forno",
    tier: "classic",
    origin: "Churrasco brasileiro",
    whyGood: "Alho cozido de leve na manteiga perde o ardido e fica doce.",
    meals: ["snack", "supper"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 12,
    totalMin: 25,
    servings: 4,
    cost: 1,
    moods: ["comfort", "quick"],
    equipment: ["oven", "stove"],
    utensils: ["Panela pequena", "Assadeira", "Faca de pão"],
    imageAlt: "Pão francês em fatias presas, com creme de alho dourado e salsinha escorrendo entre elas.",
    groups: {
      Creme: `
        manteiga; 80 g; E fat
        alho; 6 dente; E aromatic; bem picado
        maionese; 2 cs; I binder
        parmesao; 40 g; I protein; ralado
        salsinha; 3 cs; I garnish; picada`,
      Pão: `
        pao-frances; 4 un; E base`,
    },
    seasonings: [
      ["alho", "Alho", "Só perfumar na manteiga, sem dourar: dourado amarga."],
      ["parmesao", "Parmesão", "Salga e forma a crosta."],
      ["+", "Pimenta calabresa", "Quer um toque a mais? Uma pitada no creme."],
    ],
    variations: [
      "Com muçarela entre as fatias.",
      "Na airfryer: 180 °C por 6 a 8 minutos.",
      "Na churrasqueira: embrulhado em papel-alumínio, 10 minutos.",
      "Sem ovo: troque a maionese por requeijão.",
    ],
    steps: [
      passo("Derreta a manteiga com o alho em fogo baixo, 2 min.", "manteiga alho", {
        cue: "cheiro de alho e nenhuma cor marrom",
        timer: 120,
        technique: "pao-tostado-alho",
      }),
      passo("Fora do fogo, misture maionese, queijo e salsinha.", "maionese parmesao salsinha"),
      passo("Corte o pão sem separar as fatias e recheie.", "pao-frances"),
      passo("Asse 8 a 12 min a 200 °C.", "", { cue: "topo dourado e creme borbulhando", timer: 600 }),
    ],
    beginner: [
      passo(
        "Ligue o forno a 200 °C. Descasque e pique o alho bem miúdo. Pique a salsinha e rale o parmesão. Na panela, em fogo baixo, derreta a manteiga com o alho e mexa por 2 minutos.",
        "manteiga alho",
        { cue: "cheiro de alho e nenhuma cor marrom", timer: 120, technique: "pao-tostado-alho" },
      ),
      passo("Desligue e espere 3 minutos. Quente, a manteiga faz a maionese separar.", "", { timer: 180 }),
      passo("Junte a maionese, o parmesão e a salsinha e misture até virar um creme.", "maionese parmesao salsinha"),
      passo(
        "Com a faca de pão, faça cortes de 2 em 2 cm, sem ir até o fundo: as fatias ficam presas pela base.",
        "pao-frances",
      ),
      passo(
        "Com uma colher pequena, passe o creme dentro de cada corte e espalhe o resto por cima. Arrume na assadeira.",
        "manteiga maionese parmesao",
      ),
      passo("Asse de 8 a 12 minutos. A partir dos 8, não saia de perto: ele queima rápido.", "", {
        cue: "topo dourado e creme borbulhando",
        timer: 600,
      }),
      passo("Espere 2 minutos e sirva quente, puxando as fatias com a mão.", "", { timer: 120 }),
    ],
    plating: "Inteiro na tábua, para cada um puxar sua fatia.",
    leftovers: "Vira crouton: corte em cubos e toste.",
    storage: "Pão recheado cru congela por até 2 meses.",
    pairings: [
      { kind: "side", recipe: "macarrao-a-bolonhesa" },
      { kind: "side", recipe: "sopa-de-abobora" },
    ],
  }),
  receita({
    slug: "guacamole",
    title: "Guacamole com tomate e coentro",
    subtitle: "Pedaçudo, com bastante limão",
    tier: "classic",
    origin: "México",
    whyGood: "Metade do abacate amassada, metade em cubos: textura de restaurante em 10 minutos.",
    meals: ["snack"],
    cuisine: "mexicana",
    difficulty: 1,
    activeMin: 10,
    totalMin: 10,
    servings: 4,
    cost: 2,
    moods: ["quick", "light", "impress"],
    equipment: [],
    utensils: ["Tigela", "Garfo", "Faca"],
    imageAlt: "Tigela de guacamole verde com cubos de tomate e cebola roxa, e chips de milho ao lado.",
    groups: {
      Guacamole: `
        abacate; 400 g; E base; maduro
        limao; 2 cs=30; E acid; só o suco
        cebola-roxa; 0.25 un; I aromatic; picadinha
        tomate; 1 un; I base; sem semente, em cubos
        coentro; 2 cs; I garnish; picado
        sal; 0.5 cc; I seasoning
        pimenta-calabresa; pitada; O seasoning`,
      "Para servir": `
        tortilha-chips; 100 g; O base`,
    },
    seasonings: [
      ["limao", "Limão", "Dá acidez e atrasa o escurecimento."],
      ["coentro", "Coentro", "Frescor típico. Quem não gosta usa salsinha."],
      ["+", "Pimenta jalapeño fresca", "Quer um toque a mais? Meia, sem semente, bem picada."],
    ],
    variations: [
      "De manga: meia manga em cubos.",
      "Com bacon crocante por cima.",
      "Cremoso: duas colheres de iogurte.",
    ],
    steps: [
      passo("Deixe a cebola no limão com sal por 5 min.", "cebola-roxa limao sal", { timer: 300 }),
      passo("Amasse metade do abacate e junte o resto em cubos.", "abacate", { technique: "abacate-ponto" }),
      passo(
        "Misture tomate, coentro, pimenta e a cebola com o limão. Prove.",
        "tomate coentro pimenta-calabresa tortilha-chips",
        { mistake: "Não tirar a semente do tomate: o guacamole fica aguado." },
      ),
    ],
    beginner: [
      passo(
        "Pique a cebola roxa bem miúda. Ponha na tigela com o limão e o sal e espere 5 minutos: o ardido passa.",
        "cebola-roxa limao sal",
        { timer: 300 },
      ),
      passo(
        "Corte o tomate ao meio, tire as sementes com a colher e pique em cubinhos. Lave, seque e pique o coentro.",
        "tomate coentro",
      ),
      passo(
        "Aperte o abacate de leve perto do cabo: ele deve ceder um pouco. Corte ao meio em volta do caroço, gire e tire o caroço com uma colher.",
        "abacate",
        { warning: "Apoie o abacate na tábua, nunca na palma da mão." },
      ),
      passo(
        "Tire a polpa com a colher. Amasse metade com o garfo e corte o resto em cubos. Ponha tudo na tigela da cebola.",
        "abacate",
        { technique: "abacate-ponto" },
      ),
      passo(
        "Junte o tomate, o coentro e a pimenta e misture com delicadeza, sem desfazer os cubos.",
        "tomate coentro pimenta-calabresa",
        { mistake: "Não tirar a semente do tomate: o guacamole fica aguado." },
      ),
      passo(
        "Prove com um chip, que já é salgado, e acerte o sal e o limão. Sirva na hora. Se for esperar, cubra com plástico encostado no creme, para não escurecer.",
        "tortilha-chips sal limao",
      ),
    ],
    plating: "Tigela rasa, com coentro e um fio de limão por cima.",
    leftovers: "Vai bem na torrada do dia seguinte.",
    storage: "Geladeira por até 1 dia, com filme encostado na superfície.",
    pairings: [{ kind: "side", recipe: "chili-de-feijao" }],
  }),
  receita({
    slug: "bolinho-de-arroz",
    title: "Bolinho de arroz na airfryer",
    subtitle: "O melhor destino da sobra de arroz",
    tier: "simple_special",
    origin: "Cozinha de casa brasileira",
    whyGood: "Arroz de ontem tem menos água: o bolinho fica firme e crocante sem fritar.",
    meals: ["snack", "supper"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 15,
    totalMin: 30,
    servings: 4,
    cost: 1,
    moods: ["comfort", "quick"],
    equipment: ["airfryer"],
    utensils: ["Airfryer", "Tigela", "Colher"],
    imageAlt: "Bolinhos de arroz dourados, um aberto mostrando queijo derretido e salsinha.",
    groups: {
      Massa: `
        arroz-cozido; 400 g; E base; frio
        ovo; 1 un; E binder
        parmesao; 40 g; I protein; ralado
        farinha-de-trigo; 4 cs; E binder
        cenoura; 60 g; O base; ralada fina
        salsinha; 3 cs; I garnish; picada
        sal; 0.5 cc; I seasoning
        pimenta-do-reino; gosto; O seasoning`,
      Finalização: `
        mucarela; 60 g; O fat; em {12 cubinhos}
        farinha-de-rosca; 6 cs; I base
        oleo; 1 cs; I fat`,
    },
    seasonings: [
      ["parmesao", "Parmesão", "Tempera a massa por dentro e ajuda a dourar."],
      ["salsinha", "Salsinha", "Tira a cara de sobra."],
      ["+", "Limão na hora", "Quer um toque a mais? Esprema sobre o bolinho quente."],
    ],
    variations: [
      "De atum ou frango desfiado na massa.",
      "De espinafre: um punhado refogado e bem espremido.",
      "Frito: óleo em fogo médio, 3 a 4 minutos.",
      "Sem glúten: farinha de arroz na massa e fubá por fora.",
    ],
    steps: [
      passo(
        "Amasse levemente o arroz e misture os ingredientes da massa.",
        "arroz-cozido ovo parmesao farinha-de-trigo cenoura salsinha sal pimenta-do-reino",
      ),
      passo("Modele 12 bolinhos com queijo no centro e passe na farinha de rosca.", "mucarela farinha-de-rosca", {
        technique: "empanar",
      }),
      passo("Pincele óleo. Airfryer a 200 °C por 12 a 14 min, virando na metade.", "oleo", {
        cue: "casca dourada e firme",
        timer: 780,
        warning: "O queijo de dentro sai muito quente: espere 2 minutos.",
      }),
    ],
    beginner: [
      passo(
        "Rale a cenoura no ralo fino e aperte com a mão para tirar a água. Pique a salsinha. Rale o parmesão. Corte a muçarela em {12 cubinhos}.",
        "cenoura salsinha mucarela",
      ),
      passo(
        "Na tigela, aperte o arroz com o garfo por 1 minuto, para soltar o amido. Junte o ovo, o parmesão, a farinha, a cenoura, a salsinha, o sal e a pimenta e misture.",
        "arroz-cozido ovo parmesao farinha-de-trigo cenoura salsinha sal pimenta-do-reino",
      ),
      passo(
        "Aperte um pouco de massa na mão. Se ela fechar sem grudar, está no ponto. Se grudar muito, junte mais uma colher de farinha.",
        "farinha-de-trigo",
      ),
      passo(
        "Molhe as mãos. Abra uma colher de sopa de massa na palma, ponha um cubo de queijo no meio e feche bem, sem deixar o queijo aparecer.",
        "mucarela",
        { technique: "empanar" },
      ),
      passo(
        "Role cada bolinho na farinha de rosca e aperte de leve para grudar. Saem {12 bolinhos}.",
        "farinha-de-rosca",
      ),
      passo("Ligue a airfryer vazia a 200 °C por 3 minutos. Pincele óleo nos bolinhos.", "oleo", { timer: 180 }),
      passo("Arrume os bolinhos no cesto sem encostar um no outro. Asse por 7 minutos.", "", {
        cue: "casca começando a dourar",
        timer: 420,
      }),
      passo("Vire cada um com cuidado, usando o pegador, e asse mais 5 a 7 minutos.", "", {
        cue: "casca dourada e firme",
        timer: 360,
        warning: "O queijo de dentro sai muito quente: espere 2 minutos.",
      }),
      passo("Espere 2 minutos antes de morder e sirva.", "", { timer: 120 }),
    ],
    plating: "Com gomos de limão e um molho de iogurte.",
    leftovers: "Reaqueça 4 minutos a 180 °C.",
    storage: "Modelados crus congelam por até 2 meses.",
    safety: "Use arroz que foi para a geladeira em até 2 horas depois de pronto e tem no máximo 3 dias.",
    pairings: [{ kind: "side", recipe: "caldo-verde" }],
  }),
];
