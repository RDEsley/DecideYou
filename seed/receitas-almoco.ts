import { passo, receita } from "./escrita";

/** Almoço: pratos brasileiros e bases do dia a dia. */
export const ALMOCO = [
  receita({
    slug: "moqueca-baiana",
    title: "Moqueca baiana de peixe",
    subtitle: "Com leite de coco e dendê",
    tier: "classic",
    origin: "Bahia",
    whyGood: "Montada em camadas e sem mexer: o peixe cozinha no vapor dos legumes e não desmancha.",
    meals: ["lunch", "dinner"],
    cuisine: "baiana",
    difficulty: 2,
    activeMin: 25,
    totalMin: 60,
    servings: 4,
    cost: 3,
    moods: ["impress", "comfort"],
    equipment: ["stove"],
    utensils: ["Panela larga com tampa (de barro, se tiver)", "Tigela", "Tábua e faca"],
    imageAlt: "Panela de barro com moqueca alaranjada, postas de peixe, rodelas de pimentão e coentro fresco.",
    groups: {
      Peixe: `
        peixe-branco; 800 g; E protein; em postas de 3 cm
        limao; 2 cs=30; I acid; só o suco
        alho; 3 dente; I aromatic; amassado
        sal; 1.5 cc; I seasoning`,
      Moqueca: `
        azeite; 1 cs; I fat
        cebola; 2 un; I aromatic; em rodelas
        pimentao-vermelho; 1 un; I base; em rodelas
        pimentao-verde; 0.5 un; O base; em rodelas
        tomate; 3 un; I base; em rodelas
        leite-de-coco; 300 ml; E liquid
        azeite-de-dende; 2 cs; I fat
        coentro; 4 cs; I garnish; picado`,
    },
    seasonings: [
      ["azeite-de-dende", "Azeite de dendê", "Cor e sabor da Bahia. Entra no fim: muito fogo tira o aroma."],
      ["coentro", "Coentro", "Metade cozinha, metade entra fresco."],
      ["limao", "Limão", "Firma e perfuma o peixe. Meia hora basta; mais que isso cozinha a carne."],
      ["+", "Pimenta-de-cheiro", "Quer um toque a mais? Duas inteiras: perfumam sem arder."],
    ],
    variations: [
      "Capixaba: sem dendê e sem leite de coco, com azeite e urucum.",
      "Com camarão: 300 g, nos últimos 4 minutos.",
      "Vegana: banana-da-terra e palmito no lugar do peixe, 12 minutos.",
      "De ovo: ovos quebrados no molho, com a panela tampada.",
    ],
    steps: [
      passo("Tempere o peixe com limão, alho e sal. Geladeira por 20 min.", "peixe-branco limao alho sal", {
        timer: 1200,
      }),
      passo(
        "Monte em camadas: azeite, metade dos legumes, peixe, o resto dos legumes e metade do coentro.",
        "azeite cebola pimentao-vermelho pimentao-verde tomate coentro",
      ),
      passo("Tampe e cozinhe em fogo médio por 10 min, sem mexer.", "", {
        cue: "caldo borbulhando até metade do peixe",
        timer: 600,
        mistake: "Mexer com a colher: o peixe se desfaz.",
      }),
      passo(
        "Junte leite de coco e dendê. Mais 8 a 10 min, semitampada, em fogo baixo.",
        "leite-de-coco azeite-de-dende",
        { cue: "peixe opaco, que se abre em lascas com o garfo", timer: 540, technique: "ponto-peixe" },
      ),
      passo("Prove o caldo, acerte o sal e finalize com coentro.", "coentro"),
    ],
    beginner: [
      passo(
        "Passe os dedos no peixe para achar espinhas soltas e tire. Seque as postas com papel-toalha. Esprema o limão e amasse o alho.",
        "peixe-branco limao alho",
      ),
      passo(
        "Passe o limão, o alho e o sal nos dois lados das postas. Cubra e leve à geladeira por 20 minutos. Não deixe mais que isso: o limão cozinha o peixe.",
        "peixe-branco limao alho sal",
        { timer: 1200 },
      ),
      passo(
        "Corte a cebola e o tomate em rodelas. Corte a tampa dos pimentões, tire as sementes e faça rodelas também. Pique o coentro.",
        "cebola tomate pimentao-vermelho pimentao-verde coentro",
      ),
      passo(
        "Com o fogo desligado, regue o fundo da panela com o azeite. Faça uma cama com metade da cebola, dos pimentões e do tomate.",
        "azeite cebola pimentao-vermelho pimentao-verde tomate coentro",
      ),
      passo(
        "Deite as postas numa camada só, com o tempero que sobrou no prato. Cubra com o resto dos legumes e metade do coentro.",
        "peixe-branco cebola pimentao-vermelho pimentao-verde tomate coentro",
      ),
      passo(
        "Tampe e ligue o fogo médio. Conte 10 minutos. Não precisa pôr água: os legumes soltam a deles. Não use a colher; se quiser mexer, balance a panela pelas alças.",
        "",
        { cue: "caldo borbulhando até metade do peixe", timer: 600, mistake: "Mexer com a colher: o peixe se desfaz." },
      ),
      passo(
        "Regue com o leite de coco e o dendê. Baixe o fogo, deixe a tampa com uma fresta e cozinhe de 8 a 10 minutos, borbulhando de leve.",
        "leite-de-coco azeite-de-dende",
        { cue: "peixe opaco, que se abre em lascas com o garfo", timer: 540, technique: "ponto-peixe" },
      ),
      passo(
        "Enfie um garfo na posta mais grossa e gire de leve: ela deve se abrir em lascas brancas. Se o centro estiver transparente, espere mais 2 minutos.",
        "",
        { cue: "peixe branco e opaco até o centro" },
      ),
      passo(
        "Prove o caldo, acerte o sal e espalhe o resto do coentro. Sirva na própria panela, com arroz e farofa.",
        "coentro sal",
      ),
    ],
    plating: "Leve a panela à mesa ainda borbulhando, com arroz e farofa.",
    leftovers: "Desfie o peixe no caldo e engrosse com farinha de mandioca: pirão.",
    storage: "Geladeira por até 2 dias. Aqueça em fogo baixo.",
    safety: "O peixe deve chegar a 63 °C no centro: opaco e em lascas, sem parte translúcida.",
    pairings: [
      { kind: "side", recipe: "arroz-branco-soltinho" },
      { kind: "drink", text: "Suco de caju" },
      { kind: "dessert", recipe: "mousse-de-maracuja" },
    ],
  }),
  receita({
    slug: "feijao-tropeiro",
    title: "Feijão tropeiro mineiro",
    subtitle: "Feijão inteiro, linguiça, ovo e couve",
    tier: "classic",
    origin: "Minas Gerais",
    whyGood: "Feijão cozido al dente e bem escorrido: cada grão fica solto na farinha.",
    meals: ["lunch"],
    cuisine: "mineira",
    difficulty: 2,
    activeMin: 30,
    totalMin: 35,
    servings: 5,
    cost: 2,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Panela larga", "Escorredor", "Tábua e faca"],
    imageAlt: "Feijão tropeiro com linguiça, ovos mexidos, couve verde e torresmo numa travessa.",
    groups: {
      Tropeiro: `
        bacon; 120 g; I fat; em cubos
        linguica-de-porco; 250 g; I protein; em rodelas
        cebola; 1 un; I aromatic; picada
        alho; 4 dente; I aromatic; picado
        ovo; 3 un; I protein
        feijao-carioca-cozido; 500 g; E base; firme e escorrido
        farinha-de-mandioca; 1 xic; E base
        couve; 100 g; I base; em tiras finas
        cebolinha; 3 cs; O garnish; picada
        sal; 0.5 cc; I seasoning`,
    },
    seasonings: [
      ["bacon", "Gordura do bacon", "É nela que tudo refoga: dá o sabor defumado."],
      ["alho", "Bastante alho", "Marca do tropeiro. Entra depois da cebola, para não queimar."],
      ["+", "Pimenta-biquinho", "Quer um toque a mais? Em conserva, por cima."],
    ],
    variations: [
      "Vegetariano: cogumelos e páprica defumada no lugar das carnes.",
      "Com feijão-fradinho, como em parte do Nordeste.",
      "Com torresmo por cima.",
      "Com farinha de milho em flocos, meio a meio.",
    ],
    steps: [
      passo(
        "Frite o bacon em fogo médio-baixo até soltar a gordura, 6 min. Junte a linguiça e doure, 8 min.",
        "bacon linguica-de-porco",
        { cue: "linguiça dourada e sem rosa no centro", timer: 840 },
      ),
      passo("Refogue cebola e alho.", "cebola alho", {
        cue: "cebola transparente e alho cheirando, sem escurecer",
        timer: 240,
        technique: "dourar-cebola",
      }),
      passo("Abra espaço, quebre os ovos e mexa em pedaços grandes.", "ovo", {
        cue: "ovo firme, em pedaços",
        timer: 120,
      }),
      passo("Junte o feijão e a farinha aos poucos. Misture 2 min.", "feijao-carioca-cozido farinha-de-mandioca", {
        cue: "farinha úmida, sem pó no fundo",
        timer: 120,
        technique: "farofa-umida",
        mistake: "Feijão com caldo: vira tutu.",
      }),
      passo("Desligue, misture a couve e a cebolinha. Prove o sal.", "couve cebolinha sal"),
    ],
    beginner: [
      passo(
        "Corte o bacon em cubos e a linguiça em rodelas. Lave as mãos, a faca e a tábua com água e sabão antes de seguir.",
        "bacon linguica-de-porco",
      ),
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Lave a couve, tire o talo grosso, enrole as folhas como um charuto e corte em tiras bem finas. Pique a cebolinha.",
        "couve cebolinha",
      ),
      passo(
        "Escorra o feijão até parar de pingar. Aqueça por 1 minuto no micro-ondas, para não esfriar a panela depois.",
        "feijao-carioca-cozido",
      ),
      passo(
        "Ponha o bacon na panela fria, sem óleo, e ligue o fogo médio-baixo. Mexa de vez em quando por 6 minutos, até soltar a gordura e dourar.",
        "bacon",
        { cue: "bacon dourado, com gordura no fundo", timer: 360 },
      ),
      passo(
        "Junte a linguiça e doure por 8 minutos, virando as rodelas. Se juntar muita gordura, tire e deixe umas {3 colheres de sopa}.",
        "linguica-de-porco",
        { cue: "linguiça dourada e sem rosa no centro", timer: 480 },
      ),
      passo("Junte a cebola e mexa por 3 minutos. Depois o alho, por 1 minuto.", "cebola alho", {
        cue: "cebola transparente e alho cheirando, sem escurecer",
        timer: 240,
        technique: "dourar-cebola",
      }),
      passo(
        "Empurre tudo para um lado da panela. Quebre os ovos no espaço vazio e espere a clara começar a ficar branca. Só então mexa, em pedaços grandes, e misture com o resto.",
        "ovo",
        { cue: "ovo firme, em pedaços", timer: 120 },
      ),
      passo(
        "Junte o feijão e misture com cuidado para não amassar. Polvilhe a farinha aos poucos, mexendo, por 2 minutos. Pare quando estiver úmido e solto, sem empelotar.",
        "feijao-carioca-cozido farinha-de-mandioca",
        {
          cue: "farinha úmida, sem pó no fundo",
          timer: 120,
          technique: "farofa-umida",
          mistake: "Feijão com caldo: vira tutu.",
        },
      ),
      passo(
        "Desligue o fogo e misture a couve e a cebolinha: o calor da panela já murcha. Prove antes de pôr o sal, porque o bacon e a linguiça salgam.",
        "couve cebolinha sal",
      ),
    ],
    plating: "Travessa larga, com ovo cozido ou torresmo por cima.",
    leftovers: "Recheia panqueca ou omelete.",
    storage: "Geladeira por até 3 dias.",
    safety: "Linguiça de porco precisa cozinhar por inteiro (71 °C), sem parte rosada.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "arroz-de-forno",
    title: "Arroz de forno cremoso",
    subtitle: "Reaproveita arroz e frango",
    tier: "simple_special",
    origin: "Cozinha de casa brasileira",
    whyGood: "O molho cobre cada grão antes do forno: gratina por cima e não resseca por baixo.",
    meals: ["lunch", "dinner"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 20,
    totalMin: 45,
    servings: 6,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["oven", "stove"],
    utensils: ["Refratário médio", "Panela larga", "Colher"],
    imageAlt: "Refratário de arroz gratinado com queijo dourado, milho e frango aparecendo.",
    groups: {
      Arroz: `
        oleo; 1 cs; I fat
        cebola; 1 un; I aromatic; picada
        alho; 2 dente; I aromatic; picado
        frango-cozido; 300 g; E protein; desfiado
        tomate; 2 un; I base; em cubos
        milho-verde; 170 g; O base; escorrido
        creme-de-leite; 200 g; I fat
        requeijao; 4 cs; I fat
        arroz-cozido; 700 g; E base
        salsinha; 3 cs; O garnish; picada
        sal; 0.5 cc; I seasoning`,
      Cobertura: `
        mucarela; 150 g; I fat; ralada`,
    },
    seasonings: [
      ["salsinha", "Salsinha", "Verde que alivia o creme e o queijo."],
      ["alho", "Alho", "Entra depois da cebola, só para perfumar."],
      ["+", "Noz-moscada", "Quer um toque a mais? Uma pitada no molho."],
    ],
    variations: [
      "De presunto e ervilha, como nas festas.",
      "Vegetariano: brócolis e cogumelos.",
      "Com atum e azeitona.",
      "Na airfryer: em forma pequena, 180 °C por 10 minutos.",
    ],
    steps: [
      passo("Refogue cebola e alho no óleo. Junte frango e tomate, 5 min.", "oleo cebola alho frango-cozido tomate", {
        cue: "tomate desmanchando e quase sem água",
        timer: 300,
        technique: "dourar-cebola",
      }),
      passo(
        "Fora do fogo, misture milho, creme de leite, requeijão, salsinha e sal.",
        "milho-verde creme-de-leite requeijao salsinha sal",
      ),
      passo("Envolva o arroz no molho e passe para o refratário. Cubra com queijo.", "arroz-cozido mucarela", {
        mistake: "Arroz seco demais: pingue um pouco de leite se o molho não cobrir.",
      }),
      passo("Asse 20 min a 200 °C.", "", { cue: "queijo dourado e molho borbulhando nas bordas", timer: 1200 }),
    ],
    beginner: [
      passo(
        "Ligue o forno a 200 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Desfie o frango com dois garfos. Corte o tomate em cubos, escorra o milho, rale a muçarela e pique a salsinha.",
        "frango-cozido tomate milho-verde mucarela salsinha",
      ),
      passo(
        "Aqueça o óleo na panela larga em fogo médio. Refogue a cebola por 4 minutos e o alho por 1.",
        "oleo cebola alho",
        { cue: "cebola transparente e macia", timer: 300, technique: "dourar-cebola" },
      ),
      passo(
        "Junte o frango e o tomate e cozinhe por 5 minutos, mexendo, até o tomate desmanchar.",
        "frango-cozido tomate",
        { cue: "tomate desmanchando e quase sem água", timer: 300 },
      ),
      passo(
        "Desligue o fogo. Misture o milho, o creme de leite, o requeijão, a salsinha e o sal. Prove: tem que estar um pouco mais temperado do que você gosta, porque o arroz dilui.",
        "milho-verde creme-de-leite requeijao salsinha sal",
      ),
      passo(
        "Solte o arroz com as mãos úmidas e junte ao molho, virando de baixo para cima até cobrir todos os grãos. Se parecer seco, ponha umas colheres de leite.",
        "arroz-cozido",
        { mistake: "Arroz seco demais: pingue um pouco de leite se o molho não cobrir." },
      ),
      passo("Passe para o refratário, alise com a colher e cubra com a muçarela.", "mucarela"),
      passo("Asse por 20 minutos, até o queijo dourar.", "", {
        cue: "queijo dourado e molho borbulhando nas bordas",
        timer: 1200,
      }),
      passo("Tire com luvas e espere 5 minutos antes de servir. Ele firma e não queima a boca.", "", { timer: 300 }),
    ],
    plating: "No refratário, com salsinha fresca.",
    leftovers: "Vira bolinho: modele, empane e asse.",
    storage: "Geladeira por até 3 dias. Congela montado, sem assar, por 2 meses.",
    safety: "Use arroz e frango refrigerados em até 2 horas depois de prontos, com no máximo 3 dias.",
    pairings: [{ kind: "side", text: "Salada de folhas com limão" }],
  }),
  receita({
    slug: "escondidinho-carne-seca",
    title: "Escondidinho de carne-seca com mandioca",
    subtitle: "Purê macio, carne bem refogada e queijo coalho",
    tier: "classic",
    origin: "Nordeste do Brasil",
    whyGood: "Dessalgar com calma e dourar a cebola até adocicar: o recheio fica intenso sem ficar salgado.",
    meals: ["lunch", "dinner"],
    cuisine: "nordestina",
    difficulty: 2,
    activeMin: 50,
    totalMin: 120,
    servings: 6,
    cost: 2,
    moods: ["comfort", "impress"],
    equipment: ["pressure_cooker", "oven", "stove"],
    utensils: ["Panela de pressão", "Panela larga", "Espremedor ou garfo", "Refratário médio"],
    imageAlt: "Escondidinho gratinado com queijo dourado e uma colherada mostrando a carne desfiada.",
    groups: {
      Carne: `
        carne-seca; 600 g; E protein; em cubos, dessalgada por 12 h
        manteiga; 1 cs; I fat
        cebola-roxa; 2 un; I aromatic; em fatias
        alho; 3 dente; I aromatic; picado
        tomate; 1 un; O base; em cubos
        coentro; 3 cs; O garnish; picado`,
      Purê: `
        mandioca; 1000 g; E base; descascada, em pedaços
        leite; 150 ml; I liquid; quente
        manteiga; 2 cs; I fat
        sal; 0.5 cc; I seasoning`,
      Cobertura: `
        queijo-coalho; 120 g; I fat; ralado`,
    },
    seasonings: [
      ["cebola-roxa", "Cebola roxa dourada", "O doce dela equilibra o sal da carne."],
      ["coentro", "Coentro", "Entra no fim, para continuar fresco."],
      ["+", "Manteiga de garrafa", "Quer um toque a mais? No lugar da manteiga do recheio."],
    ],
    variations: [
      "De frango desfiado com requeijão.",
      "De camarão, com leite de coco no purê.",
      "Vegetariano: cogumelos e castanha-de-caju.",
      "Com purê de abóbora ou de batata-doce.",
    ],
    steps: [
      passo("Na véspera, deixe a carne de molho na geladeira por 12 h e troque a água 3 ou 4 vezes.", "carne-seca", {
        technique: "dessalgar",
        mistake: "Pular o molho: não há purê que salve.",
      }),
      passo("Cozinhe a carne na pressão por 30 min. Escorra e desfie.", "", {
        cue: "a carne se abre com o garfo, sem esforço",
        timer: 1800,
        technique: "panela-de-pressao",
        warning: "Só abra a panela sem pressão nenhuma.",
      }),
      passo(
        "Cozinhe a mandioca na pressão por 20 min e amasse quente com leite, manteiga e sal.",
        "mandioca leite manteiga#2 sal",
        {
          cue: "mandioca abrindo em flor",
          timer: 1200,
          warning: "Mandioca nunca se come crua: cozinhe até ficar bem macia.",
        },
      ),
      passo(
        "Doure a cebola na manteiga por 10 min, junte alho, carne e tomate, mais 5 min.",
        "cebola-roxa alho tomate coentro manteiga carne-seca",
        { cue: "cebola dourada e carne com pontas crocantes", timer: 900, technique: "dourar-cebola" },
      ),
      passo("Monte: purê fino, carne, purê, queijo. Forno a 200 °C por 20 min.", "queijo-coalho", {
        cue: "queijo com manchas douradas",
        timer: 1200,
      }),
    ],
    beginner: [
      passo(
        "Na véspera, corte a carne em cubos, cubra com água fria e guarde na geladeira por 12 horas. Troque a água 3 ou 4 vezes.",
        "carne-seca",
        { technique: "dessalgar", mistake: "Pular a água da véspera: a carne fica salgada demais." },
      ),
      passo(
        "No dia, ferva um pedacinho por 5 minutos e prove. Deve estar salgado como comida normal. Se ainda estiver salgado demais, ferva a carne por 10 minutos e jogue fora essa água.",
        "carne-seca",
        { cue: "salgado agradável, que não arde", timer: 300 },
      ),
      passo(
        "Escorra a carne, ponha na panela de pressão e cubra com água nova, dois dedos acima. Não passe de dois terços da panela. Feche e leve ao fogo alto. Quando chiar, baixe o fogo e conte 30 minutos.",
        "carne-seca",
        {
          cue: "a carne se abre com o garfo, sem esforço",
          timer: 1800,
          technique: "panela-de-pressao",
          warning: "Só abra a panela sem pressão nenhuma.",
        },
      ),
      passo(
        "Desligue o fogo e espere a pressão sair sozinha, uns 10 a 15 minutos. Só abra quando o pino baixar e não sair mais vapor.",
        "",
        { warning: "Nunca force a tampa nem ponha a panela debaixo da torneira para apressar." },
      ),
      passo("Escorra a carne, tire a gordura dura e desfie com dois garfos ainda morna.", "carne-seca"),
      passo(
        "Corte as cebolas em fatias, pique o alho e o coentro, corte o tomate em cubos e rale o queijo.",
        "cebola-roxa alho coentro tomate queijo-coalho",
      ),
      passo(
        "Lave a panela de pressão, ponha a mandioca e cubra com água. Feche e, quando chiar, conte 20 minutos. Espere a pressão sair sozinha antes de abrir.",
        "mandioca",
        {
          cue: "mandioca se abrindo e desmanchando nas pontas",
          timer: 1200,
          warning: "Mandioca nunca se come crua: cozinhe até ficar bem macia.",
        },
      ),
      passo(
        "Escorra a mandioca e tire o fio duro do centro. Amasse ainda quente com o leite quente, {2 colheres de sopa} de manteiga e o sal, até virar um purê macio.",
        "mandioca leite manteiga#2 sal",
        { mistake: "Deixar esfriar para amassar: ela endurece e empelota." },
      ),
      passo(
        "Na panela larga, derreta mais {1 colher de sopa} de manteiga em fogo médio. Cozinhe a cebola por 10 minutos, mexendo, até ficar cor de caramelo.",
        "manteiga cebola-roxa",
        { cue: "cebola murcha e cor de caramelo", timer: 600, technique: "dourar-cebola" },
      ),
      passo(
        "Junte o alho por 1 minuto, depois a carne e o tomate, por 5 minutos. Desligue e misture o coentro. Prove antes de pensar em sal.",
        "alho carne-seca tomate coentro",
        { cue: "carne com as pontas crocantes", timer: 360 },
      ),
      passo(
        "Ligue o forno a 200 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Unte o refratário com um pouco de manteiga. Espalhe um terço do purê, toda a carne e o resto do purê. Alise, cubra com o queijo e asse por 20 minutos.",
        "queijo-coalho",
        { cue: "queijo com manchas douradas", timer: 1200 },
      ),
      passo("Tire com luvas e espere 10 minutos antes de servir, para as camadas firmarem.", "", { timer: 600 }),
    ],
    plating: "Em cumbucas individuais, com coentro por cima.",
    leftovers: "Modele o que sobrou em bolinhos e asse.",
    storage: "Geladeira por até 3 dias; congela montado por 3 meses.",
    pairings: [
      { kind: "side", text: "Couve refogada no alho" },
      { kind: "drink", text: "Suco de cajá" },
    ],
  }),
  receita({
    slug: "bobo-de-camarao",
    title: "Bobó de camarão",
    subtitle: "Creme de mandioca com leite de coco e dendê",
    tier: "classic",
    origin: "Bahia",
    whyGood: "O camarão é dourado à parte e volta no fim: fica firme, não borrachudo.",
    meals: ["lunch", "dinner"],
    cuisine: "baiana",
    difficulty: 2,
    activeMin: 35,
    totalMin: 60,
    servings: 5,
    cost: 3,
    moods: ["impress", "comfort"],
    equipment: ["pressure_cooker", "blender", "stove"],
    utensils: ["Panela de pressão", "Liquidificador", "Panela larga"],
    imageAlt: "Prato fundo de bobó alaranjado e cremoso, com camarões inteiros e coentro.",
    groups: {
      Creme: `
        mandioca; 700 g; E base; descascada, em pedaços
        leite-de-coco; 400 ml; E liquid
        cebola; 1 un; I aromatic; picada
        alho; 3 dente; I aromatic; picado
        pimentao-vermelho; 0.5 un; I base; picado
        tomate; 2 un; I base; picado
        azeite; 2 cs; I fat
        azeite-de-dende; 2 cs; I fat
        sal; 1 cc; I seasoning`,
      Camarão: `
        camarao; 600 g; E protein; limpo e seco
        limao; 1 cs=15; I acid; só o suco
        coentro; 4 cs; I garnish; picado`,
    },
    seasonings: [
      ["azeite-de-dende", "Dendê", "No fim do cozimento, para manter cor e aroma."],
      ["limao", "Limão no camarão", "Só 10 minutos: ácido demais endurece."],
      ["+", "Gengibre ralado", "Quer um toque a mais? Uma colher de chá no refogado."],
    ],
    variations: [
      "De frango: cubos dourados no lugar do camarão.",
      "Vegano: palmito e cogumelos.",
      "Com abóbora no lugar de metade da mandioca.",
      "Mais leve: metade do leite de coco por água do cozimento.",
    ],
    steps: [
      passo("Cozinhe a mandioca na pressão, 20 min. Guarde {1 xícara} da água.", "mandioca", {
        cue: "desmanchando no garfo",
        timer: 1200,
        technique: "panela-de-pressao",
        warning: "Mandioca precisa cozinhar por completo.",
      }),
      passo("Bata a mandioca quente com o leite de coco até ficar liso.", "leite-de-coco", {
        warning: "Líquido quente no copo fechado explode: encha só até a metade.",
      }),
      passo(
        "Tempere o camarão com limão e sal. Doure no azeite, 1 min por lado. Reserve.",
        "camarao limao sal azeite",
        { cue: "rosado por fora, formando um C", timer: 120, technique: "ponto-camarao" },
      ),
      passo("Refogue cebola, alho, pimentão e tomate na mesma panela, 8 min.", "cebola alho pimentao-vermelho tomate", {
        cue: "tomate desfeito e quase seco",
        timer: 480,
      }),
      passo(
        "Junte o creme e o dendê, 5 min em fogo baixo. Volte o camarão por 2 min e finalize com coentro.",
        "azeite-de-dende coentro camarao",
        {
          cue: "creme borbulhando devagar, que escorre da colher",
          timer: 420,
          mistake: "Ferver o camarão no creme: encolhe e endurece.",
        },
      ),
    ],
    beginner: [
      passo(
        "Seque os camarões com papel-toalha. Se ainda tiverem o fio escuro nas costas, faça um corte raso e puxe com a ponta da faca. Volte para a geladeira.",
        "camarao",
      ),
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Pique o pimentão sem as sementes, os tomates e o coentro. Esprema o limão.",
        "pimentao-vermelho tomate coentro limao",
      ),
      passo(
        "Ponha a mandioca na panela de pressão e cubra com água, dois dedos acima. Feche, leve ao fogo alto e, quando chiar, baixe o fogo e conte 20 minutos.",
        "mandioca",
        {
          cue: "desmanchando no garfo",
          timer: 1200,
          technique: "panela-de-pressao",
          warning: "Mandioca precisa cozinhar por completo.",
        },
      ),
      passo(
        "Desligue o fogo e espere a pressão sair sozinha, uns 10 a 15 minutos. Só abra quando o pino baixar e não sair mais vapor.",
        "",
        { warning: "Nunca force a tampa nem ponha a panela debaixo da torneira para apressar." },
      ),
      passo("Guarde {1 xícara} da água do cozimento. Escorra a mandioca e tire o fio duro do centro.", "mandioca"),
      passo(
        "Bata a mandioca quente com o leite de coco em duas vezes, enchendo o copo só até a metade. Deixe a tampa entreaberta, coberta com um pano dobrado. Bata até ficar liso.",
        "mandioca leite-de-coco",
        { warning: "Líquido quente no copo fechado explode: encha só até a metade." },
      ),
      passo(
        "Tempere o camarão com o limão e metade do sal só na hora de ir para a panela. Aqueça o azeite em fogo alto e doure os camarões por 1 minuto de cada lado, em duas vezes. Passe para um prato.",
        "camarao limao sal azeite",
        { cue: "rosado por fora, formando um C", timer: 120, technique: "ponto-camarao" },
      ),
      passo(
        "Na mesma panela, em fogo médio, refogue a cebola, o alho, o pimentão e o tomate com o resto do sal por 8 minutos. Raspe o fundo com a colher.",
        "cebola alho pimentao-vermelho tomate",
        { cue: "tomate desfeito e quase seco", timer: 480 },
      ),
      passo(
        "Junte o creme de mandioca e o dendê e cozinhe por 5 minutos em fogo baixo, mexendo sempre. Se engrossar demais, solte com a água guardada.",
        "azeite-de-dende",
        {
          cue: "creme borbulhando devagar, que escorre da colher",
          timer: 300,
          mistake: "Ferver o camarão no creme: encolhe e endurece.",
        },
      ),
      passo(
        "Volte o camarão com o caldinho do prato e cozinhe só 2 minutos. Desligue, misture o coentro, prove e acerte o sal.",
        "camarao coentro sal",
        { cue: "camarão rosado e opaco, em forma de C", timer: 120 },
      ),
    ],
    plating: "Prato fundo, com os camarões mais bonitos por cima.",
    leftovers: "Engrossa ao esfriar: vira recheio de panqueca.",
    storage: "Geladeira por até 2 dias.",
    safety: "Camarão pronto é rosado e opaco. Mantenha na geladeira até a hora de usar.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "baiao-de-dois",
    title: "Baião de dois",
    subtitle: "Arroz e feijão na mesma panela, com queijo coalho",
    tier: "classic",
    origin: "Ceará",
    whyGood: "O arroz cozinha no caldo do feijão e puxa todo o sabor.",
    meals: ["lunch", "dinner"],
    cuisine: "cearense",
    difficulty: 1,
    activeMin: 20,
    totalMin: 40,
    servings: 5,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela média com tampa", "Colher de pau"],
    imageAlt: "Panela de baião de dois com grãos de feijão-fradinho, cubos de queijo coalho e coentro.",
    groups: {
      Baião: `
        bacon; 100 g; I fat; em cubos
        cebola; 1 un; I aromatic; picada
        alho; 3 dente; I aromatic; picado
        arroz-branco; 300 g; E base
        feijao-fradinho-cozido; 400 g; E base; firme
        agua; 600 ml; E liquid; quente, ou o caldo do feijão
        sal; 1 cc; I seasoning
        queijo-coalho; 150 g; I protein; em cubos
        creme-de-leite; 100 g; O fat
        coentro; 4 cs; I garnish; picado`,
    },
    seasonings: [
      ["coentro", "Coentro", "Entra com o fogo desligado."],
      ["queijo-coalho", "Queijo coalho", "Amolece sem derreter e salga o prato."],
      ["+", "Manteiga de garrafa", "Quer um toque a mais? Uma colher por cima na hora de servir."],
    ],
    variations: [
      "Vegetariano: manteiga no lugar do bacon.",
      "Com carne-seca dessalgada e desfiada.",
      "Com feijão-verde fresco.",
      "Com nata, mais cremoso.",
    ],
    steps: [
      passo("Doure o bacon. Refogue cebola e alho na gordura.", "bacon cebola alho", {
        cue: "bacon dourado e cebola transparente",
        timer: 660,
      }),
      passo(
        "Junte o arroz e refogue 2 min. Some o feijão, a água quente e o sal.",
        "arroz-branco feijao-fradinho-cozido agua sal",
        { cue: "arroz brilhante antes da água", timer: 120, technique: "arroz-soltinho" },
      ),
      passo("Tampe e cozinhe em fogo baixo por 15 min.", "", {
        cue: "furinhos na superfície e nenhuma água no fundo",
        timer: 900,
      }),
      passo(
        "Desligue, misture queijo, creme de leite e coentro. Tampe 5 min.",
        "queijo-coalho creme-de-leite coentro",
        { timer: 300 },
      ),
    ],
    beginner: [
      passo(
        "Corte o bacon e o queijo em cubos, separados. Pique o coentro. Escorra o feijão.",
        "bacon queijo-coalho coentro feijao-fradinho-cozido",
      ),
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Ponha a água para esquentar numa chaleira ou panelinha. Água fria interrompe o cozimento do arroz.",
        "agua",
      ),
      passo(
        "Ponha o bacon na panela fria e ligue o fogo médio. Deixe 6 minutos, mexendo de vez em quando, até dourar.",
        "bacon",
        { cue: "bacon dourado, com gordura no fundo", timer: 360 },
      ),
      passo("Na gordura do bacon, refogue a cebola por 4 minutos e o alho por 1.", "cebola alho", {
        cue: "cebola transparente",
        timer: 300,
      }),
      passo("Junte o arroz seco e mexa por 2 minutos, até os grãos brilharem.", "arroz-branco", {
        cue: "arroz brilhante antes da água",
        timer: 120,
        technique: "arroz-soltinho",
      }),
      passo(
        "Junte o feijão, a água quente e o sal. Mexa uma vez só e espere ferver. Prove a água: deve estar levemente salgada.",
        "feijao-fradinho-cozido agua sal",
      ),
      passo("Baixe o fogo, tampe deixando uma fresta e conte 15 minutos. Não mexa mais.", "", {
        cue: "furinhos na superfície e nenhuma água no fundo",
        timer: 900,
      }),
      passo("Incline a panela para conferir: se ainda correr água no fundo, deixe mais 2 minutos.", "", {
        cue: "nenhuma água no fundo e grão macio",
      }),
      passo(
        "Desligue. Junte o queijo, o creme de leite e o coentro, misturando com o garfo de baixo para cima. Tampe por 5 minutos, para o queijo amolecer, e sirva.",
        "queijo-coalho creme-de-leite coentro",
        { timer: 300 },
      ),
    ],
    plating: "Na panela, com cubos de queijo dourados por cima.",
    leftovers: "Doure na frigideira e ponha um ovo por cima.",
    storage: "Geladeira em até 2 horas; dura 3 dias.",
    pairings: [{ kind: "side", recipe: "banana-da-terra-caramelada" }],
  }),
  receita({
    slug: "galinhada",
    title: "Galinhada com açafrão-da-terra",
    subtitle: "Tudo em uma panela só",
    tier: "classic",
    origin: "Goiás e Minas Gerais",
    whyGood: "O fundo dourado do frango vira o caldo do arroz.",
    meals: ["lunch", "dinner"],
    cuisine: "goiana",
    difficulty: 1,
    activeMin: 25,
    totalMin: 50,
    servings: 5,
    cost: 1,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Panela larga com tampa", "Pegador"],
    imageAlt: "Panela de arroz amarelo com pedaços de frango dourado, milho e cheiro-verde.",
    groups: {
      Frango: `
        sobrecoxa-de-frango; 700 g; E protein; em pedaços grandes
        limao; 1 cs=15; I acid; só o suco
        alho; 4 dente; I aromatic; picado
        curcuma; 2 cc; I seasoning
        sal; 1.5 cc; I seasoning`,
      Arroz: `
        oleo; 2 cs; I fat
        cebola; 1 un; I aromatic; picada
        pimentao-vermelho; 0.5 un; O base; em cubos
        tomate; 2 un; I base; picado
        arroz-branco; 300 g; E base
        agua; 650 ml; E liquid; quente
        milho-verde; 170 g; O base; escorrido
        cebolinha; 3 cs; I garnish; picada`,
    },
    seasonings: [
      ["curcuma", "Açafrão-da-terra", "Cor amarela e sabor terroso. Dourado na gordura, aparece mais."],
      ["cebolinha", "Cebolinha", "Frescor no fim."],
      ["+", "Pequi", "Quer um toque a mais? Como em Goiás. Roa com cuidado: o caroço tem espinhos."],
    ],
    variations: [
      "Com guariroba ou palmito.",
      "De arroz integral: mais 250 ml de água e 20 minutos a mais.",
      "Com linguiça dourada junto.",
      "Vegetariana: grão-de-bico e cogumelos no lugar do frango.",
    ],
    steps: [
      passo("Tempere o frango e espere 10 min.", "sobrecoxa-de-frango limao alho curcuma sal", { timer: 600 }),
      passo("Doure o frango no óleo em fogo médio-alto, 4 min por lado.", "oleo", {
        cue: "crosta dourada que solta sozinha",
        timer: 480,
        technique: "selar-frango",
      }),
      passo(
        "Junte cebola, pimentão e tomate, 5 min. Some o arroz e mexa 1 min.",
        "cebola pimentao-vermelho tomate arroz-branco",
        { cue: "tomate desfeito e arroz amarelo por igual", timer: 360 },
      ),
      passo("Cubra com a água quente, tampe e cozinhe 16 min em fogo baixo.", "agua", {
        cue: "água seca e furinhos no arroz",
        timer: 960,
        technique: "arroz-soltinho",
      }),
      passo("Desligue, junte milho e cebolinha e descanse 5 min.", "milho-verde cebolinha", { timer: 300 }),
    ],
    beginner: [
      passo(
        "Descasque e pique o alho e esprema o limão. Seque o frango com papel. Numa tigela, misture o limão, o alho, o açafrão e o sal, e envolva os pedaços. Espere 10 minutos.",
        "sobrecoxa-de-frango limao alho curcuma sal",
        { timer: 600, warning: "Açafrão mancha: use colher, não a mão." },
      ),
      passo(
        "Enquanto isso, pique a cebola e o tomate, corte o pimentão em cubos, escorra o milho e pique a cebolinha.",
        "cebola tomate pimentao-vermelho milho-verde cebolinha",
      ),
      passo("Ponha a água para esquentar numa chaleira.", "agua"),
      passo(
        "Aqueça o óleo na panela larga em fogo médio-alto por 2 minutos. Deite os pedaços sem amontoar e não mexa por 4 minutos. Vire com o pegador e doure mais 4. Se não couber, faça em duas vezes.",
        "oleo",
        { cue: "crosta dourada que solta sozinha", timer: 480, technique: "selar-frango" },
      ),
      passo(
        "Junte a cebola, o pimentão e o tomate, sem tirar o frango. Mexa por 5 minutos, raspando o fundo com a colher.",
        "cebola pimentao-vermelho tomate",
        { cue: "tomate desfeito e fundo da panela limpo", timer: 300 },
      ),
      passo("Junte o arroz seco e mexa por 1 minuto, até ficar amarelo por igual.", "arroz-branco", {
        cue: "arroz amarelo e brilhante",
        timer: 60,
      }),
      passo(
        "Cubra com a água quente e mexa uma vez. Prove a água e acerte o sal. Quando ferver, baixe o fogo, tampe e conte 16 minutos, sem mexer.",
        "agua",
        { cue: "água seca e furinhos no arroz", timer: 960, technique: "arroz-soltinho" },
      ),
      passo(
        "Corte o pedaço maior até o osso. Se ainda houver rosa, tampe e deixe mais 3 minutos com umas colheres de água quente.",
        "sobrecoxa-de-frango",
        { cue: "carne branca e caldo transparente" },
      ),
      passo(
        "Desligue. Espalhe o milho e a cebolinha por cima e tampe por 5 minutos: o vapor aquece o milho. Solte o arroz com um garfo e sirva.",
        "milho-verde cebolinha",
        { timer: 300 },
      ),
    ],
    plating: "Na panela, com os pedaços de frango por cima.",
    leftovers: "Vira arroz de forno com queijo.",
    storage: "Geladeira em até 2 horas; dura 3 dias.",
    safety: "Frango pronto tem 74 °C no centro e caldo transparente, sem rosa.",
    pairings: [{ kind: "side", recipe: "feijao-carioca-caseiro" }],
  }),
  receita({
    slug: "picadinho-de-carne",
    title: "Picadinho de carne",
    subtitle: "Carne na ponta da faca, com molho encorpado",
    tier: "classic",
    origin: "Rio de Janeiro e São Paulo",
    whyGood: "Dourar em partes, com panela bem quente, cria o molho: carne amontoada só cozinha.",
    meals: ["lunch", "dinner"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 25,
    totalMin: 45,
    servings: 4,
    cost: 2,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Panela larga", "Tábua e faca afiada"],
    imageAlt: "Picadinho de carne com molho escuro e salsinha, ao lado de arroz branco e ovo frito.",
    groups: {
      Picadinho: `
        patinho; 600 g; E protein; em cubos de 1 cm
        oleo; 2 cs; I fat
        cebola; 1 un; I aromatic; picada
        alho; 3 dente; I aromatic; picado
        extrato-de-tomate; 1 cs; I base
        tomate; 2 un; I base; picado
        shoyu; 1 cs; I seasoning
        agua; 300 ml; E liquid; quente
        louro; 1 un; O seasoning
        sal; 0.5 cc; I seasoning
        pimenta-do-reino; gosto; I seasoning
        salsinha; 3 cs; O garnish; picada`,
    },
    seasonings: [
      ["shoyu", "Shoyu", "Uma colher: aprofunda a cor e o sabor da carne, sem gosto de shoyu."],
      ["extrato-de-tomate", "Extrato de tomate", "Dourado por 1 minuto, perde o ácido e dá corpo."],
      ["+", "Cachaça", "Quer um toque a mais? 50 ml depois de dourar, para soltar o fundo."],
    ],
    variations: [
      "Com batata e cenoura: junte com a água e cozinhe 10 minutos a mais.",
      "Com quiabo grelhado à parte.",
      "De frango, com mostarda.",
      "Vegano: proteína de soja graúda hidratada.",
    ],
    steps: [
      passo("Seque a carne e doure em 3 levas, fogo alto, 2 min cada.", "patinho oleo", {
        cue: "marrom em pelo menos um lado, sem água na panela",
        timer: 360,
        technique: "selar-carne",
      }),
      passo("Refogue cebola e alho. Junte o extrato e frite 1 min.", "cebola alho extrato-de-tomate", {
        cue: "extrato mais escuro, grudando de leve",
        timer: 360,
      }),
      passo(
        "Volte a carne com tomate, shoyu, louro e água. 20 min em fogo baixo, semitampada.",
        "tomate shoyu louro agua",
        { cue: "carne macia e molho que cobre a colher", timer: 1200 },
      ),
      passo("Acerte sal e pimenta. Finalize com salsinha.", "sal pimenta-do-reino salsinha"),
    ],
    beginner: [
      passo(
        "Seque a carne com papel-toalha e corte em cubos de 1 cm. Carne molhada cozinha cinza, em vez de dourar.",
        "patinho",
      ),
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo("Pique o tomate e a salsinha. Deixe a água quente.", "tomate salsinha agua"),
      passo(
        "Aqueça o óleo em fogo alto até quase soltar fumaça. Espalhe um terço da carne e não mexa por 1 minuto. Vire, doure mais 1 e passe para um prato.",
        "patinho oleo",
        { cue: "marrom em pelo menos um lado, sem água na panela", timer: 120, technique: "selar-carne" },
      ),
      passo("Repita com o resto da carne, em mais duas vezes. Se amontoar, ela solta água.", "patinho", {
        cue: "cubos marrons e fundo da panela dourado",
        timer: 240,
      }),
      passo(
        "Baixe para fogo médio. Refogue a cebola por 4 minutos, raspando o fundo, e o alho por 1. Junte o extrato e frite por 1 minuto, mexendo.",
        "cebola alho extrato-de-tomate",
        { cue: "extrato mais escuro, grudando de leve", timer: 360 },
      ),
      passo(
        "Volte a carne com o caldo do prato. Junte o tomate, o shoyu, o louro e a água quente. Quando ferver, baixe o fogo, deixe a tampa com uma fresta e cozinhe por 20 minutos.",
        "patinho tomate shoyu louro agua",
        { cue: "carne macia e molho que cobre a colher", timer: 1200 },
      ),
      passo("Prove um cubo. Se ainda estiver duro, junte {0,5 xícara} de água quente e cozinhe mais 10 minutos.", "", {
        cue: "carne macia, que se parte com o garfo",
      }),
      passo(
        "Tire o louro. Prove e só então ponha o sal e a pimenta, porque o shoyu já salga. Desligue, espalhe a salsinha e sirva.",
        "sal pimenta-do-reino salsinha",
      ),
    ],
    plating: "Com arroz, ovo frito e farofa: o trio do picadinho.",
    leftovers: "Recheia pastel, panqueca e escondidinho.",
    storage: "Geladeira por até 3 dias; congela por 3 meses.",
    pairings: [
      { kind: "side", recipe: "arroz-branco-soltinho" },
      { kind: "side", recipe: "feijao-carioca-caseiro" },
    ],
  }),
  receita({
    slug: "feijao-carioca-caseiro",
    title: "Feijão carioca de panela de pressão",
    subtitle: "Caldo grosso, feito do zero",
    tier: "classic",
    origin: "Todo dia no Brasil",
    whyGood: "Amassar uma concha de feijão no refogado engrossa o caldo sem farinha.",
    meals: ["lunch", "dinner"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 20,
    totalMin: 535,
    servings: 8,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["pressure_cooker", "stove"],
    utensils: ["Panela de pressão", "Frigideira", "Concha"],
    imageAlt: "Tigela de feijão carioca com caldo grosso e brilhante, folha de louro e cheiro-verde.",
    groups: {
      Feijão: `
        feijao-carioca; 500 g; E base; de molho por 8 h
        agua; 1500 ml; E liquid
        louro; 2 un; I seasoning`,
      Refogado: `
        oleo; 3 cs; I fat
        bacon; 80 g; O fat; em cubinhos
        cebola; 1 un; I aromatic; picada
        alho; 5 dente; I aromatic; picado
        sal; 2 cc; I seasoning`,
    },
    seasonings: [
      ["louro", "Louro", "Perfuma o caldo inteiro. Tire antes de servir."],
      ["alho", "Alho dourado", "Aqui ele pode ganhar cor: é o gosto do feijão caseiro."],
      ["+", "Cominho", "Quer um toque a mais? Meia colher de chá no refogado."],
    ],
    variations: [
      "Vegano: sem bacon, com páprica defumada.",
      "Feijão-preto: 5 minutos a mais de pressão.",
      "Gordo: com linguiça, costelinha e abóbora.",
      "Tutu: bata e engrosse com farinha de mandioca.",
    ],
    steps: [
      passo("Deixe o feijão de molho por 8 a 12 h. Descarte a água.", "feijao-carioca", { timer: 28800 }),
      passo("Cozinhe com água nova e louro, 20 a 25 min de pressão.", "agua louro", {
        cue: "grão macio ao apertar entre os dedos, ainda inteiro",
        timer: 1320,
        technique: "panela-de-pressao",
        warning: "Nunca force a tampa. Espere o pino baixar.",
      }),
      passo("Frite o bacon no óleo, depois cebola e alho.", "oleo bacon cebola alho", {
        cue: "alho levemente dourado",
        timer: 600,
      }),
      passo("Junte 2 conchas de feijão ao refogado, amasse e devolva à panela. Sal e 10 min de fervura.", "sal", {
        cue: "caldo que cobre as costas da colher",
        timer: 600,
        mistake: "Pôr o sal só no prato: o grão fica sem gosto.",
      }),
    ],
    beginner: [
      passo(
        "Na véspera, espalhe o feijão na mesa e tire pedrinhas e grãos quebrados ou escuros. Lave na peneira.",
        "feijao-carioca",
      ),
      passo(
        "Ponha o feijão numa tigela com o dobro de água e deixe de molho de 8 a 12 horas. Em dia quente, na geladeira.",
        "feijao-carioca",
        { timer: 28800 },
      ),
      passo("Jogue fora a água do molho e lave os grãos. Ela leva embora o que causa gases."),
      passo(
        "Ponha o feijão, a água nova e o louro na panela de pressão. A água fica 3 dedos acima do feijão, sem passar de dois terços da panela. Feche, leve ao fogo alto e, quando chiar, baixe o fogo e conte de 20 a 25 minutos.",
        "feijao-carioca agua louro",
        {
          cue: "grão macio ao apertar entre os dedos, ainda inteiro",
          timer: 1320,
          technique: "panela-de-pressao",
          warning: "Nunca force a tampa. Espere o pino baixar.",
        },
      ),
      passo(
        "Desligue o fogo e espere a pressão sair sozinha, uns 10 a 15 minutos. Só abra quando o pino baixar e não sair mais vapor.",
        "",
        { warning: "Nunca force a tampa nem ponha a panela debaixo da torneira para apressar." },
      ),
      passo("Aperte um grão entre os dedos. Se ainda estiver duro, feche e cozinhe mais 5 minutos de pressão.", "", {
        cue: "grão que amassa fácil e continua inteiro",
      }),
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Na frigideira, aqueça o óleo em fogo médio. Doure o bacon por 4 minutos, a cebola por 5 e o alho por 1, nessa ordem.",
        "oleo bacon cebola alho",
        { cue: "alho levemente dourado", timer: 600 },
      ),
      passo(
        "Junte {2 conchas} de feijão com caldo ao refogado e amasse com as costas da concha até virar um creme.",
        "sal",
        { cue: "creme grosso, sem grãos inteiros", warning: "Caldo na gordura quente espirra: despeje devagar." },
      ),
      passo(
        "Devolva tudo à panela de pressão, junte o sal e ferva sem tampa por 10 minutos, mexendo de vez em quando.",
        "sal",
        {
          cue: "caldo que cobre as costas da colher",
          timer: 600,
          mistake: "Pôr o sal só no prato: o grão fica sem gosto.",
        },
      ),
      passo("Tire o louro, prove e sirva. Guarde o que sobrar em potes, na geladeira ou no congelador."),
    ],
    plating: "Em cumbuca, com cheiro-verde.",
    leftovers: "Escorrido, vira tropeiro; batido, vira sopa com macarrão.",
    storage: "Geladeira por até 3 dias. Congela em porções, com o caldo, por 3 meses.",
    pairings: [{ kind: "side", recipe: "arroz-branco-soltinho" }],
  }),
  receita({
    slug: "arroz-branco-soltinho",
    title: "Arroz branco soltinho",
    subtitle: "A base do prato, sem erro",
    tier: "classic",
    origin: "Todo dia no Brasil",
    whyGood: "Refogar o grão seco e não mexer depois da água: é isso que separa soltinho de papa.",
    meals: ["lunch", "dinner"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 8,
    totalMin: 30,
    servings: 5,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela média com tampa", "Garfo"],
    imageAlt: "Panela de arroz branco soltinho, com uma colher de pau apoiada na borda.",
    groups: {
      Arroz: `
        oleo; 1.5 cs; I fat
        cebola; 0.5 un; O aromatic; bem picada
        alho; 2 dente; I aromatic; picado
        arroz-branco; 370 g; E base
        agua; 800 ml; E liquid; fervendo
        sal; 1.5 cc; I seasoning`,
    },
    seasonings: [
      ["alho", "Alho", "Dourado de leve: perfuma sem amargar."],
      ["sal", "Sal na água", "Prove a água: ela deve estar agradável, como um caldo."],
      ["+", "Folha de louro", "Quer um toque a mais? Uma na água."],
    ],
    variations: [
      "Com brócolis e alho crocante.",
      "À grega: cenoura, ervilha e pimentão.",
      "De coco: metade da água por leite de coco.",
      "Integral: 2,5 medidas de água e 35 a 40 minutos.",
    ],
    steps: [
      passo("Refogue cebola e alho no óleo, 3 min.", "oleo cebola alho", { cue: "cebola transparente", timer: 180 }),
      passo("Junte o arroz seco e mexa 2 min.", "arroz-branco", {
        cue: "grãos brilhantes e fazendo barulho de areia",
        timer: 120,
        technique: "arroz-soltinho",
      }),
      passo("Ponha a água fervendo e o sal. Fogo baixo, tampa com fresta, 15 min.", "agua sal", {
        cue: "furinhos na superfície; ao inclinar, não corre água",
        timer: 900,
        mistake: "Mexer durante o cozimento: solta amido e vira papa.",
      }),
      passo("Desligue, tampe e descanse 5 min. Solte com garfo.", "", { timer: 300 }),
    ],
    beginner: [
      passo(
        "Se quiser lavar o arroz, faça isso agora e deixe escorrer na peneira por 10 minutos. Molhado ele gruda.",
        "arroz-branco",
      ),
      passo("Pique a cebola e o alho bem miudinhos. Ponha a água para ferver numa chaleira.", "cebola alho agua"),
      passo("Aqueça o óleo em fogo médio. Refogue a cebola por 2 minutos e o alho por 1.", "oleo cebola alho", {
        cue: "cebola transparente",
        timer: 180,
      }),
      passo(
        "Junte o arroz e mexa por 2 minutos. Os grãos ficam brilhantes e fazem barulho de areia na panela.",
        "arroz-branco",
        { cue: "grãos brilhantes e fazendo barulho de areia", timer: 120, technique: "arroz-soltinho" },
      ),
      passo(
        "Junte a água fervendo e o sal e mexa uma única vez. Prove a água: ela deve estar levemente salgada. Quando voltar a ferver, baixe o fogo ao mínimo, deixe a tampa com uma fresta e conte 15 minutos.",
        "agua sal",
        {
          cue: "furinhos na superfície; ao inclinar, não corre água",
          timer: 900,
          mistake: "Mexer durante o cozimento: solta amido e vira papa.",
        },
      ),
      passo(
        "Incline a panela. Se correr água, deixe mais 2 minutos. Se secou e o grão está duro, junte {3 colheres de sopa} de água quente e tampe por mais 3.",
        "",
        { cue: "furinhos na superfície e nenhuma água no fundo" },
      ),
      passo("Desligue, tampe por completo e espere 5 minutos.", "", { timer: 300 }),
      passo("Solte os grãos com um garfo, de baixo para cima, e sirva. A colher amassa.", "arroz-branco"),
    ],
    plating: "Molde numa xícara e vire no prato.",
    leftovers: "Arroz frito, bolinho ou arroz de forno.",
    storage: "Vá para a geladeira em até 2 horas, em pote raso. Dura 3 dias.",
    safety: "Arroz esquecido fora da geladeira cria toxina que o reaquecimento não destrói.",
    pairings: [{ kind: "side", recipe: "feijao-carioca-caseiro" }],
  }),
  receita({
    slug: "salada-de-lentilha",
    title: "Salada morna de lentilha com legumes",
    subtitle: "Com vinagrete de mostarda",
    tier: "simple_special",
    whyGood: "Temperar a lentilha ainda quente faz ela absorver o vinagrete.",
    meals: ["lunch", "dinner"],
    difficulty: 1,
    activeMin: 20,
    totalMin: 40,
    servings: 4,
    cost: 1,
    moods: ["light", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela média", "Escorredor", "Tigela grande"],
    imageAlt: "Salada de lentilha com cubinhos de cenoura, tomate, cebola roxa e salsinha.",
    groups: {
      Salada: `
        lentilha; 250 g; E base; lavada
        louro; 1 un; O seasoning
        cenoura; 120 g; I base; em cubinhos
        tomate; 2 un; I base; em cubos
        cebola-roxa; 0.5 un; I aromatic; picadinha
        salsinha; 5 cs; I garnish; picada`,
      Vinagrete: `
        azeite; 3 cs; I fat
        vinagre-de-vinho; 2 cs; I acid
        mostarda; 2 cc; I seasoning
        sal; 1 cc; I seasoning
        pimenta-do-reino; gosto; O seasoning`,
    },
    seasonings: [
      ["mostarda", "Mostarda", "Une o azeite ao vinagre e dá um leve picante."],
      ["vinagre-de-vinho", "Vinagre", "Leguminosa pede acidez."],
      ["+", "Cominho tostado", "Quer um toque a mais? Meia colher de chá no vinagrete."],
    ],
    variations: [
      "Com queijo de cabra ou feta.",
      "Com ovo cozido.",
      "Com bacon crocante.",
      "De grão-de-bico, sem precisar cozinhar.",
    ],
    steps: [
      passo(
        "Cozinhe a lentilha em água com louro, sem sal, 18 a 22 min. Cenoura nos 4 min finais.",
        "lentilha louro cenoura",
        { cue: "macia e inteira, sem abrir", timer: 1200, mistake: "Passar do ponto: vira purê." },
      ),
      passo("Emulsione o vinagrete.", "azeite vinagre-de-vinho mostarda sal pimenta-do-reino", {
        technique: "vinagrete",
      }),
      passo("Escorra e tempere quente. Espere 10 min e junte o resto.", "tomate cebola-roxa salsinha", { timer: 600 }),
    ],
    beginner: [
      passo(
        "Espalhe a lentilha num prato, tire pedrinhas e lave na peneira. Ela não precisa ficar de molho.",
        "lentilha",
      ),
      passo("Descasque a cenoura e corte em cubinhos de meio centímetro.", "cenoura"),
      passo(
        "Ponha a lentilha e o louro na panela, cubra com 3 dedos de água e não ponha sal. Leve ao fogo alto; quando ferver, baixe e cozinhe por 15 minutos em fervura leve.",
        "lentilha louro",
        { cue: "macia e inteira, sem abrir", timer: 900, mistake: "Passar do ponto: vira purê." },
      ),
      passo("Junte a cenoura e cozinhe mais 4 a 7 minutos. Prove um grão a cada 2 minutos.", "cenoura", {
        cue: "lentilha macia e inteira, sem abrir",
        timer: 240,
      }),
      passo(
        "Enquanto cozinha, corte os tomates em cubos e pique a cebola roxa e a salsinha.",
        "tomate cebola-roxa salsinha",
      ),
      passo(
        "Na tigela grande, bata com o garfo o vinagre, a mostarda, o sal e a pimenta. Junte o azeite em fio, sem parar de bater, até o molho ficar grosso.",
        "azeite vinagre-de-vinho mostarda sal pimenta-do-reino",
        { technique: "vinagrete" },
      ),
      passo(
        "Escorra bem a lentilha, tire o louro e ponha ainda quente na tigela do molho. Misture com cuidado e espere 10 minutos.",
        "lentilha",
        { timer: 600 },
      ),
      passo(
        "Quando estiver morna, junte o tomate, a cebola e a salsinha. Prove, acerte o sal e sirva.",
        "tomate cebola-roxa salsinha",
      ),
    ],
    plating: "Sobre folhas verdes, com um fio de azeite.",
    leftovers: "No dia seguinte está melhor ainda.",
    storage: "Geladeira por até 3 dias.",
    pairings: [{ kind: "side", recipe: "tilapia-manteiga-limao" }],
  }),
  receita({
    slug: "tilapia-manteiga-limao",
    title: "Tilápia na manteiga com limão",
    subtitle: "Casquinha dourada em 15 minutos",
    tier: "simple_special",
    whyGood: "Filé seco e panela quente: casquinha sem empanar e peixe inteiro.",
    meals: ["lunch", "dinner"],
    difficulty: 1,
    activeMin: 15,
    totalMin: 15,
    servings: 2,
    cost: 2,
    moods: ["quick", "light", "impress"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente grande", "Espátula larga", "Papel-toalha"],
    imageAlt: "Filés de tilápia dourados com molho de manteiga, salsinha e rodelas de limão.",
    groups: {
      Peixe: `
        tilapia; 400 g; E protein; em filés
        sal; 0.75 cc; I seasoning
        pimenta-do-reino; gosto; O seasoning
        farinha-de-trigo; 2 cs; O base
        azeite; 1 cs; I fat`,
      Molho: `
        manteiga; 2 cs; I fat
        alho; 2 dente; I aromatic; em lâminas
        limao; 2 cs=30; I acid; só o suco
        salsinha; 2 cs; I garnish; picada`,
    },
    seasonings: [
      ["limao", "Limão no fim", "Posto antes, cozinha o peixe e amolece a casquinha."],
      ["salsinha", "Salsinha", "Com manteiga e limão, forma o molho clássico do peixe."],
      ["+", "Alcaparras", "Quer um toque a mais? Uma colher de sopa no molho."],
    ],
    variations: [
      "Na airfryer: 200 °C por 10 a 12 minutos, com o molho à parte.",
      "Com crosta de castanha-de-caju.",
      "Com molho de maracujá.",
      "Sem glúten: amido de milho ou nada no lugar da farinha.",
    ],
    steps: [
      passo("Seque bem os filés. Tempere e passe pouca farinha.", "tilapia sal pimenta-do-reino farinha-de-trigo"),
      passo("Azeite em fogo médio-alto. Doure 3 min sem mexer, vire e mais 2 min.", "azeite", {
        cue: "borda opaca subindo até a metade; depois, lascas que se abrem",
        timer: 180,
        technique: "ponto-peixe",
        mistake: "Virar cedo: gruda e quebra.",
      }),
      passo(
        "Tire o peixe. Derreta a manteiga com o alho, 1 min. Desligue, junte limão e salsinha.",
        "manteiga alho limao salsinha",
        { cue: "manteiga espumando, sem ficar marrom", timer: 60 },
      ),
    ],
    beginner: [
      passo(
        "Descasque o alho e corte em lâminas finas. Esprema o limão e pique a salsinha. O molho leva 1 minuto, então deixe tudo pronto.",
        "alho limao salsinha",
      ),
      passo(
        "Seque os filés com papel-toalha dos dois lados, apertando de leve. É o que faz dourar. Tempere com o sal e a pimenta.",
        "tilapia sal pimenta-do-reino",
      ),
      passo(
        "Ponha a farinha num prato, passe cada filé dos dois lados e bata para tirar o excesso. Faça isso só na hora de fritar.",
        "farinha-de-trigo tilapia",
      ),
      passo("Aqueça o azeite na frigideira em fogo médio-alto por 2 minutos.", "azeite", {
        cue: "o azeite corre fácil e brilha, sem fumaça",
      }),
      passo(
        "Deite cada filé começando pela ponta perto de você e terminando para longe, para não espirrar em você. Não mexa por 3 minutos.",
        "tilapia",
        {
          cue: "borda opaca subindo até a metade; depois, lascas que se abrem",
          timer: 180,
          technique: "ponto-peixe",
          mistake: "Virar cedo: gruda e quebra.",
        },
      ),
      passo("Passe a espátula larga por baixo e vire uma vez só. Cozinhe mais 2 minutos.", "", {
        cue: "peixe branco, que se abre em lascas",
        timer: 120,
      }),
      passo(
        "Passe os filés para os pratos. Baixe o fogo, derreta a manteiga com o alho e mexa por 1 minuto, sem deixar escurecer.",
        "manteiga alho",
        { cue: "manteiga espumando, sem ficar marrom", timer: 60 },
      ),
      passo(
        "Desligue o fogo, junte o limão e a salsinha, mexa e despeje sobre o peixe. Sirva na hora.",
        "limao salsinha",
      ),
    ],
    plating: "Molho por cima na hora e uma rodela de limão.",
    leftovers: "Desfie e faça taco ou salada.",
    storage: "Geladeira por até 1 dia.",
    safety: "Peixe pronto: 63 °C no centro, opaco e em lascas.",
    pairings: [
      { kind: "side", recipe: "salada-de-lentilha" },
      { kind: "side", recipe: "legumes-assados" },
    ],
  }),
  receita({
    slug: "frango-com-quiabo",
    title: "Frango com quiabo sem baba",
    subtitle: "Ensopado mineiro com quiabo dourado",
    tier: "classic",
    origin: "Minas Gerais",
    whyGood: "O quiabo é dourado seco, à parte, e entra no fim: fica verde, firme e sem baba.",
    meals: ["lunch"],
    cuisine: "mineira",
    difficulty: 2,
    activeMin: 35,
    totalMin: 60,
    servings: 4,
    cost: 1,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Panela larga com tampa", "Frigideira grande", "Pano limpo"],
    imageAlt: "Ensopado de frango com molho dourado e rodelas de quiabo bem verdes.",
    groups: {
      Frango: `
        coxa-de-frango; 1000 g; E protein; com osso
        alho; 4 dente; I aromatic; amassado
        limao; 1 cs=15; I acid; só o suco
        colorau; 2 cc; I seasoning
        sal; 1.5 cc; I seasoning
        oleo; 2 cs; I fat
        cebola; 1 un; I aromatic; picada
        tomate; 2 un; I base; picado
        agua; 400 ml; E liquid; quente`,
      Quiabo: `
        quiabo; 400 g; E base; lavado e bem seco
        oleo; 1 cs; I fat
        cebolinha; 3 cs; O garnish; picada`,
    },
    seasonings: [
      ["colorau", "Colorau", "Cor quente e sabor suave, típico do ensopado mineiro."],
      ["limao", "Limão", "Tira o cheiro forte do frango e ajuda a controlar a baba."],
      ["+", "Pimenta-de-cheiro", "Quer um toque a mais? Uma inteira no molho."],
    ],
    variations: [
      "Com angu, do jeito tradicional.",
      "Só quiabo: refogado com alho, de acompanhamento.",
      "Com ora-pro-nóbis no lugar do quiabo.",
      "Com peito em cubos: 12 minutos de molho.",
    ],
    steps: [
      passo("Tempere o frango e espere 15 min.", "coxa-de-frango alho limao colorau sal", { timer: 900 }),
      passo("Doure o frango no óleo, 5 min por lado.", "oleo", {
        cue: "pele dourada que solta do fundo",
        timer: 600,
        technique: "selar-frango",
      }),
      passo("Junte cebola e tomate, 5 min. Água quente e tampa, 25 min em fogo baixo.", "cebola tomate agua", {
        cue: "carne soltando do osso, sem rosa",
        timer: 1800,
      }),
      passo("Doure o quiabo em rodelas na frigideira quente, 6 a 8 min, mexendo pouco.", "quiabo oleo#2", {
        cue: "dourado nas bordas e sem fio de baba",
        timer: 420,
        technique: "quiabo-sem-baba",
        mistake: "Quiabo molhado ou panela cheia: a baba aparece.",
      }),
      passo("Junte o quiabo ao frango por 3 min e finalize com cebolinha.", "cebolinha", {
        cue: "molho encorpado e quiabo ainda verde",
        timer: 180,
      }),
    ],
    beginner: [
      passo(
        "Lave os quiabos inteiros e seque um por um com o pano. Deixe espalhados para terminar de secar. Água é o que solta a baba.",
        "quiabo",
      ),
      passo(
        "Descasque e amasse o alho e esprema o limão. Numa tigela, misture o alho, o limão, o colorau e o sal. Passe em todos os pedaços de frango e espere 15 minutos.",
        "coxa-de-frango alho limao colorau sal",
        {
          timer: 900,
          warning:
            "Depois de cortar frango cru, lave as mãos, a faca e a tábua com água e sabão antes de tocar em outro alimento.",
        },
      ),
      passo("Pique a cebola, os tomates e a cebolinha. Ponha a água para esquentar.", "cebola tomate cebolinha agua"),
      passo(
        "Aqueça {2 colheres de sopa} de óleo na panela larga em fogo médio-alto. Ponha o frango com a pele para baixo, sem amontoar, e não mexa por 5 minutos.",
        "coxa-de-frango oleo",
        { cue: "pele dourada que solta do fundo", timer: 300, technique: "selar-frango" },
      ),
      passo("Vire os pedaços com o pegador e doure o outro lado por mais 5 minutos.", "", {
        cue: "dourado dos dois lados",
        timer: 300,
      }),
      passo("Junte a cebola e o tomate e mexa por 5 minutos, raspando o fundo.", "cebola tomate", {
        cue: "tomate desmanchando e fundo limpo",
        timer: 300,
      }),
      passo(
        "Junte a água quente, tampe e cozinhe por 25 minutos em fogo baixo. Vire os pedaços na metade do tempo.",
        "agua",
        { cue: "carne soltando do osso, sem rosa", timer: 1500 },
      ),
      passo(
        "Enquanto o frango cozinha, corte as pontas do quiabo e fatie em rodelas de 1 cm, com a faca e a tábua secas.",
        "quiabo",
      ),
      passo(
        "Aqueça mais {1 colher de sopa} de óleo na frigideira grande em fogo médio-alto. Espalhe o quiabo numa camada só e mexa pouco, por 6 a 8 minutos.",
        "quiabo oleo#2",
        {
          cue: "dourado nas bordas e sem fio de baba",
          timer: 420,
          technique: "quiabo-sem-baba",
          mistake: "Quiabo molhado ou panela cheia: a baba aparece.",
        },
      ),
      passo(
        "Junte o quiabo ao frango, sem tampar, e cozinhe por 3 minutos. Prove o caldo e acerte o sal.",
        "quiabo sal",
        { cue: "molho encorpado e quiabo ainda verde", timer: 180 },
      ),
      passo("Desligue, espalhe a cebolinha e sirva com arroz ou angu.", "cebolinha"),
    ],
    plating: "Prato fundo com angu cremoso no fundo.",
    leftovers: "Desfie o frango no molho e sirva com macarrão.",
    storage: "Geladeira por até 3 dias.",
    safety: "Frango: 74 °C perto do osso.",
    pairings: [{ kind: "side", text: "Angu ou arroz branco" }],
  }),
  receita({
    slug: "macarrao-a-bolonhesa",
    title: "Macarrão à bolonhesa",
    subtitle: "Molho de carne de panela, cozido devagar",
    tier: "classic",
    origin: "Inspirado em Bolonha, à moda brasileira",
    whyGood: "Cenoura e cebola bem picadas adoçam o molho sem açúcar.",
    meals: ["lunch", "dinner"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 25,
    totalMin: 65,
    servings: 5,
    cost: 2,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela larga", "Panela grande", "Escorredor"],
    imageAlt: "Espaguete envolvido em molho de carne vermelho-escuro, com parmesão e manjericão.",
    groups: {
      Molho: `
        azeite; 2 cs; I fat
        cebola; 1 un; I aromatic; bem picada
        cenoura; 100 g; I base; ralada fina
        alho; 3 dente; I aromatic; picado
        carne-moida; 500 g; E protein
        extrato-de-tomate; 2 cs; I base
        vinho-tinto; 100 ml; O liquid
        tomate-pelado; 800 g; E base; amassado
        louro; 1 un; O seasoning
        sal; 1.5 cc; I seasoning`,
      Massa: `
        espaguete; 500 g; E base
        parmesao; 50 g; I garnish; ralado
        manjericao; 6 cs; O garnish; folhas`,
    },
    seasonings: [
      ["louro", "Louro", "Perfume de molho de domingo."],
      ["parmesao", "Parmesão", "Salga e encorpa na hora de misturar."],
      ["+", "Leite", "Quer um toque a mais? 100 ml na carne dourada, como em Bolonha: fica mais macia."],
    ],
    variations: [
      "Lasanha: o mesmo molho com massa fresca e molho branco.",
      "De lentilha: 250 g de lentilha cozida no lugar da carne.",
      "Com linguiça sem pele no lugar de metade da carne.",
      "No forno, com muçarela por cima.",
    ],
    steps: [
      passo("Refogue cebola e cenoura no azeite, 8 min em fogo médio. Alho por 1 min.", "azeite cebola cenoura alho", {
        cue: "cebola macia e dourada nas pontas",
        timer: 540,
        technique: "dourar-cebola",
      }),
      passo("Fogo alto, junte a carne e deixe dourar sem mexer, 4 min. Desmanche e termine.", "carne-moida", {
        cue: "sem água na panela e carne marrom",
        timer: 480,
        technique: "selar-carne",
      }),
      passo(
        "Extrato, 1 min. Vinho até secar. Tomate, louro e sal: 30 min em fogo baixo.",
        "extrato-de-tomate vinho-tinto tomate-pelado louro sal",
        { cue: "molho grosso, com pontos de gordura na superfície", timer: 1800 },
      ),
      passo("Cozinhe a massa e termine no molho por 1 min, com um pouco da água.", "espaguete", {
        cue: "al dente, com o molho grudado",
        timer: 480,
        technique: "massa-al-dente",
      }),
      passo("Finalize com parmesão e manjericão.", "parmesao manjericao"),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Descasque a cenoura e rale no ralo fino. Amasse o tomate com a mão. Rale o parmesão, se comprou em pedaço.",
        "cenoura tomate-pelado",
      ),
      passo(
        "Aqueça o azeite na panela larga em fogo médio. Refogue a cebola e a cenoura por 8 minutos, mexendo de vez em quando, e junte o alho no último minuto.",
        "azeite cebola cenoura alho",
        { cue: "cebola macia e dourada nas pontas", timer: 540, technique: "dourar-cebola" },
      ),
      passo("Aumente o fogo e espalhe a carne no fundo da panela. Não mexa por 4 minutos.", "carne-moida", {
        cue: "sem água na panela e carne marrom",
        timer: 240,
        technique: "selar-carne",
      }),
      passo(
        "Quebre a carne com a colher em pedacinhos e continue mexendo até toda a água secar e ela começar a chiar.",
        "carne-moida",
        { cue: "carne marrom, sem água e chiando", timer: 240 },
      ),
      passo(
        "Junte o extrato e mexa por 1 minuto. Ponha o vinho e espere secar, até sumir o cheiro de álcool.",
        "extrato-de-tomate vinho-tinto",
        { cue: "fundo quase seco e sem cheiro de álcool", timer: 120 },
      ),
      passo(
        "Junte o tomate, o louro e o sal. Quando borbulhar, baixe o fogo, deixe a tampa com uma fresta e cozinhe por 30 minutos. Mexa a cada 5 e, se secar, ponha um pouco de água.",
        "tomate-pelado louro sal",
        { cue: "molho grosso, com pontos de gordura na superfície", timer: 1800 },
      ),
      passo(
        "Quando faltarem 15 minutos, ponha {5 litros} de água para ferver na panela grande. Quando ferver com bolhas grandes, junte {1 colher de sopa} de sal.",
        "",
        { cue: "bolhas grandes que não param" },
      ),
      passo(
        "Ponha o espaguete e mexa no primeiro minuto. Cozinhe 1 minuto a menos que o tempo do pacote: se ele diz 10, conte 9.",
        "espaguete",
        {
          cue: "macia por fora e firme no centro ao morder",
          timer: 480,
          technique: "massa-al-dente",
        },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Tire o louro do molho. Junte a massa e mexa por 1 minuto em fogo médio, com um pouco da água guardada.",
        "espaguete",
        { cue: "molho grudado no fio, sem escorrer", timer: 60 },
      ),
      passo(
        "Desligue, misture metade do parmesão e sirva com o resto do queijo e o manjericão por cima.",
        "parmesao manjericao",
      ),
    ],
    plating: "Enrole a massa com pegador e concha e ponha mais molho por cima.",
    leftovers: "O molho recheia panqueca, batata e lasanha.",
    storage: "Molho: 3 dias na geladeira, 3 meses no congelador.",
    safety: "Carne moída precisa cozinhar até 71 °C, sem parte rosada.",
    pairings: [{ kind: "side", recipe: "pao-de-alho" }],
  }),
];
