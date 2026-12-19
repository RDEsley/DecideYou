import type { SeedTechnique } from "./types";

/** Segunda leva de técnicas: cada uma explica o porquê, em linguagem de casa. */
export const TECHNIQUES_2: SeedTechnique[] = [
  {
    slug: "goma-tapioca",
    title: "Tapioca que não quebra",
    body: "Passe a goma por uma peneira direto na frigideira fria ou morna, em camada uniforme. O calor une os grãos sozinho: não precisa de gordura. Quando as bordas soltarem e a superfície deixar de parecer pó, vire. Tostar demais resseca e quebra.",
  },
  {
    slug: "omelete-dobra",
    title: "Omelete macia e bem dobrada",
    body: "Bata os ovos só até unir. Em fogo médio-baixo, puxe as bordas para o centro e incline a frigideira para o ovo cru ocupar o espaço. Recheie quando o topo estiver quase firme, dobre e tire: ela termina de cozinhar no prato.",
  },
  {
    slug: "escaldar-polvilho",
    title: "Escaldar o polvilho",
    body: "Líquido fervendo sobre o polvilho cozinha parte do amido, que passa a segurar água. No forno, essa água vira vapor e estufa a massa. Misture com colher, espere amornar e só então junte os ovos, para eles não cozinharem.",
    level: 2,
  },
  {
    slug: "hidratar-flocao",
    title: "Hidratar o flocão",
    body: "O cuscuz fica fofo quando o grão bebe a água antes de ir ao vapor. Misture água com sal aos poucos, espere 10 minutos e teste: apertado na mão, forma um bolinho que se desfaz fácil. Não aperte a massa na cuscuzeira.",
  },
  {
    slug: "caramelo",
    title: "Caramelo sem queimar nem cristalizar",
    body: "Derreta o açúcar em fogo médio-baixo, numa camada uniforme. Balance a panela em vez de mexer com a colher. Tire quando chegar à cor de guaraná: em segundos ele passa do ponto e amarga. O caramelo passa de 160 °C: cuidado com respingos e não prove quente.",
    level: 2,
  },
  {
    slug: "hidratar-chia",
    title: "Chia sem grumos",
    body: "A semente cria um gel que engrossa o líquido sem fogo. Misture, espere 5 minutos e misture de novo, porque é nesse começo que ela gruda. Depois, pelo menos 2 horas de geladeira.",
  },
  {
    slug: "ovo-cozido",
    title: "Ovo cozido no ponto que você quer",
    body: "Ponha o ovo na água já fervendo e conte: 7 minutos para gema cremosa, 10 para gema firme. Passe para água gelada: o cozimento para e a casca solta melhor. Gestantes, crianças pequenas e idosos devem preferir a gema firme.",
  },
  {
    slug: "abacate-ponto",
    title: "Escolher e segurar o abacate",
    body: "Maduro, ele cede de leve à pressão da palma da mão. Verde? Deixe num saco de papel com uma banana por um ou dois dias. O limão atrasa o escurecimento, mas não impede: prepare perto da hora e cubra com filme encostado na polpa.",
  },
  {
    slug: "ponto-bolo",
    title: "Saber quando o bolo está pronto",
    body: "Misture a farinha só até sumir: bater muito forma glúten e deixa a massa dura. Não abra o forno na primeira meia hora. Está pronto quando as bordas soltam, o centro volta ao toque e o palito sai limpo ou com farelos, nunca com massa líquida.",
  },
  {
    slug: "escorrer-bem",
    title: "Escorrer para não encharcar",
    body: "Recheio molhado amolece pão e massa. Escorra conservas na peneira e aperte com as costas da colher. Folhas e legumes lavados vão para um pano limpo. O molho entra aos poucos, até dar liga.",
  },
  {
    slug: "selar-carne",
    title: "Dourar a carne de verdade",
    body: "O sabor vem da crosta, e crosta não se forma com água. Seque a carne, aqueça bem a panela e trabalhe em levas, sem amontoar. Deixe quieta até soltar do fundo. Os pedacinhos marrons que sobram são ouro: solte com um pouco de líquido e use no molho.",
  },
  {
    slug: "panela-de-pressao",
    title: "Panela de pressão sem medo",
    body: "Confira se a válvula e a borracha estão limpas e não passe de dois terços da altura. Comece em fogo alto, baixe quando chiar e conte o tempo dali. No fim, desligue e espere a pressão sair sozinha. Nunca force a tampa nem levante a válvula com garfo.",
  },
  {
    slug: "fritura",
    title: "Fritura sequinha e segura",
    body: "O óleo deve ficar perto de 170 a 180 °C: um pedacinho de massa afunda, sobe e borbulha. Frite poucos por vez, porque o óleo frio encharca. Escorra em grade ou papel. Não deixe a panela sozinha; se pegar fogo, desligue e tampe. Nunca jogue água.",
    level: 2,
  },
  {
    slug: "homus-liso",
    title: "Homus bem liso",
    body: "Bata primeiro o tahine com o limão até clarear: ele incorpora ar. Depois o grão-de-bico, de preferência morno, com água gelada aos poucos. Bata mais tempo do que parece necessário, uns 3 ou 4 minutos. Tirar a casca dos grãos ajuda, mas é opcional.",
  },
  {
    slug: "empanar",
    title: "Empanar sem soltar a casca",
    body: "Alimento seco, ovo batido, farinha: nessa ordem. Use uma mão para o molhado e outra para o seco. Aperte a farinha, sacuda o excesso e espere 5 minutos antes de cozinhar, para a camada grudar.",
  },
  {
    slug: "banho-maria",
    title: "Banho-maria",
    body: "A água em volta da forma não passa de 100 °C e protege o ovo do calor direto. Use água já quente até a metade da altura. Pudim com furinhos ou talhado é sinal de calor demais. Tire quando o centro ainda tremer como gelatina.",
    level: 2,
  },
  {
    slug: "bolo-micro-ondas",
    title: "Bolo no micro-ondas",
    body: "Ele cozinha rápido e não doura, então a margem é de segundos. Encha a caneca só até a metade, comece pelo tempo menor e vá de 15 em 15 segundos. Tire com o topo ainda úmido: o calor de dentro termina.",
  },
  {
    slug: "acido-engrossa",
    title: "Por que o limão engrossa o creme",
    body: "O ácido da fruta aproxima as proteínas do leite, e a mistura encorpa sem fogo e sem gelatina. Bata o creme primeiro e junte o suco por último, em fio. Pelo menos 3 horas de geladeira terminam de firmar.",
  },
  {
    slug: "ponto-peixe",
    title: "O ponto do peixe",
    body: "Cru, o peixe é translúcido; pronto, é opaco e se abre em lascas quando você gira o garfo. Tire assim que chegar lá, porque um minuto a mais já resseca. Com termômetro: 63 °C no centro.",
  },
  {
    slug: "ponto-camarao",
    title: "O ponto do camarão",
    body: "Um a dois minutos por lado bastam. Em forma de C, rosado e opaco: pronto. Enrolado em O: passou. Seque bem antes, use a panela quente e, em ensopados, junte só no fim.",
  },
  {
    slug: "farofa-umida",
    title: "Farinha de mandioca no ponto",
    body: "A farinha bebe gordura e umidade. Ponha aos poucos, em fogo baixo, mexendo, e pare quando os grãos estiverem soltos e levemente úmidos. Se secar, um pouco de manteiga resolve. Se empapar, mais um minuto de fogo.",
  },
  {
    slug: "dessalgar",
    title: "Dessalgar a carne",
    body: "Corte em cubos, cubra com bastante água fria e deixe na geladeira por 12 horas, com 3 ou 4 trocas. Com pressa: ferva, descarte a água e repita duas ou três vezes. Sempre prove um pedaço cozido antes de pôr sal no resto da receita.",
  },
  {
    slug: "arroz-soltinho",
    title: "Arroz soltinho",
    body: "Refogar o grão na gordura cria uma capa que segura o amido. Use água quente, mexa uma vez, baixe o fogo e deixe a tampa com uma fresta. Quando aparecerem furinhos e a água sumir, desligue e espere 5 minutos tampado antes de soltar com o garfo.",
  },
  {
    slug: "vinagrete",
    title: "Vinagrete que não separa",
    body: "Comece com ácido, sal e mostarda, que segura a mistura. Junte o azeite em fio, batendo. A proporção de partida é 3 partes de azeite para 1 de ácido; com grãos, pode ser mais ácido. Prove numa folha, não na colher.",
  },
  {
    slug: "quiabo-sem-baba",
    title: "Quiabo sem baba",
    body: "A baba se solta com água e com panela cheia. Lave o quiabo inteiro, seque muito bem e só então corte. Espalhe em frigideira quente, sem amontoar e sem tampa, mexendo pouco, até dourar. Um pouco de limão ajuda. O sal entra no fim.",
  },
  {
    slug: "fogo-alto-wok",
    title: "Saltear em fogo alto",
    body: "Deixe tudo cortado e o molho pronto antes de acender o fogo: depois não dá tempo. A panela precisa estar muito quente e quase vazia. Cozinhe em levas, mexa sempre e junte tudo só no final. Assim os legumes ficam crocantes e nada solta água.",
    level: 2,
  },
  {
    slug: "massa-podre",
    title: "Massa amanteigada que esfarela",
    body: "Manteiga gelada em pedacinhos cria camadas. Misture com a ponta dos dedos só até parecer farofa, una com o mínimo de água e pare. O descanso na geladeira relaxa a massa e evita que ela encolha. Pré-asse com peso para o fundo não encharcar.",
    level: 2,
  },
  {
    slug: "sopa-lisa",
    title: "Bater sopa quente com segurança",
    body: "O vapor preso empurra a tampa. Encha o copo só até a metade, tire a tampinha do centro, cubra com um pano dobrado e comece na velocidade baixa. Se tiver mixer, bata direto na panela, fora do fogo. Afine com água quente aos poucos.",
  },
  {
    slug: "legumes-assados",
    title: "Legumes que tostam em vez de cozinhar",
    body: "Forno a 200 °C ou mais, legumes secos, azeite que cubra de leve e uma camada só, com espaço. Corte no mesmo tamanho e dê vantagem aos duros, como cenoura. Vire uma vez. Se estão soltando água, a assadeira está cheia.",
  },
  {
    slug: "batata-fofa",
    title: "Batata assada de casca crocante",
    body: "Escolha as maiores e mais farinhentas, como a asterix. Fure com o garfo para o vapor sair, seque a casca e esfregue azeite e sal. Está pronta quando o garfo entra sem resistência. Abra logo: fechada, o vapor deixa a polpa pesada.",
  },
  {
    slug: "prensar-tofu",
    title: "Prensar o tofu",
    body: "O tofu vem cheio de água, que impede o dourado e dilui o molho. Embrulhe num pano limpo com um peso em cima por 15 minutos. Seque, passe no amido e doure sem mexer até soltar do fundo.",
  },
  {
    slug: "pesto-verde",
    title: "Pesto que continua verde",
    body: "Calor e ar escurecem o manjericão. Seque bem as folhas, pulse em vez de bater direto e, se puder, gele o copo antes. Nunca leve o pesto ao fogo: misture com a massa quente fora dele. Para guardar, cubra com um dedo de azeite.",
  },
];
