import { passo } from "./escrita";
import type { SeedRecipe } from "./types";

export const RECIPES_1: SeedRecipe[] = [
  {
    slug: "ovos-mexidos-cremosos",
    title: "Ovos mexidos cremosos",
    subtitle: "Estilo francês, com manteiga dourada e cebolinha",
    tier: "simple_special",
    origin: "Técnica francesa",
    whyGood: "Fogo baixo e espátula transformam três ovos num creme macio que parece de hotel.",
    meals: ["breakfast", "supper"],
    cuisine: "francesa",
    difficulty: 1,
    activeMin: 8,
    totalMin: 10,
    servings: 1,
    cost: 1,
    moods: ["quick", "comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente pequena", "Espátula de silicone", "Tigela e garfo"],
    imageAlt:
      "Ovos mexidos cremosos e brilhantes num prato creme, com cebolinha picada por cima e uma torrada ao lado.",
    groups: [
      {
        title: "Ovos",
        items: [
          { i: "ovo", qty: 3, unit: "un", g: 150, imp: "essential", role: "protein" },
          {
            i: "manteiga",
            qty: 1,
            unit: "colher_sopa",
            g: 15,
            imp: "important",
            role: "fat",
            prep: "gelada, em cubos",
          },
          { i: "sal", qty: null, unit: "pitada", g: null, imp: "important", role: "seasoning", scales: false },
        ],
      },
      {
        title: "Para finalizar",
        items: [
          {
            i: "cebolinha",
            qty: 1,
            unit: "colher_sopa",
            g: 4,
            imp: "optional",
            role: "garnish",
            prep: "picada fininha",
          },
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
        i: "sal",
        label: "Sal",
        why: "Bata o sal com os ovos antes de ir ao fogo: ele deixa a textura mais macia e menos aguada.",
      },
      {
        i: "manteiga",
        label: "Manteiga gelada",
        why: "Entra aos poucos e esfria a panela, o que segura o cozimento e dá brilho.",
      },
      { i: "cebolinha", label: "Cebolinha", why: "Frescor e um leve ardido que cortam a gordura.", upgrade: false },
      {
        label: "Raspas de limão",
        why: "Quer um toque a mais? Um pouco de raspas no final acorda o prato.",
        upgrade: true,
      },
    ],
    variations: [
      "Com ervas: troque a cebolinha por endro ou estragão.",
      "Com queijo: 1 colher de sopa de parmesão no final, fora do fogo.",
    ],
    steps: [
      passo("Bata os ovos com o sal até homogeneizar.", "ovo sal"),
      passo("Em fogo baixo, derreta metade da manteiga e junte os ovos.", "manteiga ovo", {
        cue: "a manteiga espuma, mas não escurece",
      }),
      passo("Mexa sem parar, juntando o resto da manteiga aos poucos, até formar coalhos macios.", "ovo manteiga", {
        cue: "coalhos pequenos, brilhantes e ainda um pouco moles",
        timer: 240,
        technique: "ovos-fogo-baixo",
        mistake: "Aumentar o fogo para ir mais rápido: o ovo endurece e solta água.",
      }),
      passo("Tire do fogo um pouco antes do ponto, finalize com cebolinha e pimenta.", "cebolinha pimenta-do-reino"),
    ],
    beginner: [
      passo(
        "Lave e seque a cebolinha. Junte os talos e corte em rodelinhas bem finas. Corte a manteiga em {6 cubinhos} e volte com ela para a geladeira: gelada, ela segura o cozimento.",
        "cebolinha manteiga",
      ),
      passo(
        "Quebre um ovo por vez numa xícara e passe para a tigela: se cair casca, fica fácil tirar. Junte o sal e bata com o garfo por uns 30 segundos, até clara e gema virarem uma cor só.",
        "ovo sal",
      ),
      passo(
        "Ponha a frigideira em fogo baixo com metade dos cubinhos de manteiga. Quando a manteiga derreter e espumar, despeje os ovos de uma vez.",
        "manteiga ovo",
        { cue: "a manteiga espuma, mas não escurece" },
      ),
      passo(
        "Com a espátula, mexa devagar e sem parar, desenhando um oito e raspando o fundo e os cantos. A cada minuto, junte mais um cubinho de manteiga. Leva de 3 a 5 minutos. Se os ovos firmarem depressa demais, tire a frigideira do fogo por 10 segundos e continue mexendo.",
        "ovo manteiga",
        {
          cue: "pedacinhos de ovo brilhantes e ainda um pouco moles",
          timer: 240,
          technique: "ovos-fogo-baixo",
          mistake: "Aumentar o fogo para ir mais rápido: o ovo endurece e solta água.",
        },
      ),
      passo(
        "Desligue quando os ovos ainda parecerem um pouco moles: o calor da frigideira termina o ponto em 30 segundos.",
        "ovo",
      ),
      passo(
        "Passe logo para um prato, senão eles continuam cozinhando. Espalhe a cebolinha, moa um pouco de pimenta por cima e coma na hora.",
        "cebolinha pimenta-do-reino",
      ),
    ],
    plating: "Sirva em prato aquecido, com a cebolinha por cima e uma torrada cortada na diagonal ao lado.",
    leftovers: "Ovo mexido não reaquece bem: faça na hora a quantidade que vai comer.",
    storage: "Se sobrar, geladeira por até 1 dia, em pote fechado. Melhor usar frio num sanduíche.",
    safety: "Use ovos limpos e íntegros. Quem é gestante, idoso ou tem imunidade baixa deve cozinhar até ficar firme.",
    pairings: [
      { kind: "side", text: "Torrada de pão de fermentação natural" },
      { kind: "drink", text: "Café coado" },
    ],
  },
  {
    slug: "panqueca-americana",
    title: "Panqueca americana fofinha",
    subtitle: "A clássica de café da manhã, alta e macia",
    tier: "classic",
    origin: "Clássico americano",
    whyGood: "Massa batida pouco e descansada por 5 minutos: é isso que deixa a panqueca alta e aerada.",
    meals: ["breakfast", "snack"],
    cuisine: "americana",
    difficulty: 1,
    activeMin: 20,
    totalMin: 25,
    servings: 3,
    cost: 1,
    moods: ["comfort"],
    equipment: ["stove"],
    utensils: ["Frigideira antiaderente", "Espátula", "2 tigelas", "Batedor de arame ou garfo", "Concha"],
    imageAlt: "Pilha de panquecas douradas com um fio de mel escorrendo e um cubo de manteiga derretendo no topo.",
    groups: [
      {
        title: "Secos",
        items: [
          { i: "farinha-de-trigo", qty: 1.5, unit: "xicara", g: 180, imp: "essential", role: "base" },
          { i: "acucar", qty: 2, unit: "colher_sopa", g: 24, imp: "important", role: "sweetener" },
          { i: "fermento-quimico", qty: 1, unit: "colher_sopa", g: 12, imp: "essential", role: "leavening" },
          { i: "sal", qty: null, unit: "pitada", g: null, imp: "important", role: "seasoning", scales: false },
        ],
      },
      {
        title: "Líquidos",
        items: [
          { i: "ovo", qty: 1, unit: "un", g: 50, imp: "important", role: "binder" },
          { i: "leite", qty: 1.25, unit: "xicara", g: 300, imp: "essential", role: "liquid" },
          {
            i: "manteiga",
            qty: 3,
            unit: "colher_sopa",
            g: 40,
            imp: "important",
            role: "fat",
            prep: "derretida e morna",
          },
        ],
      },
      {
        title: "Para servir",
        items: [{ i: "mel", qty: 3, unit: "colher_sopa", g: 60, imp: "optional", role: "sweetener" }],
      },
    ],
    seasonings: [
      { i: "sal", label: "Pitada de sal", why: "Não deixa salgado: faz o doce parecer mais doce e menos chapado." },
      { i: "manteiga", label: "Manteiga derretida", why: "Dá sabor e deixa as bordas levemente crocantes." },
      {
        label: "Baunilha ou canela",
        why: "Quer um toque a mais? 1 colher de chá de essência de baunilha ou ½ de canela na massa.",
        upgrade: true,
      },
    ],
    variations: [
      "Com banana: fatias finas sobre a massa logo depois de pôr na frigideira.",
      "Com gotas de chocolate, salpicadas antes de virar.",
    ],
    steps: [
      passo(
        "Misture os secos numa tigela e os líquidos em outra.",
        "farinha-de-trigo acucar fermento-quimico sal ovo leite manteiga",
      ),
      passo("Junte os líquidos aos secos e misture só até incorporar. Descanse 5 min.", "", {
        timer: 300,
        mistake: "Bater demais: a massa desenvolve glúten e a panqueca fica borrachuda e baixa.",
      }),
      passo("Frigideira em fogo médio-baixo, untada. Uma concha por panqueca; vire quando surgirem bolhas.", "", {
        cue: "bolhas que estouram e não fecham, bordas com cara de secas",
        timer: 150,
        technique: "panqueca-bolhas",
        warning: "Cabo da frigideira virado para dentro do fogão.",
      }),
      passo("Empilhe e sirva quente com mel.", "mel"),
    ],
    beginner: [
      passo(
        "Derreta a manteiga: 20 segundos no micro-ondas ou em fogo baixo numa panelinha. Deixe amornar por 5 minutos, porque quente ela cozinha o ovo. Separe uma colher de chá para untar a frigideira.",
        "manteiga",
      ),
      passo(
        "Numa tigela, misture com o batedor a farinha, o açúcar, o fermento e o sal. Na outra, bata o ovo e depois junte o leite e a manteiga já morna.",
        "farinha-de-trigo acucar fermento-quimico sal ovo leite manteiga",
      ),
      passo(
        "Abra um buraco no meio da farinha e despeje os líquidos ali. Misture com poucos movimentos, só até não ver farinha seca. Grumos pequenos são normais. Deixe a massa quieta por 5 minutos.",
        "",
        { timer: 300, mistake: "Bater demais: a massa desenvolve glúten e a panqueca fica borrachuda e baixa." },
      ),
      passo(
        "Aqueça a frigideira em fogo médio-baixo por 2 minutos. Para testar, pingue uma gota de água: ela deve chiar e sumir. Passe um papel-toalha com um pouco de manteiga no fundo.",
        "manteiga",
        {
          cue: "a gota de água chia e evapora em 2 segundos",
          warning: "Dobre bem o papel e não encoste os dedos na frigideira.",
        },
      ),
      passo(
        "Despeje uma concha rasa de massa no centro e deixe ela se espalhar sozinha. Não mexa nem aperte. Em 2 a 3 minutos aparecem bolhas por toda a superfície.",
        "",
        {
          cue: "bolhas que estouram e não fecham, bordas com cara de secas",
          timer: 150,
          technique: "panqueca-bolhas",
          warning: "Cabo da frigideira virado para dentro do fogão.",
        },
      ),
      passo(
        "Passe a espátula por baixo da panqueca inteira e vire de uma vez, com um movimento curto. Doure o outro lado por 1 minuto, sem apertar.",
        "",
        { cue: "dourada dos dois lados e fofa ao toque", timer: 60 },
      ),
      passo(
        "Passe para um prato e cubra com um pano limpo, para manter quente. Repita com o resto da massa, passando o papel com manteiga a cada duas panquecas. Se começarem a escurecer rápido, baixe o fogo.",
      ),
      passo("Empilhe três panquecas por pessoa e regue com o mel na hora de comer.", "mel"),
    ],
    plating:
      "Pilha de 3 a 4 panquecas, um cubo de manteiga no topo e o mel escorrendo pelas bordas. Frutas vermelhas ao lado deixam a foto pronta.",
    leftovers: "Reaqueça na torradeira ou na frigideira seca, 1 minuto de cada lado.",
    storage: "Geladeira por até 2 dias; congela por 2 meses, separadas por papel-manteiga.",
    pairings: [
      { kind: "side", text: "Frutas vermelhas ou banana fatiada" },
      { kind: "drink", text: "Leite gelado ou café com leite" },
    ],
  },
  {
    slug: "shakshuka",
    title: "Shakshuka",
    subtitle: "Ovos pochê no molho de tomate com pimentão e cominho",
    tier: "classic",
    origin: "Clássico do norte da África e do Oriente Médio",
    whyGood: "Cominho e páprica tostados na gordura antes do tomate dão um molho profundo em 20 minutos.",
    meals: ["breakfast", "lunch", "dinner"],
    cuisine: "norte-africana",
    difficulty: 2,
    activeMin: 15,
    totalMin: 30,
    servings: 2,
    cost: 1,
    moods: ["comfort", "impress"],
    equipment: ["stove"],
    utensils: ["Frigideira funda com tampa", "Colher de pau", "Tábua e faca"],
    imageAlt:
      "Frigideira de shakshuka com quatro ovos de gema mole sobre molho vermelho de tomate, salpicada de coentro.",
    groups: [
      {
        title: "Para o molho",
        items: [
          { i: "azeite", qty: 2, unit: "colher_sopa", g: 26, imp: "important", role: "fat" },
          { i: "cebola", qty: 1, unit: "un", g: 150, imp: "important", role: "aromatic", prep: "picada" },
          {
            i: "pimentao-vermelho",
            qty: 1,
            unit: "un",
            g: 160,
            imp: "important",
            role: "base",
            prep: "em tiras finas",
          },
          { i: "alho", qty: 2, unit: "dente", g: 10, imp: "important", role: "aromatic", prep: "picado" },
          { i: "cominho", qty: 1, unit: "colher_cha", g: 2, imp: "important", role: "seasoning" },
          { i: "paprica-defumada", qty: 1, unit: "colher_cha", g: 2, imp: "important", role: "seasoning" },
          {
            i: "tomate-pelado",
            qty: 400,
            unit: "g",
            g: 400,
            imp: "essential",
            role: "base",
            prep: "amassado com as mãos",
          },
          { i: "acucar", qty: null, unit: "pitada", g: null, imp: "optional", role: "seasoning", scales: false },
          { i: "sal", qty: null, unit: "a_gosto", g: null, imp: "important", role: "seasoning", scales: false },
        ],
      },
      {
        title: "Ovos e finalização",
        items: [
          { i: "ovo", qty: 4, unit: "un", g: 200, imp: "essential", role: "protein" },
          { i: "coentro", qty: 2, unit: "colher_sopa", g: 6, imp: "optional", role: "garnish", prep: "picado" },
        ],
      },
    ],
    seasonings: [
      {
        i: "cominho",
        label: "Cominho",
        why: "É a alma do prato: dá o calor terroso típico da cozinha do norte da África.",
      },
      { i: "paprica-defumada", label: "Páprica defumada", why: "Cor bonita e um defumado que lembra fogão a lenha." },
      { i: "acucar", label: "Pitada de açúcar", why: "Só para equilibrar a acidez do tomate de lata." },
      {
        label: "Pimenta calabresa ou harissa",
        why: "Quer picante? ½ colher de chá junto com as especiarias.",
        upgrade: true,
      },
    ],
    variations: [
      "Verde: troque tomate por espinafre e alho-poró refogados com creme.",
      "Com queijo feta esfarelado por cima antes de tampar.",
    ],
    steps: [
      passo("Refogue cebola e pimentão no azeite até amaciar.", "azeite cebola pimentao-vermelho", {
        cue: "cebola transparente e pimentão macio, dobrando fácil",
        timer: 480,
        technique: "dourar-cebola",
      }),
      passo("Junte alho, cominho e páprica; mexa 1 min.", "alho cominho paprica-defumada", {
        cue: "cheiro forte e tostado, sem escurecer",
        timer: 60,
        technique: "tostar-especiarias",
        mistake: "Deixar o alho queimar: amarga o molho inteiro.",
      }),
      passo("Adicione o tomate, o açúcar e o sal. Cozinhe 10 min até engrossar.", "tomate-pelado acucar sal", {
        cue: "molho grosso, que deixa um rastro quando você passa a colher no fundo",
        timer: 600,
      }),
      passo("Abra {4 covas}, quebre os ovos, tampe e cozinhe 5 a 7 min.", "ovo", {
        cue: "clara toda branca e firme, gema ainda balançando",
        timer: 360,
        warning: "Clara transparente ainda está crua: espere mais um minuto.",
      }),
      passo("Finalize com coentro e sirva na frigideira.", "coentro"),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, deite a metade na tábua e faça cortes finos no comprimento, sem chegar à raiz. Depois corte atravessado. Saem cubinhos iguais.",
        "cebola",
      ),
      passo(
        "Corte o pimentão ao meio, tire o cabo, as sementes e a parte branca, e fatie em tiras finas. Descasque e pique o alho. Amasse o tomate com as mãos dentro de uma tigela.",
        "pimentao-vermelho alho tomate-pelado",
      ),
      passo(
        "Aqueça o azeite na frigideira em fogo médio por 1 minuto. Junte a cebola e o pimentão e mexa a cada minuto, por uns 8 minutos. Se começar a dourar demais, baixe o fogo.",
        "azeite cebola pimentao-vermelho",
        { cue: "cebola transparente e pimentão macio, dobrando fácil", timer: 480, technique: "dourar-cebola" },
      ),
      passo(
        "Junte o alho, o cominho e a páprica. Mexa sem parar por 1 minuto, até o cheiro ficar forte.",
        "alho cominho paprica-defumada",
        {
          cue: "cheiro forte e tostado, sem escurecer",
          timer: 60,
          technique: "tostar-especiarias",
          mistake: "Deixar o alho queimar: amarga o molho inteiro.",
        },
      ),
      passo(
        "Despeje o tomate com o suco, a pitada de açúcar e {2 pitadas} de sal. Quando borbulhar, baixe o fogo e cozinhe por 10 minutos, mexendo de vez em quando.",
        "tomate-pelado acucar sal",
        { cue: "molho grosso, que deixa o fundo aparecendo por um instante quando você passa a colher", timer: 600 },
      ),
      passo("Prove o molho com uma colher limpa e acerte o sal agora: depois dos ovos não dá mais para mexer.", "sal"),
      passo(
        "Com as costas da colher, abra {4 covas} no molho. Quebre um ovo por vez numa xícara e escorregue cada um para dentro de uma cova. Tampe e deixe em fogo baixo de 5 a 7 minutos, sem mexer.",
        "ovo",
        {
          cue: "clara toda branca e firme, gema ainda balançando",
          timer: 360,
          warning: "Clara transparente ainda está crua: espere mais um minuto.",
        },
      ),
      passo("Enquanto os ovos cozinham, lave, seque e pique o coentro.", "coentro"),
      passo(
        "Desligue o fogo e espalhe o coentro. Leve a frigideira à mesa sobre um descanso de panela e sirva com uma colher grande, um ou dois ovos por pessoa.",
        "coentro",
      ),
    ],
    plating: "Sirva na própria frigideira, com coentro por cima, um fio de azeite e pão para molhar.",
    leftovers: "Guarde só o molho, sem os ovos. Reaqueça e cozinhe ovos novos na hora.",
    storage: "Molho: geladeira por 3 dias ou freezer por 3 meses.",
    safety: "Para gestantes, idosos e crianças pequenas, cozinhe até a gema firmar.",
    pairings: [
      { kind: "side", text: "Pão sírio ou pão italiano tostado" },
      { kind: "side", recipe: "bruschetta-tomate" },
    ],
  },
  {
    slug: "strogonoff-de-frango",
    title: "Strogonoff de frango",
    subtitle: "Do jeito brasileiro, com creme de leite e batata palha",
    tier: "classic",
    origin: "Clássico brasileiro de origem russa",
    whyGood: "Frango selado antes de entrar no molho fica suculento e deixa no fundo da panela o sabor que vira molho.",
    meals: ["lunch", "dinner"],
    cuisine: "brasileira",
    difficulty: 1,
    activeMin: 25,
    totalMin: 35,
    servings: 4,
    cost: 2,
    moods: ["comfort", "meal_prep"],
    equipment: ["stove"],
    utensils: ["Panela larga ou frigideira funda", "Colher de pau", "Tábua e faca"],
    imageAlt: "Prato com strogonoff de frango cremoso, arroz branco soltinho e batata palha crocante por cima.",
    groups: [
      {
        title: "Frango",
        items: [
          {
            i: "peito-de-frango",
            qty: 600,
            unit: "g",
            g: 600,
            imp: "essential",
            role: "protein",
            prep: "em cubos de 2 cm",
          },
          { i: "sal", qty: 1, unit: "colher_cha", g: 5, imp: "important", role: "seasoning", scales: true },
          {
            i: "pimenta-do-reino",
            qty: null,
            unit: "a_gosto",
            g: null,
            imp: "optional",
            role: "seasoning",
            scales: false,
          },
          { i: "oleo", qty: 1, unit: "colher_sopa", g: 13, imp: "important", role: "fat" },
        ],
      },
      {
        title: "Para o molho",
        items: [
          { i: "manteiga", qty: 1, unit: "colher_sopa", g: 15, imp: "important", role: "fat" },
          { i: "cebola", qty: 1, unit: "un", g: 150, imp: "important", role: "aromatic", prep: "picada" },
          { i: "alho", qty: 2, unit: "dente", g: 10, imp: "important", role: "aromatic", prep: "picado" },
          { i: "cogumelo-paris", qty: 200, unit: "g", g: 200, imp: "optional", role: "base", prep: "fatiado" },
          { i: "ketchup", qty: 3, unit: "colher_sopa", g: 45, imp: "important", role: "base" },
          { i: "mostarda", qty: 1, unit: "colher_sopa", g: 15, imp: "important", role: "acid" },
          { i: "creme-de-leite", qty: 200, unit: "g", g: 200, imp: "important", role: "fat" },
        ],
      },
      {
        title: "Para servir",
        items: [
          { i: "batata-palha", qty: 1, unit: "xicara", g: 40, imp: "optional", role: "garnish" },
          { i: "salsinha", qty: 1, unit: "colher_sopa", g: 4, imp: "optional", role: "garnish", prep: "picada" },
        ],
      },
    ],
    seasonings: [
      { i: "mostarda", label: "Mostarda", why: "A acidez dela equilibra o creme e deixa o molho menos enjoativo." },
      {
        i: "ketchup",
        label: "Ketchup",
        why: "Dá a cor rosada e o doce-salgado que todo mundo reconhece no strogonoff brasileiro.",
      },
      { i: "pimenta-do-reino", label: "Pimenta-do-reino", why: "Moída na hora, contrasta com a cremosidade." },
      {
        label: "Páprica defumada ou um gole de conhaque",
        why: "Quer um toque a mais? Junte antes do creme de leite.",
        upgrade: true,
      },
    ],
    variations: [
      "De carne: troque por miolo de alcatra em tiras, selado em fogo bem alto.",
      "De cogumelos, sem frango, dobrando os cogumelos.",
    ],
    steps: [
      passo(
        "Tempere o frango com sal e pimenta e sele em partes no óleo quente. Reserve.",
        "peito-de-frango sal pimenta-do-reino oleo",
        {
          cue: "dourado por fora, ainda um pouco rosado no meio (termina no molho)",
          timer: 300,
          technique: "selar-frango",
          mistake: "Colocar tudo de uma vez: o frango solta água e cozinha cinza.",
        },
      ),
      passo(
        "Na mesma panela, manteiga, cebola e alho até dourar; junte os cogumelos.",
        "manteiga cebola alho cogumelo-paris",
        { cue: "cebola dourada e cogumelos murchos, sem água no fundo", timer: 420, technique: "dourar-cebola" },
      ),
      passo("Volte o frango, junte ketchup e mostarda e cozinhe 5 min.", "peito-de-frango ketchup mostarda", {
        cue: "frango branco por dentro ao cortar um cubo maior",
        timer: 300,
      }),
      passo("Desligue, misture o creme de leite e acerte o sal.", "creme-de-leite", {
        cue: "molho rosado, liso e brilhante",
        mistake: "Ferver depois do creme de leite: ele pode talhar.",
      }),
    ],
    beginner: [
      passo(
        "Pique a cebola: corte ao meio pela raiz, tire a casca, faça cortes finos no comprimento e depois atravessados, para saírem cubinhos. Aperte cada dente de alho com o lado da faca, puxe a casca e pique bem miúdo.",
        "cebola alho",
      ),
      passo(
        "Limpe os cogumelos com papel úmido, sem deixar de molho, e corte em fatias. Pique a salsinha.",
        "cogumelo-paris salsinha",
      ),
      passo(
        "Seque o frango com papel-toalha e corte em cubos de 2 cm, todos parecidos, para cozinharem juntos. Tempere com o sal e a pimenta.",
        "peito-de-frango sal pimenta-do-reino",
        {
          warning:
            "Depois de cortar frango cru, lave as mãos, a faca e a tábua com água e sabão antes de tocar em outro alimento.",
        },
      ),
      passo(
        "Aqueça o óleo na panela em fogo alto por 2 minutos. Espalhe metade do frango, com espaço entre os cubos, e não mexa por 3 minutos. Vire e doure mais 2. Passe para um prato.",
        "peito-de-frango oleo",
        {
          cue: "dourado por fora, ainda um pouco rosado no meio (termina no molho)",
          timer: 300,
          technique: "selar-frango",
          mistake: "Colocar tudo de uma vez: o frango solta água e cozinha cinza.",
        },
      ),
      passo(
        "Repita com a outra metade do frango. Não limpe a panela: o dourado grudado no fundo é o sabor do molho.",
        "peito-de-frango",
        { cue: "cubos dourados por fora e fundo da panela marrom, sem queimar", timer: 300 },
      ),
      passo(
        "Baixe para fogo médio e derreta a manteiga. Refogue a cebola por 5 minutos, raspando o fundo com a colher de pau. Junte o alho e mexa por 1 minuto.",
        "manteiga cebola alho",
        { cue: "cebola dourada e alho cheirando", timer: 360, technique: "dourar-cebola" },
      ),
      passo("Junte os cogumelos e mexa até murcharem e a água que soltarem secar.", "cogumelo-paris", {
        cue: "cogumelos murchos e nenhuma água no fundo",
        timer: 300,
      }),
      passo(
        "Devolva o frango com o caldinho do prato. Junte o ketchup e a mostarda, misture bem e deixe 5 minutos em fogo baixo. Corte o maior cubo ao meio para conferir.",
        "peito-de-frango ketchup mostarda",
        { cue: "frango branco por dentro ao cortar um cubo maior", timer: 300 },
      ),
      passo(
        "Desligue o fogo e só então misture o creme de leite. Prove e, se estiver sem graça, ponha mais uma pitada de sal. Se esfriou, volte ao fogo mínimo por 1 minuto, sem deixar ferver.",
        "creme-de-leite",
        { cue: "molho rosado, liso e brilhante", mistake: "Ferver depois do creme de leite: ele pode talhar." },
      ),
      passo(
        "Sirva com a salsinha por cima e a batata palha só na hora, para continuar crocante.",
        "salsinha batata-palha",
      ),
    ],
    plating:
      "Arroz numa metade do prato, strogonoff na outra, batata palha só na hora (para ficar crocante) e salsinha por cima.",
    leftovers: "Reaqueça em fogo baixo com 2 colheres de água, mexendo, sem ferver.",
    storage: "Geladeira por até 3 dias. Congela por 2 meses (o molho pode separar um pouco: mexa bem ao reaquecer).",
    safety:
      "Frango precisa chegar a 74 °C no centro: corte o maior cubo e confira se não está rosado. Lave tábua e faca depois do frango cru.",
    pairings: [
      { kind: "side", text: "Arroz branco soltinho" },
      { kind: "dessert", recipe: "brigadeiro-de-colher" },
    ],
  },
  {
    slug: "frango-iogurte-airfryer",
    title: "Frango no iogurte com limão na airfryer",
    subtitle: "Marinada de especiarias que deixa o frango macio e dourado",
    tier: "simple_special",
    origin: "Inspiração indiana",
    whyGood: "O ácido do iogurte e do limão amacia a carne, e as especiarias douram no calor seco da airfryer.",
    meals: ["lunch", "dinner"],
    cuisine: "indiana",
    difficulty: 1,
    activeMin: 10,
    totalMin: 50,
    servings: 3,
    cost: 2,
    moods: ["light", "meal_prep"],
    equipment: ["airfryer"],
    utensils: ["Tigela", "Pegador", "Faca"],
    imageAlt: "Sobrecoxas douradas e tostadas nas bordas, com fatias de limão e folhas de coentro num prato raso.",
    groups: [
      {
        title: "Marinada",
        items: [
          { i: "iogurte-natural", qty: 170, unit: "g", g: 170, imp: "essential", role: "acid" },
          { i: "limao", qty: 1, unit: "un", g: 30, imp: "important", role: "acid", prep: "suco e raspas" },
          { i: "alho", qty: 3, unit: "dente", g: 15, imp: "important", role: "aromatic", prep: "ralado" },
          { i: "gengibre", qty: 1, unit: "colher_sopa", g: 8, imp: "optional", role: "aromatic", prep: "ralado" },
          { i: "paprica-defumada", qty: 2, unit: "colher_cha", g: 4, imp: "important", role: "seasoning" },
          { i: "cominho", qty: 1, unit: "colher_cha", g: 2, imp: "important", role: "seasoning" },
          { i: "curcuma", qty: 0.5, unit: "colher_cha", g: 1, imp: "optional", role: "seasoning" },
          { i: "sal", qty: 1, unit: "colher_cha", g: 5, imp: "important", role: "seasoning" },
          { i: "azeite", qty: 1, unit: "colher_sopa", g: 13, imp: "important", role: "fat" },
        ],
      },
      {
        title: "Frango",
        items: [
          { i: "sobrecoxa-de-frango", qty: 600, unit: "g", g: 600, imp: "essential", role: "protein" },
          { i: "coentro", qty: 2, unit: "colher_sopa", g: 6, imp: "optional", role: "garnish", prep: "picado" },
        ],
      },
    ],
    seasonings: [
      { i: "iogurte-natural", label: "Iogurte", why: "Amacia sem desmanchar a carne e ajuda a dourar." },
      { i: "paprica-defumada", label: "Páprica", why: "Cor vermelha bonita e defumado suave." },
      { i: "curcuma", label: "Cúrcuma", why: "Cor dourada e um amargor leve que equilibra o limão." },
      {
        label: "Garam masala",
        why: "Quer um toque a mais? 1 colher de chá na marinada leva o prato para mais perto da Índia.",
        upgrade: true,
      },
    ],
    variations: [
      "Com peito de frango: reduza o tempo para 14 a 16 minutos.",
      "No forno: 220 °C por 30 a 35 minutos, em assadeira com grade.",
    ],
    steps: [
      passo(
        "Misture todos os ingredientes da marinada.",
        "iogurte-natural limao alho gengibre paprica-defumada cominho curcuma sal azeite",
      ),
      passo("Envolva o frango e deixe marinar 30 min (ou até 12 h na geladeira).", "sobrecoxa-de-frango", {
        timer: 1800,
        warning: "Marinada com frango cru vai sempre para a geladeira.",
      }),
      passo(
        "Airfryer preaquecida a 200 °C, frango numa camada só, 20 a 22 min, virando na metade.",
        "sobrecoxa-de-frango",
        {
          cue: "bordas bem douradas e líquido transparente ao furar a parte mais grossa",
          timer: 1260,
          technique: "airfryer-sem-lotar",
          mistake: "Encher o cesto: o frango cozinha no vapor e não doura. Faça em duas vezes.",
        },
      ),
      passo("Descanse 5 min e finalize com coentro e limão.", "coentro", { timer: 300 }),
    ],
    beginner: [
      passo(
        "Lave o limão, raspe só a parte verde da casca e depois esprema o suco. Descasque o alho e o gengibre e rale os dois no ralo fino.",
        "limao alho gengibre",
      ),
      passo(
        "Numa tigela, misture o iogurte, o suco e as raspas de limão, o alho, o gengibre, a páprica, o cominho, a cúrcuma, o sal e o azeite.",
        "iogurte-natural limao alho gengibre paprica-defumada cominho curcuma sal azeite",
      ),
      passo(
        "Seque as sobrecoxas com papel-toalha, ponha na tigela e vire até ficarem cobertas de todos os lados. Tampe e leve à geladeira por 30 minutos, ou de um dia para o outro.",
        "sobrecoxa-de-frango",
        { timer: 1800, warning: "Marinada com frango cru vai sempre para a geladeira." },
      ),
      passo(
        "Quando faltarem 5 minutos, ligue a airfryer vazia a 200 °C por 3 minutos, para o cesto já estar quente.",
        "",
        { timer: 180 },
      ),
      passo(
        "Tire o excesso de marinada com os dedos e arrume as sobrecoxas no cesto numa camada só, sem encostar uma na outra. Asse o primeiro lado por 10 minutos.",
        "sobrecoxa-de-frango",
        {
          cue: "parte de cima começando a dourar",
          timer: 600,
          technique: "airfryer-sem-lotar",
          mistake: "Encher o cesto: o frango cozinha no vapor e não doura. Faça em duas vezes.",
        },
      ),
      passo(
        "Vire cada pedaço com o pegador e asse mais 10 a 12 minutos. Fure a parte mais grossa com a faca: se o líquido sair rosado, asse mais 3 minutos e confira de novo.",
        "",
        { cue: "bordas bem douradas e líquido transparente", timer: 660 },
      ),
      passo(
        "Passe o frango para um prato limpo, nunca o mesmo do frango cru, e espere 5 minutos. O caldo volta para dentro da carne.",
        "coentro",
        { timer: 300 },
      ),
      passo("Lave, seque e pique o coentro. Espalhe por cima e sirva.", "coentro"),
    ],
    plating:
      "Fatie as sobrecoxas na diagonal, arrume em leque sobre arroz ou salada, com gomos de limão e coentro por cima.",
    leftovers: "Fica ótimo frio em wrap ou salada. Para reaquecer, 4 minutos na airfryer a 180 °C.",
    storage: "Geladeira por até 3 dias. Cru e marinado, congela por 2 meses.",
    safety: "Frango precisa chegar a 74 °C no centro. Descarte a marinada que teve contato com a carne crua.",
    pairings: [
      { kind: "side", text: "Arroz basmati ou salada de pepino com hortelã" },
      { kind: "drink", text: "Limonada com gengibre" },
    ],
  },
];
