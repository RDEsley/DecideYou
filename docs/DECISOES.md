# Registro de decisões

Formato curto: contexto → decisão → consequência. Decisões novas entram no fim.

## D-001 — Nome e marca: DecideYou

- **Contexto:** a especificação original usava “Decidê”. O nome mudou para **DecideYou**.
- **Decisão:** marca **DecideYou**, mascote **Dedê** (panelinha com tampa-chapéu e vapor em forma de “check”),
  bordão **“Menos dúvida, mais panela.”** e promessa **“Abre, decide, cozinha.”**. O botão principal passa a se chamar
  **“Decide pra mim”** (o trocadilho com o nome continua, sem acento que confunde a busca).
- **Consequência:** `lib/brand.ts` é a fonte única dos textos de marca. Antes de investir em marketing, conferir
  registro no INPI e domínio (“decide” é palavra comum, o registro pode exigir elemento figurativo — o logo ajuda).

## D-002 — Next.js 16 com Cache Components

- **Contexto:** a versão atual do Next.js ativa Cache Components e Partial Prerendering.
- **Decisão:** manter ligado. Páginas públicas e de autenticação são estáticas; tudo que lê sessão fica dentro de
  `<Suspense>` e chama `headers()` antes de tocar no banco.
- **Consequência:** telas carregam a “casca” instantaneamente. Middleware agora se chama `proxy.ts`.

## D-003 — IDs uuidv7 também nas tabelas de autenticação

- **Decisão:** o Better Auth recebe um `generateId` que devolve uuidv7, e as colunas são `uuid` de verdade.
- **Consequência:** chaves ordenáveis por tempo, índices menores, um só tipo de id no banco inteiro.

## D-004 — CSP estática em vez de nonce

- **Contexto:** a especificação pedia CSP com nonce. Nonce exige renderização dinâmica em toda página e é
  **incompatível com Partial Prerendering** (a casca estática não recebe o nonce).
- **Decisão:** CSP estática bem fechada (`default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`,
  `form-action` e `connect-src` restritos). `script-src` ainda precisa de `'unsafe-inline'` para os scripts de
  hidratação do Next.
- **Consequência:** ganho grande de desempenho; risco de XSS mitigado por React (escape por padrão), ausência de
  HTML livre e sanitização de markdown. **Próximo passo:** avaliar o suporte experimental a SRI (hash) do Next.js
  para remover `'unsafe-inline'` sem perder a renderização estática.

## D-005 — Validação de ambiente

- **Decisão:** `lib/env.ts` valida no primeiro uso (runtime). No deploy da Vercel, o build também valida
  (`next.config.ts`). Localmente e no CI, o build não exige segredos, porque as páginas públicas não precisam deles.
- **Consequência:** o CI roda E2E das páginas públicas sem nenhum segredo configurado.

## D-006 — Pool do Neon via WebSocket

- **Decisão:** `drizzle-orm/neon-serverless` (Pool) em vez do driver HTTP.
- **Consequência:** suporte a transações (necessário para operações em lote como “comprado → despensa”).

## D-007 — Imagens dos pratos: fotografia com direção de arte única

- **Contexto:** a especificação pedia “fotos próprias ou ilustrações próprias”. O visual do app é cartoon.
- **Decisão:** **fotografia de comida** (apetite vende) com direção de arte única para todos os pratos, emoldurada
  pelos cards cartoon (contorno escuro + sombra sólida). Ilustração fica para mascote, ícones de ingredientes,
  estados vazios e técnicas.
- **Consequência:** as imagens podem ser geradas por ferramenta de imagem ou fotografadas, desde que sigam o mesmo
  guia (ângulo, luz, louça, fundo) e tenham licença clara de uso comercial. `image_alt` continua obrigatório.

## D-008 — Acervo inicial de 30 receitas

- **Contexto:** a especificação pedia 60 rascunhos para publicar 30.
- **Decisão:** começar pelas **30 receitas** da lista em `docs/CURADORIA.md`, já escolhidas para cobrir refeições,
  dietas e equipamentos. Rascunhos extras só depois de as 30 estarem testadas.
- **Consequência:** foco em qualidade; o gargalo do produto é conteúdo, não código.

## D-009 — Tema escuro sem script inline

- **Decisão:** o tema segue `prefers-color-scheme` por CSS; a escolha manual (claro/escuro) virá do perfil,
  aplicada no servidor como classe no `<html>`.
- **Consequência:** sem “flash” de tema e sem script inline extra na CSP.

## D-010 — Onboarding em 6 passos; despensa fica para a Fase 3

- **Contexto:** o prompt pede 7 passos, o último sendo a "despensa rápida", e ao mesmo tempo limita o onboarding a 6.
  A despensa depende do catálogo de ingredientes (Fase 2).
- **Decisão:** 6 passos (boas-vindas, nível, refeições, dieta e metas, alergias, equipamentos). Todos puláveis menos o
  primeiro. A despensa entra como convite na tela Hoje quando o catálogo existir.
- **Consequência:** menos atrito no primeiro acesso e nenhuma tela que dependa de dados que ainda não existem.

## D-011 — Alergias só existem com consentimento ativo

- **Decisão:** `user_health_restriction` referencia o `consent_record` que a autorizou. Desmarcar o consentimento,
  pular o passo ou revogar em Privacidade apaga a linha na mesma transação e marca `revoked_at`. O esquema Zod recusa
  alergias sem consentimento, então a regra vale também para chamadas diretas à Server Action.
- **Consequência:** o histórico de consentimentos fica auditável e o dado sensível não sobrevive à revogação.

## D-012 — Tema salvo no perfil, aplicado no cliente

- **Contexto:** D-009 previa a classe do tema no `<html>` vinda do servidor, mas ler o perfil no layout raiz tornaria
  todas as páginas dinâmicas e anularia o pré-render parcial.
- **Decisão:** sem escolha manual, o CSS segue o sistema. Com escolha, um componente pequeno dentro da área logada
  aplica a classe depois de carregar.
- **Consequência:** páginas públicas seguem estáticas; quem força um tema pode ver um piscar breve na primeira pintura.

## D-013 — Receitas do seed entram em revisão, nunca publicadas

- **Contexto:** a Fase 2 fica pronta com 10 receitas publicadas, mas a regra 8.2 exige teste humano antes de publicar,
  e quem escreveu os rascunhos não cozinhou.
- **Decisão:** o seed grava as receitas como `in_review`. Publicar é uma ação do admin, que exige o status `tested` e
  roda a checagem de conteúdo no servidor. Toda mudança de status vai para `audit_log`. Admins veem a página da receita
  em qualquer status, com uma faixa de pré-visualização; visitantes recebem 404.
- **Consequência:** a vitrine pública começa vazia (com estado vazio explicando o processo) até a primeira receita ser
  testada. O critério de pronto foi verificado na pré-visualização: as 10 receitas renderizam de 1 a 12 porções nos dois
  modos.

## D-014 — Nutrição aproximada até a conferência com a TACO/TBCA

- **Contexto:** a seção 9.2 pede TACO/TBCA, com verificação dos termos de uso antes de importar.
- **Decisão:** os valores por 100 g do seed são aproximados de tabelas públicas e gravados com `nutrition_source =
'manual'`. A tela sempre mostra “valores estimados” e conta ingredientes sem dado. Importar TACO/TBCA de verdade fica
  para depois que o responsável confirmar os termos de cada tabela.
- **Consequência:** números plausíveis para a vitrine, rotulados como estimativa, sem afirmar uma fonte que ainda não
  foi conferida.

## D-015 — Catálogo em cache por tag

- **Decisão:** lista e receita usam `"use cache"` com `cacheTag("recipes")` e `recipe:<slug>`. A ação de publicar
  chama `updateTag`, então a mudança aparece na hora. A lista chama `connection()` antes de ler, para o build (e o CI)
  não precisar de banco.
- **Consequência:** páginas de receita rápidas e baratas; a sessão é lida à parte (`io()` depois de `headers()`), fora
  do cache compartilhado.

## D-016 — Fase 3 em duas entregas

- **Decisão:** a parte 1 traz despensa, motor de faltas e trocas, sugestões do Hoje e “Decide pra mim”. A parte 2 traz
  swipe, favoritos, histórico, modo cozinha e PWA offline.
- **Consequência:** o núcleo do produto (decidir com o que há em casa) é validado antes das camadas em volta dele.

## D-017 — Trocas curadas: 48 pares, e sem troca quando não há uma segura

- **Contexto:** o prompt pede 120 substituições. As 10 receitas atuais usam uma fração dos ingredientes.
- **Decisão:** começar com 48 pares escritos à mão, com proporção, efeito no sabor e passo extra. Cada troca passa pelas
  alergias e pela dieta da pessoa; a que não serve aparece com o motivo, nunca como opção. Ingrediente essencial sem
  troca bloqueia a receita e leva para “Só com o que tenho”.
- **Consequência:** a lista cresce junto com o catálogo, sem pares que nenhuma receita usa.

## D-018 — Básicos da casa contam como “sempre tenho”

- **Decisão:** sal, óleo, água e afins valem como disponíveis até a pessoa desmarcar; só a exceção é gravada. Remarcar
  apaga a linha e volta ao padrão do catálogo.
- **Consequência:** a despensa já ajuda no primeiro acesso, sem preencher dezenas de itens.

## D-019 — Service worker escrito à mão, com cache só do que se cozinha

- **Contexto:** a receita e o modo cozinha precisam abrir sem internet. Bibliotecas de PWA guardam tudo por padrão, e as
  páginas logadas trazem despensa e trocas influenciadas por alergias.
- **Decisão:** `public/sw.js` guarda apenas `/receita/*`, `/cozinhar/*`, os arquivos do app e a tela “sem internet”.
  A rede vem sempre primeiro. O cache de páginas é apagado ao sair ou trocar de conta.
- **Consequência:** pouco código, fácil de auditar, e nenhum dado pessoal fica no aparelho depois do logout.

## D-020 — “Cozinhei” vai por rota comum e fila no aparelho

- **Decisão:** o registro usa `POST /api/cook`, não Server Action, porque a fila pode reenviar depois de um deploy e o
  endereço de uma action muda a cada versão. O id nasce no aparelho (reenviar não duplica) e o registro leva o dono, então
  a fila de uma pessoa não cai na conta de outra.
- **Consequência:** dá para terminar a receita sem sinal; o envio acontece na próxima vez que o app abrir com internet.

## D-021 — O que ficou de fora da Fase 3

- **Foto do prato no histórico:** precisa de armazenamento de arquivos; entra junto com o deploy.
- **Coleções de favoritos:** só fazem sentido com mais receitas publicadas. Por ora há uma lista única.
- **Baixa na despensa:** o app pergunta o que acabou, em vez de descontar gramas. A despensa guarda “tenho / não tenho”,
  e cobrar quantidades exatas da pessoa traria atrito sem ganho.
- **Experimentar sem conta:** a despensa local para visitantes (seção 7.5) vai para a Fase 4, com a lista de compras.

## D-022 — Sobra é um prato do plano ligado ao de origem

- **Decisão:** “Render o almoço seguinte” dobra as porções do prato e cria uma entrada ligada a ele. A sobra não entra na
  lista de compras (já está nas porções extras), não pode cair antes do prato que a rendeu e sai junto com ele.
- **Consequência:** a conta de compras fica certa sem regra especial na tela.

## D-023 — “Montar semana” só preenche o que está vazio

- **Decisão:** o montador usa a mesma pontuação do Hoje, com descontos por repetição e bônus por reaproveitar
  ingrediente fresco. Nunca mexe no que a pessoa já escolheu nem em dias passados.
- **Consequência:** dá para fixar dois ou três pratos e deixar o resto por conta do app.

## D-024 — Lista de compras: soma em gramas, mostra na unidade de compra e respeita alergias

- **Decisão:** cada item guarda de onde veio (receita, semana ou à mão). Gerar de novo refaz só o que veio dali e ainda não
  foi comprado. Ingrediente que conflita com alergia ou dieta nunca vai para a lista: entra a troca segura, se existir.
- **Offline:** `/compras` também é guardada pelo service worker (amplia a D-019), porque no mercado o sinal some. As
  marcações vão para uma fila no aparelho que guarda só o último estado de cada item, com o dono junto. O cache continua
  sendo apagado ao sair.

## D-025 — Diário de metas é opcional e copia os números

- **Decisão:** sem meta no perfil, o diário não aparece. Nome e macros são gravados no momento, para o passado não mudar
  quando a receita mudar. Passar da meta não gera alerta: é registro, não cobrança.

## D-026 — O que fica para a parte 2 da Fase 4

- **Experimentar sem conta** (despensa local do visitante) e **avisos por push** (validade e refeição planejada). O push
  precisa de um agendador, então depende do deploy.

## D-027 — Publicar antes de testar, com selo visível

- **Contexto:** a regra anterior escondia toda receita que ninguém cozinhou. Com o acervo pronto, o app ficava vazio.
- **Decisão:** a checagem de conteúdo continua obrigatória; o teste na cozinha deixa de bloquear e vira informação.
  Sem `tested_at`, o cartão mostra “Ainda não testada” e a página explica como se guiar. “Cozinhei e revisei” tira o
  selo sem tirar a receita do ar.
- **Consequência:** muda a D-013 e a regra do acervo pequeno. Ninguém lê “testada” onde não houve teste.

## D-028 — Nutrição da TACO na segunda leva

- **Decisão:** 52 dos 75 ingredientes novos usam a TACO (4ª edição, NEPA/Unicamp), com o número do alimento guardado em
  `nutrition_ref_id`. Os outros seguem como `manual`, junto com a primeira leva (D-014).

## D-029 — Deploy sem chave de e-mail fecha o cadastro

- **Decisão:** na Vercel, sem `RESEND_API_KEY`, o site sobe com as receitas abertas e o cadastro por e-mail fechado, no
  servidor e na tela. Fora da Vercel, produção sem a chave continua sendo erro.
- **Consequência:** a vitrine não depende de domínio de e-mail, e ninguém cria conta que não consegue confirmar.

## D-030 — Sem chave de e-mail, a conta entra sem confirmar

- **Decisão:** substitui a D-029. Na Vercel, sem `RESEND_API_KEY`, o cadastro fica aberto e entra direto. A recuperação
  de senha fica fechada, com aviso no cadastro, e a exclusão de conta pede a senha (validada no servidor).
- **Risco aceito:** dá para usar um e-mail que não é seu e criar contas falsas. O limite de tentativas segue ativo, e uma
  conta sem e-mail confirmado não é vinculada sozinha ao login do Google.
- **Volta atrás:** com a chave configurada, confirmação e recuperação por e-mail voltam sem mudar código.

## D-031 — Um cabeçalho só para quem está na conta

- **Contexto:** Receitas é uma página pública. Quem vinha do app caía no menu de visitante e perdia o caminho de volta.
- **Decisão:** com cookie de sessão, as páginas públicas mostram o mesmo `AppHeader` do app, com a barra de abas no
  celular. A checagem é só do cookie; a autorização continua em cada página e ação.

## D-032 — Fotos em WebP no repositório, originais fora

- **Decisão:** `pnpm images:build` gera versões de cerca de 50 KB em `public/images/receitas/`. Os originais ficam só na
  máquina de quem edita. O seed aponta a imagem quando o arquivo existe; sem foto, o cartão mostra o Dedê.

## D-033 — Estampa como máscara de CSS

- **Contexto:** a estampa era um SVG repetido em cada cartão, e a lista de receitas passava de 8 mil elementos.
- **Decisão:** um arquivo (`public/brand/pattern.svg`) aplicado como máscara, e a lista mostra 24 receitas por vez. A
  página caiu para cerca de 800 elementos.

## D-034 — Ingrediente que a pessoa não pode comer conta como falta

- **Contexto:** com alergia a leite e leite na despensa, a receita dizia “Você tem tudo”.
- **Decisão:** o que bate com alergia ou dieta nunca conta como disponível (`lib/engine/faltas.ts`). A receita e o modo
  cozinha avisam no topo e na linha do ingrediente, com o motivo e a troca, quando existe.
- **Consequência:** a receita pode aparecer com mais faltas do que antes. É o número certo para quem tem a restrição.

## D-035 — Validade no dia do Brasil, vencido separado de “use logo”

- **Decisão:** a conta usa a data de Brasília, não UTC. O que passou da validade sai de “Use logo” e ganha aviso próprio.
  O app não apaga nada da despensa: só avisa.

## D-036 — Apagar pede um segundo toque no próprio botão

- **Decisão:** `ConfirmButton` troca o rótulo por “Apagar?” e só age no segundo toque. Sem janela por cima da tela. Excluir
  a conta continua com a confirmação forte (senha ou e-mail).

## D-037 — Sobra acompanha o prato que a rendeu

- **Decisão:** marcar “Não vou fazer” pula também as sobras do prato, e voltar atrás as traz de volta. Sobra já comida não
  muda.

## D-038 — Senha e acesso no perfil

- **Decisão:** `/perfil/seguranca` troca a senha (pedindo a atual) e encerra a conta nos outros aparelhos. A lista mostra
  navegador e sistema, nunca IP.
- **Consequência:** outro aparelho pode levar até 5 minutos para sair, o tempo do cache de sessão em cookie.

## D-039 — Sem internet, toda ação termina em mensagem

- **Decisão:** chamadas ao servidor passam por `attempt` (`lib/attempt.ts`) ou `authCall` (`lib/auth/client.ts`). Sem sinal,
  a tela diz o que houve e mantém o que foi digitado.

## D-040 — Modo visitante é uma conta temporária de verdade

- **Contexto:** para ver o app por dentro era preciso criar conta. Quem só quer conhecer desistia na porta.
- **Decisão:** “Experimentar sem conta” cria um usuário com e-mail reservado (`@visitante.invalid`), despensa e
  preferências de exemplo. As telas e regras são as mesmas, sem um segundo caminho no código e sem mudar o banco.
- **Limites:** 5 entradas por minuto por IP. Cada entrada nova apaga as contas de visitante com mais de 7 dias.
- **Consequência:** criar conta a partir da visita começa do zero; a despensa de exemplo não vai junto.

## D-041 — Acompanhamento não é sugerido como refeição

- **Contexto:** arroz branco aparecia como sugestão de almoço, sozinho. O mesmo valia para o feijão e a batata-doce.
- **Decisão:** as receitas em `SIDE_DISH_SLUGS` ficam fora das sugestões, do “Decide pra mim” e da semana
  automática. Continuam em Receitas e como combinação de outros pratos. Sem mudar o banco.
- **Consequência:** um acompanhamento novo precisa entrar nessa lista.

## D-042 — Cada modo de leitura tem a própria lista de passos

- **Contexto:** o passo guardava dois textos, um por modo. O Iniciante só reescrevia os passos do Já cozinho, então o que
  o texto curto pulava (picar, separar gemas, preaquecer, ferver a água) também faltava para quem nunca cozinhou.
- **Decisão:** `recipe_step` ganhou `mode`, e cada receita tem duas listas independentes. O Iniciante começa separando
  utensílios e ingredientes e traz um passo por ação: 841 passos no total, contra 380 do Já cozinho.
- **Garantia:** o seed não carrega se o Iniciante tiver menos de 6 passos, não for mais longo que o outro modo ou
  esquecer um ingrediente (`validateSeed`).
- **Consequência:** ao trocar de modo no meio do preparo, a pessoa volta ao ponto equivalente, nunca adiante dele.

## D-043 — Funções ao lado do banco

- **Contexto:** as funções rodavam na Virgínia (`iad1`) e o banco fica em São Paulo. Cada consulta cruzava o continente.
- **Decisão:** `vercel.json` fixa a região `gru1`. Se o banco mudar de região, este arquivo muda junto.
- **Junto:** o catálogo usa `"use cache: remote"`, dividido entre as instâncias; sessão e preferências são lidas uma vez
  por página; a página da receita não carrega mais histórico e diário só para calcular trocas.

## D-044 — Uma marca por tela

- **Decisão:** o cabeçalho já mostra o Dedê. Ele não se repete na saudação do Hoje nem na foto da página inicial; fica
  para telas sem cabeçalho e para momentos próprios (prato pronto, boas-vindas, avisos).

## D-045 — Quantidades dentro dos passos acompanham as porções

- **Contexto:** ao mudar as porções, a lista de ingredientes mudava, mas o texto do passo seguia dizendo "2 litros".
- **Decisão:** no seed, toda quantidade que depende das porções fica entre chaves: `{2 litros}`, `{0,5 xícara}`.
  `scaleText` recalcula na tela. Tempo, temperatura e tamanho de corte ficam sem chaves, porque não mudam.
- **Ordem de publicação:** primeiro o código, depois o seed. Código antigo mostraria as chaves.

## D-046 — Medida de casa ao lado do peso

- **Contexto:** "400 g de espaguete" não ajuda quem não tem balança.
- **Decisão:** `lib/kitchen/medidas.ts` traduz o peso para algo visível (punhados, xícaras, fatias), sempre com "mais ou
  menos". `lib/kitchen/glossario.ts` explica os termos de cozinha que aparecem na receita.

## D-047 — Convite para instalar e compartilhar

- **Decisão:** no celular, o convite para instalar aparece uma vez e some por 14 dias depois do "Agora não". No iPhone,
  que não permite instalar por botão, ele mostra o caminho. O compartilhar abre o menu do aparelho no celular e, no PC,
  uma janela com WhatsApp, Telegram e copiar link.

## D-048 — A tela que a pessoa abriu vem primeiro

- **Contexto:** toda página pública já baixava o código do login, por causa dos botões do cabeçalho. E o modo de preparo
  só mostrava o primeiro passo depois de carregar todo o JavaScript.
- **Decisão:** links para entrar, cadastrar, termos e privacidade usam `prefetch={false}`. O primeiro passo vem pronto do
  servidor; quem está retomando outro ponto não vê essa prévia (ver D-051), para não ler o passo errado.

## D-049 — Telas guardadas voltam limpas

- **Contexto:** o Next mantém as últimas telas vivas em segundo plano. Quem voltava ao Hoje depois do "Decide pra mim"
  encontrava o botão preso em "Decidindo…".
- **Decisão:** todo estado passageiro que termina em troca de tela usa `useResetOnHide`. Sair no meio do sorteio cancela
  a ida para a receita.
- **Junto:** o botão de voltar da receita leva à última lista visitada na aba (Hoje, Receitas, Favoritos ou Plano), com os
  filtros. Sem lista anterior, leva a Receitas.

## D-050 — App instalado se atualiza sozinho

- **Contexto:** o app instalado fica dias aberto em segundo plano, com o código antigo.
- **Decisão:** ao voltar para o app, `UpdateCheck` compara a versão do build com `/api/versao`. Se mudou, recarrega na hora;
  se a pessoa está cozinhando ou já digitou algo, só mostra o botão "Atualizar". Recarrega sozinho no máximo uma vez por
  versão, para não entrar em ciclo.

## D-051 — Botões do preparo funcionam antes do app carregar

- **Decisão:** o servidor manda todos os passos e um script pequeno (`previewScript`) troca de passo e guarda a posição.
  Quando o React assume, continua do mesmo ponto. O aviso de alergia também vem pronto.
- **Limite:** com outra porção ou outro modo guardado, a prévia fica escondida até o app carregar, para não mostrar
  quantidade errada.

## D-052 — Cópia na tela acompanha o servidor

- **Contexto:** despensa, favorito, perfil e "o que falta" guardavam uma cópia dos dados ao abrir. Como o Next mantém as
  telas vivas (ver D-049), quem voltava via a cópia antiga. No perfil era grave: salvar depois de revogar o consentimento
  gravava as alergias de novo.
- **Decisão:** toda cópia editável usa `useServerUpdate`. No perfil só entram os campos que mudaram no servidor; o que a
  pessoa editou e não salvou fica. O baralho só troca de cartas quando a pessoa sai e volta.
- **Junto:** app reaberto depois de 10 minutos busca os dados de novo (`RefreshOnReturn`), para não mostrar a sugestão de
  ontem.

## D-053 — Modo de leitura só muda junto com o nível

- **Contexto:** qualquer alteração no perfil, até o nome, trocava o modo Iniciante/Já cozinho escolhido na receita.
- **Decisão:** salvar o perfil só redefine o modo de leitura quando o nível na cozinha muda.

## D-054 — Receitas em cache por 30 dias

- **Contexto:** com o site parado há 20 minutos, a primeira abertura levou 2,8 s; as seguintes, 0,15 s. Quase tudo é o
  servidor ligando. Depois de um dia sem visitas, somava-se a espera do banco, porque a cópia das receitas vencia em 24 h.
- **Decisão:** o catálogo usa o perfil `catalogo`: confere o banco a cada hora e guarda por 30 dias.
- **Testado e descartado:** aproveitar a cópia entre publicações (o driver do Neon impede o Next de reconhecer que o código
  não mudou) e carregar o login só para quem entrou (ganho de cerca de 0,1 s, dentro da variação da medida).
- **Limite:** o servidor ligando continua lá. Para sumir, o conteúdo da receita teria de sair pronto da CDN, separado do que
  é de cada pessoa.

## D-055 — Receita e preparo saem prontos da CDN

- **Contexto:** com o servidor desligado por falta de visitas, a primeira pessoa esperava de 2 a 3 s para ler a receita,
  porque a página lia a sessão antes de mostrar qualquer coisa.
- **Decisão:** `/receita/[slug]` e `/cozinhar/[slug]` são iguais para todos e saem prontas do build. Alergias, despensa,
  favorito, modo de leitura e diário vêm depois, pelo `PersonalLoader`, e entram na tela sem remontá-la.
- **Segurança:** em aparelho com conta aparece "Conferindo suas alergias e sua despensa…" até a resposta chegar. Se ela
  falhar, um aviso pede atenção aos ingredientes. No preparo, o aviso de alergia aparece no passo em que a pessoa está.
- **Build:** muda a regra anterior: agora o build lê as receitas do banco, só leitura. Sem banco (CI) ou se a leitura da
  lista falhar, ele segue, e cada receita fica pronta na primeira visita.
- **Porções no link:** `?porcoes=` é lido no navegador, porque a página pronta é a mesma para qualquer link.
- **Proxy:** só passa pela área logada e pelas telas de entrada. Página nova que exija conta entra no `matcher`.

## D-056 — Lista de receitas filtra no navegador e Hoje abre com a moldura pronta

- **Receitas:** a página sai pronta do build com todas as receitas. Busca e filtros rodam no navegador e só trocam o
  endereço, então respondem na hora e continuam funcionando com link compartilhado e botão de voltar.
- **Hoje:** o conteúdo é todo da pessoa e não pode sair pronto. A moldura (saudação, refeições, espaço dos cartões) sai da
  CDN e aparece na hora. A página saiu do proxy, que atrasava até a moldura, e confere a sessão ela mesma.
- **Build:** com banco configurado, a lista faz parte do build. Se o banco falhar nessa hora, a publicação falha e o site
  anterior continua no ar. Sem banco configurado (CI), a lista é lida quando alguém abre a página.

## D-057 — Logo sem contornos e textos que não mexem na tela

- **Logo:** o contorno grosso e o “check” solto viravam borrão no cabeçalho. O Dedê passou a formas chapadas, com o “check”
  no lugar do puxador da tampa.
- **Nomes de arquivo:** o app instalado guarda `/brand/` pelo nome. Ícone novo com nome antigo não chegaria a quem já tem
  o app, então os arquivos mudaram de nome.
- **Sorteio e cartas:** o nome sorteado passa por cima dos botões, no mesmo espaço, com até duas linhas. Nas cartas, título
  e descrição têm duas linhas reservadas. Nome comprido não empurra mais o resto da tela.
