import { passo } from "./escrita";
import type { SeedRecipe } from "./types";

export const RECIPES_2: SeedRecipe[] = [
  {
    slug: "carbonara",
    title: "Carbonara de verdade",
    subtitle: "Gema, queijo, guanciale e pimenta. Sem creme de leite.",
    tier: "classic",
    origin: "Clássico romano",
    whyGood: "O molho é só gema, queijo e a água da massa, misturados fora do fogo: cremoso sem creme.",
    meals: ["lunch", "dinner"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 20,
    totalMin: 20,
    servings: 2,
    cost: 2,
    moods: ["impress", "quick"],
    equipment: ["stove"],
    utensils: ["Panela grande para a massa", "Frigideira larga", "Tigela", "Pegador de massa", "Ralador"],
    imageAlt:
      "Ninho de espaguete com molho amarelo brilhante, cubos de guanciale crocantes e pimenta-do-reino moída por cima.",
    groups: [
      {
        title: "Massa",
        items: [
          { i: "espaguete", qty: 200, unit: "g", g: 200, imp: "essential", role: "base" },
          {
            i: "sal",
            qty: 1,
            unit: "colher_sopa",
            g: 3,
            imp: "important",
            role: "seasoning",
            prep: "para {2 litros} de água",
          },
        ],
      },
      {
        title: "Para o molho",
        items: [
          { i: "guanciale", qty: 100, unit: "g", g: 100, imp: "important", role: "protein", prep: "em tiras de 1 cm" },
          { i: "gema", qty: 3, unit: "un", g: 51, imp: "essential", role: "binder" },
          { i: "ovo", qty: 1, unit: "un", g: 50, imp: "important", role: "binder" },
          { i: "pecorino", qty: 50, unit: "g", g: 50, imp: "important", role: "seasoning", prep: "ralado fino" },
          {
            i: "pimenta-do-reino",
            qty: 1,
            unit: "colher_cha",
            g: 2,
            imp: "important",
            role: "seasoning",
            prep: "moída grossa na hora",
          },
        ],
      },
    ],
    seasonings: [
      {
        i: "pimenta-do-reino",
        label: "Pimenta-do-reino",
        why: "Não é detalhe: é ingrediente principal. Moída grossa, dá o calor que corta a gordura.",
      },
      {
        i: "pecorino",
        label: "Pecorino",
        why: "Salgado e picante, é o queijo original. Parmesão funciona, com sabor mais suave.",
      },
      {
        i: "guanciale",
        label: "Gordura do guanciale",
        why: "É o tempero do molho: não descarte a gordura que derreter.",
      },
      {
        label: "Raspas de limão-siciliano",
        why: "Quer um toque a mais? Um pouco por cima, só na hora de servir.",
        upgrade: true,
      },
    ],
    variations: [
      "Com bacon de boa qualidade, se não achar guanciale ou pancetta (sabor mais defumado).",
      "Metade pecorino, metade parmesão, para um sabor mais suave.",
    ],
    steps: [
      passo("Ferva água com sal e cozinhe a massa até al dente. Guarde {1 xícara} da água.", "espaguete sal", {
        cue: "macia por fora, com um fio firme no centro ao morder",
        timer: 540,
        technique: "massa-al-dente",
      }),
      passo("Enquanto isso, doure o guanciale na frigideira fria, em fogo médio.", "guanciale", {
        cue: "tiras douradas e crocantes nas bordas, gordura transparente",
        timer: 420,
      }),
      passo("Bata gemas, ovo, pecorino e pimenta numa pasta grossa.", "gema ovo pecorino pimenta-do-reino"),
      passo(
        "Fora do fogo, junte a massa ao guanciale, depois o creme de ovos e água da massa aos poucos, mexendo rápido.",
        "espaguete guanciale gema ovo",
        {
          cue: "molho liso e brilhante que cobre os fios, sem pedacinhos de ovo",
          technique: "emulsao-carbonara",
          warning: "Com o fogo ligado, o ovo cozinha e vira ovo mexido.",
          mistake: "Pôr o ovo com a frigideira muito quente. Espere 30 segundos.",
        },
      ),
    ],
    beginner: [
      passo(
        "Corte o guanciale em tiras de 1 cm. Rale o pecorino no ralo fino. Moa a pimenta na hora, bem grossa.",
        "guanciale pecorino pimenta-do-reino",
      ),
      passo(
        "Separe {3 gemas}, um ovo por vez: quebre o ovo sobre uma xícara, passe a gema de uma metade da casca para a outra e deixe a clara cair. Separe também {1 ovo} para usar com clara e tudo. Guarde as claras na geladeira para outra receita.",
        "gema",
      ),
      passo(
        "Ponha {2 litros} de água na panela grande, tampe e leve ao fogo alto. Espere ferver de verdade, com bolhas grandes, e junte {1 colher de sopa} de sal.",
        "sal",
        { cue: "bolhas grandes que não param quando você mexe" },
      ),
      passo(
        "Enquanto a água esquenta, ponha o guanciale na frigideira ainda fria e ligue em fogo médio. Mexa de vez em quando por 6 a 8 minutos: a gordura derrete e frita as tiras. Desligue e deixe tudo na frigideira.",
        "guanciale",
        { cue: "tiras douradas e crocantes nas bordas, gordura transparente", timer: 420 },
      ),
      passo(
        "Numa tigela, misture as gemas, o ovo inteiro, a pimenta e quase todo o queijo. Guarde um punhado para servir. Mexa até virar uma pasta grossa e amarela.",
        "gema ovo pecorino pimenta-do-reino",
      ),
      passo(
        "Ponha o espaguete na água fervendo e empurre com o pegador até afundar todo. Mexa no primeiro minuto. Olhe o tempo no pacote e cozinhe 2 minutos a menos: se ele diz 10, conte 8.",
        "espaguete",
        { cue: "macia por fora, com um fio firme no centro ao morder", timer: 540, technique: "massa-al-dente" },
      ),
      passo(
        "Antes de escorrer, mergulhe uma xícara na panela e guarde {1 xícara} dessa água: ela ajuda o molho a grudar na massa. Depois escorra a massa na pia, sem passar água fria.",
        "",
        { warning: "O vapor queima: vire a panela para longe de você." },
      ),
      passo(
        "Com o fogo DESLIGADO, junte a massa ao guanciale e mexa por 30 segundos, para esfriar um pouco. Misture {2 colheres de sopa} da água guardada na tigela dos ovos.",
        "espaguete guanciale gema ovo",
        {
          cue: "molho liso e brilhante que cobre os fios, sem pedacinhos de ovo",
          technique: "emulsao-carbonara",
          warning: "Com o fogo ligado, o ovo cozinha e vira ovo mexido.",
          mistake: "Pôr o ovo com a frigideira muito quente. Espere 30 segundos.",
        },
      ),
      passo(
        "Despeje o creme de ovos sobre a massa e mexa rápido, sem parar, por 1 minuto. Pingue mais água, uma colher por vez, até o molho ficar cremoso.",
        "gema ovo pecorino",
        { cue: "molho liso e brilhante, sem pedacinhos de ovo" },
      ),
      passo(
        "Sirva imediatamente, com o queijo guardado e mais pimenta por cima. O molho engrossa rápido no prato.",
        "pecorino pimenta-do-reino",
      ),
    ],
    plating:
      "Enrole a massa no pegador e deposite em ninho no centro do prato. Por cima, o resto do queijo, mais pimenta e algumas tiras crocantes de guanciale.",
    leftovers: "Carbonara não reaquece bem: o molho talha. Faça a quantidade certa.",
    storage: "Se sobrar, geladeira por 1 dia. Reaqueça em fogo mínimo com água, mexendo sem parar.",
    safety:
      "As gemas não chegam a cozinhar por completo: não sirva para gestantes, crianças pequenas, idosos ou pessoas com imunidade baixa.",
    pairings: [
      { kind: "side", text: "Salada de folhas com limão" },
      { kind: "drink", text: "Vinho branco seco ou água com gás e limão" },
    ],
  },
  {
    slug: "risoto-de-cogumelos",
    title: "Risoto de cogumelos",
    subtitle: "Cremoso, com dois tipos de cogumelo dourados à parte",
    tier: "classic",
    origin: "Clássico italiano",
    whyGood: "Dourar os cogumelos separado e só juntar no fim mantém o sabor tostado e a textura firme.",
    meals: ["lunch", "dinner"],
    cuisine: "italiana",
    difficulty: 2,
    activeMin: 35,
    totalMin: 40,
    servings: 3,
    cost: 2,
    moods: ["impress", "comfort"],
    equipment: ["stove"],
    utensils: ["Panela larga de fundo grosso", "Panela para o caldo", "Concha", "Colher de pau"],
    imageAlt: "Risoto cremoso num prato fundo, coberto de cogumelos dourados, lascas de parmesão e salsinha.",
    groups: [
      {
        title: "Cogumelos",
        items: [
          { i: "cogumelo-paris", qty: 200, unit: "g", g: 200, imp: "essential", role: "base", prep: "fatiado" },
          { i: "shitake", qty: 100, unit: "g", g: 100, imp: "optional", role: "base", prep: "em tiras" },
          { i: "azeite", qty: 1, unit: "colher_sopa", g: 13, imp: "important", role: "fat" },
        ],
      },
      {
        title: "Risoto",
        items: [
          { i: "caldo-de-legumes", qty: 1200, unit: "ml", g: 1200, imp: "essential", role: "liquid", prep: "quente" },
          { i: "manteiga", qty: 1, unit: "colher_sopa", g: 15, imp: "important", role: "fat" },
          { i: "cebola", qty: 0.5, unit: "un", g: 75, imp: "important", role: "aromatic", prep: "picadinha" },
          { i: "alho", qty: 1, unit: "dente", g: 5, imp: "optional", role: "aromatic", prep: "picado" },
          { i: "arroz-arboreo", qty: 1.5, unit: "xicara", g: 270, imp: "essential", role: "base" },
          { i: "vinho-branco", qty: 0.5, unit: "xicara", g: 120, imp: "important", role: "acid" },
          { i: "sal", qty: null, unit: "a_gosto", g: null, imp: "important", role: "seasoning", scales: false },
        ],
      },
      {
        title: "Para dar cremosidade",
        items: [
          { i: "manteiga", qty: 2, unit: "colher_sopa", g: 30, imp: "important", role: "fat", prep: "gelada" },
          { i: "parmesao", qty: 60, unit: "g", g: 60, imp: "important", role: "seasoning", prep: "ralado" },
          { i: "salsinha", qty: 1, unit: "colher_sopa", g: 4, imp: "optional", role: "garnish", prep: "picada" },
          {
            i: "pimenta-do-reino",
            qty: null,
            unit: "a_gosto",
            g: null,
            imp: "optional",
            role: "seasoning",
            scales: false,
          },
        ],
      },
    ],
    seasonings: [
      {
        i: "vinho-branco",
        label: "Vinho branco",
        why: "A acidez equilibra a cremosidade do queijo e da manteiga. Sem vinho, use 1 colher de sopa de suco de limão no fim.",
      },
      { i: "parmesao", label: "Parmesão", why: "Sal e sabor profundo (umami) que amarram o prato." },
      { i: "shitake", label: "Shiitake", why: "Sabor mais intenso e defumado que o cogumelo-paris sozinho." },
      { label: "Tomilho fresco", why: "Quer um toque a mais? Algumas folhas junto com os cogumelos.", upgrade: true },
    ],
    variations: [
      "Com cogumelo seco: hidrate 20 g de funghi em água quente e use essa água no caldo.",
      "Vegano: azeite no lugar da manteiga e levedura nutricional no lugar do queijo.",
    ],
    steps: [
      passo("Aqueça o caldo e mantenha quente em fogo mínimo.", "caldo-de-legumes"),
      passo("Doure os cogumelos no azeite em fogo alto, tempere com sal e reserve.", "cogumelo-paris shitake azeite", {
        cue: "cogumelos dourados nas bordas, sem água no fundo",
        timer: 300,
        mistake: "Salgar no começo: o cogumelo solta água e cozinha em vez de dourar.",
      }),
      passo(
        "Na mesma panela, manteiga e cebola até ficar transparente; junte alho e o arroz e toste 2 min.",
        "manteiga cebola alho arroz-arboreo",
        {
          cue: "grãos com borda translúcida e centro branco, cheiro de pipoca leve",
          timer: 360,
          technique: "dourar-cebola",
        },
      ),
      passo("Junte o vinho e deixe evaporar.", "vinho-branco", {
        cue: "o cheiro de álcool some e o fundo fica quase seco",
        timer: 60,
      }),
      passo("Adicione o caldo concha a concha, mexendo, por 16 a 18 min.", "caldo-de-legumes", {
        cue: "grão macio com um leve firme no centro e risoto que escorre devagar, como uma onda",
        timer: 1020,
        technique: "risoto-caldo",
      }),
      passo(
        "Fora do fogo, manteiga gelada, parmesão e os cogumelos. Descanse 1 min.",
        "manteiga#2 parmesao cogumelo-paris shitake",
      ),
    ],
    beginner: [
      passo(
        "Pique a cebola bem miudinha e o alho também. Quanto menor a cebola, mais ela some no risoto.",
        "cebola alho",
      ),
      passo(
        "Limpe os cogumelos com papel úmido. Fatie os de Paris. Do shitake, tire o talo duro e corte o chapéu em tiras.",
        "cogumelo-paris shitake",
      ),
      passo(
        "Rale o parmesão, pique a salsinha e volte com a manteiga da finalização para a geladeira.",
        "parmesao salsinha manteiga#2",
      ),
      passo(
        "Esquente o caldo numa panela até quase ferver e deixe no fogo mínimo, ao lado da panela do risoto. Ele precisa ficar quente até o fim.",
        "caldo-de-legumes",
      ),
      passo(
        "Aqueça o azeite na panela larga em fogo alto. Espalhe os cogumelos numa camada só e não mexa por 2 minutos. Mexa e doure mais 3. Só agora ponha uma pitada de sal. Passe para um prato.",
        "cogumelo-paris shitake azeite sal",
        {
          cue: "cogumelos dourados nas bordas, sem água no fundo",
          timer: 300,
          mistake: "Salgar no começo: o cogumelo solta água e cozinha em vez de dourar.",
        },
      ),
      passo(
        "Baixe para fogo médio e derreta a colher de manteiga. Refogue a cebola por 4 minutos, sem dourar, e o alho por 30 segundos.",
        "manteiga cebola alho",
        { cue: "cebola transparente e macia", timer: 270, technique: "dourar-cebola" },
      ),
      passo(
        "Junte o arroz seco, sem lavar, e mexa por 2 minutos. Ele tosta e fica envolvido na manteiga.",
        "arroz-arboreo",
        {
          cue: "grãos com borda transparente e centro branco",
          timer: 120,
          mistake: "Lavar o arroz: você joga fora o amido que faz o creme.",
        },
      ),
      passo(
        "Despeje o vinho e mexa até quase sumir, cerca de 1 minuto. O cheiro de álcool tem que passar.",
        "vinho-branco",
        { cue: "o cheiro de álcool some e o fundo fica quase seco", timer: 60 },
      ),
      passo(
        "Ponha uma concha de caldo quente e mexa devagar. Quando a colher abrir um caminho no fundo e ele demorar a fechar, ponha outra concha. Repita por 16 a 18 minutos.",
        "caldo-de-legumes",
        {
          cue: "grão macio com um leve firme no centro e risoto que escorre devagar, como uma onda",
          timer: 1020,
          technique: "risoto-caldo",
        },
      ),
      passo(
        "A partir dos 15 minutos, prove um grão a cada concha. Ele deve estar macio, com o centro levemente firme. Pare de pôr caldo quando chegar aí, mesmo que sobre.",
        "",
        { cue: "risoto que escorre devagar quando você inclina a panela" },
      ),
      passo(
        "Desligue o fogo. Junte a manteiga gelada e o parmesão e mexa com força por 30 segundos, até ficar cremoso. Misture metade dos cogumelos, prove, acerte o sal e tampe por 1 minuto.",
        "manteiga#2 parmesao cogumelo-paris shitake sal",
      ),
      passo(
        "Sirva na hora em prato fundo, com o resto dos cogumelos, a salsinha e pimenta moída por cima.",
        "salsinha pimenta-do-reino",
      ),
    ],
    plating:
      "Prato fundo aquecido. Bata no fundo do prato para o risoto se espalhar sozinho. Por cima, o resto dos cogumelos, lascas de parmesão, salsinha e pimenta.",
    leftovers: "Vira arancini: bolinhas recheadas com queijo, empanadas e fritas ou assadas na airfryer.",
    storage: "Geladeira por até 2 dias. Reaqueça com um pouco de caldo, mexendo.",
    pairings: [
      { kind: "side", text: "Salada de rúcula com lascas de parmesão" },
      { kind: "drink", text: "Vinho branco seco" },
    ],
  },
  {
    slug: "curry-grao-de-bico",
    title: "Curry de grão-de-bico com leite de coco",
    subtitle: "Vegano, cremoso e pronto em 30 minutos",
    tier: "simple_special",
    origin: "Inspiração indiana",
    whyGood: "Especiarias tostadas no óleo antes do tomate dão a profundidade de um curry que cozinhou por horas.",
    meals: ["lunch", "dinner"],
    cuisine: "indiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 30,
    servings: 4,
    cost: 1,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela média", "Colher de pau", "Ralador"],
    imageAlt: "Tigela de curry alaranjado com grão-de-bico, espinafre e coentro, ao lado de arroz e meio limão.",
    groups: [
      {
        title: "Base",
        items: [
          { i: "oleo", qty: 2, unit: "colher_sopa", g: 26, imp: "important", role: "fat" },
          { i: "cebola", qty: 1, unit: "un", g: 150, imp: "important", role: "aromatic", prep: "picada" },
          { i: "alho", qty: 3, unit: "dente", g: 15, imp: "important", role: "aromatic", prep: "picado" },
          { i: "gengibre", qty: 1, unit: "colher_sopa", g: 8, imp: "important", role: "aromatic", prep: "ralado" },
          { i: "curry-em-po", qty: 1, unit: "colher_sopa", g: 6, imp: "essential", role: "seasoning" },
          { i: "curcuma", qty: 0.5, unit: "colher_cha", g: 1, imp: "optional", role: "seasoning" },
          { i: "cominho", qty: 1, unit: "colher_cha", g: 2, imp: "optional", role: "seasoning" },
        ],
      },
      {
        title: "Curry",
        items: [
          { i: "tomate-pelado", qty: 400, unit: "g", g: 400, imp: "important", role: "base", prep: "amassado" },
          {
            i: "grao-de-bico-cozido",
            qty: 2,
            unit: "xicara",
            g: 330,
            imp: "essential",
            role: "protein",
            prep: "escorrido",
          },
          { i: "leite-de-coco", qty: 200, unit: "ml", g: 200, imp: "important", role: "fat" },
          { i: "espinafre", qty: 2, unit: "xicara", g: 60, imp: "optional", role: "base" },
          { i: "sal", qty: null, unit: "a_gosto", g: null, imp: "important", role: "seasoning", scales: false },
        ],
      },
      {
        title: "Para finalizar",
        items: [
          { i: "limao", qty: 0.5, unit: "un", g: 15, imp: "important", role: "acid", prep: "suco" },
          { i: "coentro", qty: 2, unit: "colher_sopa", g: 6, imp: "optional", role: "garnish", prep: "picado" },
        ],
      },
    ],
    seasonings: [
      {
        i: "curry-em-po",
        label: "Curry em pó",
        why: "Mistura pronta de especiarias que dá a base do sabor; tostado, fica muito mais aromático.",
      },
      { i: "gengibre", label: "Gengibre", why: "Picância fresca que equilibra a gordura do leite de coco." },
      { i: "limao", label: "Limão no final", why: "Acorda todos os sabores. Sem ele, o curry fica pesado." },
      { label: "Pimenta dedo-de-moça", why: "Quer picante? 1 picada sem sementes junto com o alho.", upgrade: true },
    ],
    variations: [
      "Com abóbora em cubos, cozida junto com o tomate.",
      "Com frango em cubos selado antes da cebola (deixa de ser vegano).",
    ],
    steps: [
      passo("Refogue a cebola no óleo até dourar; junte alho e gengibre por 1 min.", "oleo cebola alho gengibre", {
        cue: "cebola dourada e cheiro forte de alho e gengibre",
        timer: 480,
        technique: "dourar-cebola",
      }),
      passo("Toste as especiarias por 1 min.", "curry-em-po curcuma cominho", {
        cue: "pasta perfumada, sem escurecer",
        timer: 60,
        technique: "tostar-especiarias",
      }),
      passo("Junte tomate e grão-de-bico; cozinhe 10 min.", "tomate-pelado grao-de-bico-cozido sal", {
        cue: "molho engrossado, gordura começando a brilhar na superfície",
        timer: 600,
      }),
      passo("Adicione o leite de coco e o espinafre; cozinhe até murchar.", "leite-de-coco espinafre", {
        cue: "espinafre murcho e molho cremoso, cor laranja",
        timer: 180,
      }),
      passo("Desligue, finalize com limão e coentro e acerte o sal.", "limao coentro"),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Descasque o gengibre raspando com uma colher e rale. Escorra o grão-de-bico e passe na água. Amasse o tomate com a mão. Lave o espinafre.",
        "gengibre grao-de-bico-cozido tomate-pelado espinafre",
      ),
      passo(
        "Misture o curry, a cúrcuma e o cominho num potinho. Eles entram juntos e queimam rápido, então precisam estar prontos.",
        "curry-em-po curcuma cominho",
      ),
      passo(
        "Aqueça o óleo em fogo médio e refogue a cebola por 6 a 8 minutos, mexendo de vez em quando, até dourar. Junte o alho e o gengibre e mexa por mais 1 minuto.",
        "oleo cebola alho gengibre",
        { cue: "cebola dourada e cheiro forte de alho e gengibre", timer: 480, technique: "dourar-cebola" },
      ),
      passo(
        "Despeje as especiarias e mexa sem parar por 1 minuto. Se grudar no fundo, pingue uma colher de água.",
        "curry-em-po curcuma cominho",
        { cue: "pasta perfumada, sem escurecer", timer: 60, technique: "tostar-especiarias" },
      ),
      passo(
        "Junte o tomate e o grão-de-bico, com {0,5 colher de chá} de sal. Quando borbulhar, baixe o fogo e cozinhe por 10 minutos, mexendo às vezes para não grudar.",
        "tomate-pelado grao-de-bico-cozido sal",
        { cue: "molho engrossado, gordura começando a brilhar na superfície", timer: 600 },
      ),
      passo(
        "Junte o leite de coco e misture. Ponha o espinafre aos punhados: parece muito, mas murcha em segundos. Cozinhe por 2 a 3 minutos.",
        "leite-de-coco espinafre",
        { cue: "espinafre murcho e molho cremoso, cor laranja", timer: 180 },
      ),
      passo(
        "Desligue o fogo e esprema o limão, segurando as sementes com a mão. Prove e, se estiver sem graça, ponha mais uma pitada de sal.",
        "limao sal",
      ),
      passo("Pique o coentro, espalhe por cima e sirva com arroz branco.", "coentro"),
    ],
    plating:
      "Arroz de um lado da tigela, curry do outro, coentro e um fio de leite de coco por cima, meio limão ao lado.",
    leftovers: "Fica ainda melhor no dia seguinte. Reaqueça com um pouco de água.",
    storage: "Geladeira por até 4 dias; congela por 3 meses. Ótimo para marmita.",
    pairings: [
      { kind: "side", text: "Arroz basmati ou pão sírio" },
      { kind: "drink", text: "Lassi de manga ou chá gelado" },
    ],
  },
  {
    slug: "brigadeiro-de-colher",
    title: "Brigadeiro de colher",
    subtitle: "Cremoso, com cacau de verdade",
    tier: "simple_special",
    origin: "Clássico brasileiro",
    whyGood: "Cacau 100% e um pouco de creme de leite no fim deixam o brigadeiro menos doce e com textura de mousse.",
    meals: ["supper", "snack"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 15,
    totalMin: 15,
    servings: 4,
    cost: 1,
    moods: ["comfort", "quick"],
    equipment: ["stove"],
    utensils: ["Panela pequena de fundo grosso", "Espátula de silicone"],
    imageAlt: "Tacinhas de vidro com brigadeiro cremoso e brilhante, colherzinha e cacau polvilhado por cima.",
    groups: [
      {
        title: "Brigadeiro",
        items: [
          { i: "leite-condensado", qty: 395, unit: "g", g: 395, imp: "essential", role: "base" },
          { i: "cacau-em-po", qty: 3, unit: "colher_sopa", g: 21, imp: "essential", role: "base", prep: "peneirado" },
          { i: "manteiga", qty: 1, unit: "colher_sopa", g: 15, imp: "important", role: "fat" },
          { i: "sal", qty: null, unit: "pitada", g: null, imp: "optional", role: "seasoning", scales: false },
          { i: "creme-de-leite", qty: 100, unit: "g", g: 100, imp: "important", role: "fat" },
        ],
      },
    ],
    seasonings: [
      { i: "sal", label: "Pitada de sal", why: "Realça o chocolate e corta o excesso de doce." },
      {
        i: "cacau-em-po",
        label: "Cacau 100%",
        why: "Sabor de chocolate de verdade, menos açucarado que achocolatado.",
      },
      {
        label: "Raspas de laranja ou café",
        why: "Quer um toque a mais? Raspas de laranja ou 1 colher de chá de café solúvel na panela.",
        upgrade: true,
      },
    ],
    variations: [
      "Branco: sem cacau, com raspas de limão no final.",
      "Meio amargo: 50 g de chocolate 70% picado junto com o creme de leite.",
    ],
    steps: [
      passo(
        "Misture leite condensado, cacau, manteiga e sal na panela fria.",
        "leite-condensado cacau-em-po manteiga sal",
      ),
      passo("Cozinhe em fogo baixo, mexendo sem parar, até soltar do fundo por 1 a 2 segundos.", "leite-condensado", {
        cue: "ao inclinar a panela, a massa escorrega inteira e mostra o fundo por 1 ou 2 segundos",
        timer: 540,
        technique: "ponto-brigadeiro",
        warning: "Açúcar quente queima: não prove direto da panela.",
        mistake: "Passar do ponto: depois de frio ele fica duro, não de colher.",
      }),
      passo("Desligue, misture o creme de leite e distribua em potinhos.", "creme-de-leite"),
      passo("Sirva morno ou gelado."),
    ],
    beginner: [
      passo(
        "Deixe as tacinhas separadas. Passe o cacau pela peneira, apertando com a colher, para não formar bolinhas.",
        "cacau-em-po",
      ),
      passo(
        "Com o fogo ainda desligado, ponha na panela o leite condensado, o cacau, a manteiga e o sal. Misture com a espátula até ficar tudo marrom, sem pontos de cacau seco.",
        "leite-condensado cacau-em-po manteiga sal",
      ),
      passo(
        "Ligue o fogo baixo e mexa sem parar, raspando o fundo e as laterais. No começo parece que nada acontece; depois de uns 5 minutos começa a borbulhar e engrossar. Leva de 8 a 10 minutos.",
        "leite-condensado",
        {
          cue: "ao inclinar a panela, a massa escorrega inteira e mostra o fundo por 1 ou 2 segundos",
          timer: 540,
          technique: "ponto-brigadeiro",
          warning: "Açúcar quente queima: não prove direto da panela.",
          mistake: "Passar do ponto: depois de frio ele fica duro, não de colher.",
        },
      ),
      passo(
        "Teste o ponto: incline a panela. Se a massa escorregar inteira e o fundo aparecer por 1 ou 2 segundos, desligue. Se voltar na hora, mexa mais 1 minuto e teste de novo.",
        "",
        { cue: "massa que escorrega inteira e mostra o fundo" },
      ),
      passo(
        "Fora do fogo, junte o creme de leite e mexa até ficar liso e brilhante. No começo parece que separou: continue mexendo que ele une.",
        "creme-de-leite",
      ),
      passo(
        "Distribua nas tacinhas com uma colher, enquanto está mole, e deixe amornar por 10 minutos antes de comer.",
        "",
        { timer: 600, warning: "Doce recém-saído do fogo queima a boca." },
      ),
      passo("Coma morno, com textura de calda, ou leve à geladeira por 1 hora para ficar como mousse."),
    ],
    plating:
      "Tacinhas pequenas de vidro, cacau peneirado por cima e uma colherzinha espetada. Granulado de chocolate de boa qualidade dá o acabamento clássico.",
    leftovers: "Se endurecer na geladeira, 10 segundos no micro-ondas devolvem a cremosidade.",
    storage: "Geladeira por até 5 dias, coberto.",
    pairings: [
      { kind: "drink", text: "Café espresso" },
      { kind: "side", text: "Morangos frescos para mergulhar" },
    ],
  },
  {
    slug: "bruschetta-tomate",
    title: "Bruschetta de tomate e manjericão",
    subtitle: "Pão tostado, alho esfregado e tomate temperado",
    tier: "simple_special",
    origin: "Clássico italiano",
    whyGood: "Esfregar o alho cru no pão ainda quente perfuma tudo sem ficar ardido.",
    meals: ["snack", "supper"],
    cuisine: "italiana",
    difficulty: 1,
    activeMin: 15,
    totalMin: 15,
    servings: 4,
    cost: 1,
    moods: ["light", "quick", "impress"],
    equipment: ["oven"],
    utensils: ["Assadeira", "Tábua e faca serrilhada", "Tigela"],
    imageAlt: "Fatias de pão tostado cobertas de tomate em cubos brilhando de azeite, com folhas de manjericão.",
    groups: [
      {
        title: "Tomate temperado",
        items: [
          {
            i: "tomate",
            qty: 4,
            unit: "un",
            g: 480,
            imp: "essential",
            role: "base",
            prep: "sem sementes, em cubinhos",
          },
          {
            i: "manjericao",
            qty: 0.5,
            unit: "maco",
            g: 15,
            imp: "important",
            role: "aromatic",
            prep: "folhas rasgadas",
          },
          { i: "azeite", qty: 3, unit: "colher_sopa", g: 39, imp: "important", role: "fat" },
          { i: "sal", qty: 0.5, unit: "colher_cha", g: 3, imp: "important", role: "seasoning" },
          {
            i: "pimenta-do-reino",
            qty: null,
            unit: "a_gosto",
            g: null,
            imp: "optional",
            role: "seasoning",
            scales: false,
          },
          { i: "vinagre-balsamico", qty: 1, unit: "colher_cha", g: 5, imp: "optional", role: "acid" },
        ],
      },
      {
        title: "Pão",
        items: [
          {
            i: "pao-italiano",
            qty: 8,
            unit: "fatia",
            g: 320,
            imp: "essential",
            role: "base",
            prep: "fatias de 1,5 cm",
          },
          { i: "alho", qty: 1, unit: "dente", g: 5, imp: "important", role: "aromatic", prep: "cortado ao meio" },
        ],
      },
    ],
    seasonings: [
      {
        i: "manjericao",
        label: "Manjericão",
        why: "Rasgado com as mãos (não picado na faca) escurece menos e solta mais aroma.",
      },
      {
        i: "sal",
        label: "Sal no tomate",
        why: "Puxa o suco do tomate e vira o próprio molho. Tempere 10 minutos antes.",
      },
      {
        i: "vinagre-balsamico",
        label: "Balsâmico",
        why: "Um fio dá doçura e acidez que realçam o tomate.",
        upgrade: true,
      },
    ],
    variations: [
      "Com muçarela de búfala em pedaços (deixa de ser vegana).",
      "Com tomate-cereja assado no lugar do cru, no inverno.",
    ],
    steps: [
      passo(
        "Tempere o tomate com sal, manjericão, azeite e pimenta. Descanse 10 min.",
        "tomate sal manjericao azeite pimenta-do-reino",
        { timer: 600 },
      ),
      passo("Toste o pão regado com azeite no forno a 220 °C, 6 a 8 min.", "pao-italiano azeite", {
        cue: "pão dourado nas bordas e crocante por fora, ainda macio no meio",
        timer: 420,
        technique: "pao-tostado-alho",
        warning: "Use luva para tirar a assadeira.",
      }),
      passo("Esfregue o alho no pão ainda quente.", "alho"),
      passo("Cubra com o tomate na hora de servir e finalize com balsâmico.", "tomate vinagre-balsamico", {
        mistake: "Montar com antecedência: o pão amolece.",
      }),
    ],
    beginner: [
      passo(
        "Ligue o forno a 220 °C agora, com a grade no meio. Ele leva de 10 a 15 minutos para esquentar, e o tempo da receita só vale com ele já quente.",
      ),
      passo(
        "Lave os tomates, corte em quatro, tire as sementes com a colher e pique em cubinhos. Lave o manjericão, seque bem e rasgue as folhas com a mão.",
        "tomate manjericao",
      ),
      passo(
        "Na tigela, misture o tomate, o sal, a pimenta, quase todo o manjericão e {2 colheres de sopa} do azeite. Deixe parado por 10 minutos para soltar o suco.",
        "tomate sal manjericao azeite pimenta-do-reino",
        { timer: 600 },
      ),
      passo(
        "Corte o pão em fatias de 1,5 cm com a faca de serra. Corte o dente de alho ao meio, sem picar.",
        "pao-italiano alho",
      ),
      passo(
        "Arrume as fatias na assadeira e pincele com o resto do azeite. Asse de 6 a 8 minutos, olhando a partir dos 5.",
        "pao-italiano azeite",
        {
          cue: "pão dourado nas bordas e crocante por fora, ainda macio no meio",
          timer: 420,
          technique: "pao-tostado-alho",
          warning: "Use luva para tirar a assadeira.",
        },
      ),
      passo(
        "Com o pão ainda quente, segure a fatia pela borda e esfregue o lado cortado do alho por cima, como uma lixa. Duas passadas bastam.",
        "alho pao-italiano",
      ),
      passo(
        "Com uma colher furada, ponha o tomate sobre cada fatia, deixando o líquido na tigela. Pingue o balsâmico, ponha o resto do manjericão e sirva na hora.",
        "tomate vinagre-balsamico",
        { mistake: "Montar com antecedência: o pão amolece." },
      ),
    ],
    plating:
      "Numa tábua de madeira, fatias levemente sobrepostas, folhas inteiras de manjericão por cima e um fio de azeite no final.",
    leftovers: "Guarde o pão e o tomate separados. O tomate temperado vira molho para massa.",
    storage: "Tomate temperado: geladeira por 1 dia. Pão tostado: pote fechado por 2 dias.",
    pairings: [
      { kind: "side", recipe: "shakshuka" },
      { kind: "drink", text: "Vinho tinto leve ou suco de uva" },
    ],
  },
];
