# Calcita Studio — duas reconstruções

Reconstrução do site [`calcitastudio.com.br`](https://calcitastudio.com.br) em Next.js 16,
com dois builds independentes no mesmo repositório:

- **v1 — fiel.** Mesma estrutura, mesma ordem de seções, mesma paleta, tipografia e
  texturas do site atual. O que muda é o que estava quebrado: peso, cache, SEO,
  acessibilidade, contraste, erros de digitação e navegação por teclado.
- **v2 — editorial.** Uma releitura assumida do estúdio: mesma marca e mesmo conteúdo,
  mas com sistema tipográfico próprio, páginas de case, portfólio filtrável, lightbox e
  um briefing que monta a mensagem de WhatsApp.

## No ar

- v1: https://calcita-v1-404714657867.southamerica-east1.run.app
- v2: https://calcita-v2-404714657867.southamerica-east1.run.app

Rodando em Cloud Run (`southamerica-east1`, São Paulo), imagens no Artifact Registry do
projeto `carmatch-499019`. Para mover para outro projeto, use
`PROJECT=outro-projeto ./scripts/deploy.sh v1`.

## Rodando

```bash
npm install
npm run images      # gera as derivadas AVIF/WebP nos dois apps (uma vez)
npm run dev:v1      # http://localhost:3001
npm run dev:v2      # http://localhost:3002
```

Build de produção:

```bash
npm run build:v1 && npm run start:v1
npm run build:v2 && npm run start:v2
```

## Resultado medido

Peso na rede com compressão, carregando a página inteira (imagens já roladas), medido com
o mesmo script nos dois lados:

- Home — 7.886 KB → **1.067 KB** (−86%), FCP 1,76 s → **0,25 s**
- Serviços — 23.621 KB → **2.696 KB** (−89%)
- Sobre nós — 4.784 KB → **757 KB** (−84%)
- Processo criativo — 769 KB → **473 KB** (−38%)

A página de serviços continua sendo a mais pesada porque mostra 46 peças de portfólio;
cada carrossel carrega só o que está à vista (`loading="lazy"` + `sizes`).

Depois do ajuste de arraste (os carrosséis aquecem a linha inteira quando se
aproximam da viewport, para que um arraste longo nunca revele um slide que ainda
não foi baixado), a mesma medição dá **Home 1.222 KB, Serviços 2.974 KB, Sobre nós
733 KB e Processo criativo 506 KB**. A diferença de ~250 KB em Serviços são os
slides do fim de cada linha, que antes só apareciam depois de um arraste — e
apareciam vazios.

## Fidelidade da v1

Medido na página ao vivo em 390, 768, 1024, 1100, 1440 e 1920 px e reproduzido.
O tema original trabalha com três faixas — mobile (<768), tablet (768–1024) e
desktop (≥1025) — e troca tamanhos de tipo entre elas em vez de escalar de forma
fluida; a v1 faz o mesmo através de custom properties.

- **Textura de página**: papel, areia, nuvens e céu vêm do próprio site e ficam
  numa camada fixa atrás de todo o conteúdo, como o `background-attachment:
  fixed` do original. Duas decisões evitam o "fundo branco": a camada fica em
  `z-index: 0` com as seções da página elevadas acima dela (nada de z-index
  negativo, que alguns motores descartam atrás do fundo do body), e as texturas
  são **WebP**, não AVIF — um `background-image` em CSS não tem `<picture>` nem
  fallback, então um AVIF-only some silenciosamente em navegador sem suporte e
  deixa a página num creme quase branco. Cada textura também tem como
  `background-color` a sua própria cor média, para que uma textura lenta nunca
  apareça como faixa clara.
- **Sem faixa branca no rodapé em mobile (Android)**: três mecanismos. A camada
  usa `100lvh` (altura máxima da viewport), então continua cobrindo a tela
  quando a barra de URL do Chrome recolhe no meio da rolagem — era aí que
  aparecia a faixa. O `body` trocou `overflow-x: hidden` por `clip`: `hidden`
  transforma o body em contêiner de rolagem (`overflow-y` vira `auto`), e é
  contra esse contêiner que alguns motores medem a camada `fixed`. E o
  `background-color` do `body`/`html` passou a ser a cor média da textura da
  página, via `:has()`, para que qualquer pixel descoberto (rolagem elástica,
  atraso de pintura) tenha o tom da textura em vez de creme.
- **Carrosséis**: trilho em transform com clones para loop contínuo (o último
  passo anima sobre o clone antes de voltar ao início), um slide por
  passo, autoplay de 3000 ms (vitrine e cases) e 1500 ms (tira de miniaturas),
  setas, bolinhas nos cases, arraste e setas do teclado. No mobile **os três
  carrosséis usam 10 px entre slides** — a vitrine, a tira de miniaturas e os
  casos. O site original usa 0 na vitrine (as imagens se encostam) e 40 px na
  tira de miniaturas, onde o vão entre uma foto de 83 px e a próxima parecia
  um buraco; 10 px separa sem virar espaço vazio. A tira recalcula a base do
  slide (`(100% - 20px) / 3`) para três miniaturas e dois vãos continuarem
  preenchendo a linha exata. Nas telas maiores valem os valores de sempre: 40 px
  na vitrine e na tira, 25 px nos casos. O recuo de 10 px da vitrine passou do
  `padding` do viewport para `margin` na galeria — padding fica dentro do
  recorte, então o primeiro pixel do slide seguinte vazava por ele e virava uma
  emenda na borda.
  Pausam fora da tela, com
  a aba oculta e sob `prefers-reduced-motion`; qualquer interação para o autoplay,
  como no Swiper original. O arraste pode começar em cima de uma foto: o drag
  nativo da imagem é desligado (`draggable="false"` + `dragstart` cancelado) e o
  ponteiro só é capturado depois que o gesto vira arraste, então um clique
  continua abrindo o lightbox. Quando o carrossel se aproxima da viewport, a
  linha inteira passa a `loading="eager"` (prioridade `auto`, atrás das imagens
  de LCP): um arraste revela três ou quatro slides de uma vez, mais do que o lazy
  loading prevê, e sem isso o fim da linha aparecia vazio. O deslocamento do
  arraste também é limitado ao trilho real — o loop tem clones depois do último
  slide, mas nenhum antes do primeiro.
- **Lightbox**: clicar numa imagem dos carrosséis de case abre a foto em tela
  cheia: fundo preto a 80%, setas laterais e fechamento por botão, clique fora ou
  `Esc`. A foto aparece sozinha — sem legenda e sem contador, ao contrário do
  Elementor do site; só ficam os controles (✕, ‹, ›). A posição continua sendo
  anunciada em `aria-live` para leitores de tela. A navegação fica dentro do
  carrossel clicado. Na página Sobre nós, **todas as seis fotos** abrem: a foto
  larga de abertura (sozinha, no visualizador) e depois as três da fileira de
  retratos e o par de editoriais. O site original deixava a foto de abertura de
  fora; aqui ela entra porque o pedido era que toda foto amplie. Os carrosséis da
  home não abrem lightbox.
- **Home**: hero 810/972 px sangrando a viewport, frase do manifesto em y=1026,
  botão em 1306, carrossel em 1458, tira de projetos em 2804, CTA em 3196.
  Os quatro cards de disciplina são links para `/servicos#slug`.
- **Serviços**: blocos de case com uma bolinha por imagem, legendas em 19 px,
  fileiras de disciplina com imagem 441×294 e o CTA que leva a
  `/processo-criativo`.
- **Sobre nós**: seis fotos na ordem do site, cantos de 30 px, bios em 24 px
  justificadas, CTA final menor.
- **Processo criativo**: um único fundo de céu do começo ao fim, cards 365 px com
  lateral de 50 px e cópia em League Spartan.
- **Favicon**: o mesmo do site original — o recorte quadrado central do logotipo
  horizontal, que é o que o WordPress gera como ícone de aba. O arquivo é
  gerado a partir do próprio asset do repositório
  (`apps/v1/public/media/logo-horizontal/logo-horizontal-2065.webp`) e servido
  em 512 px como PNG paleta (13 KB). O `apple-icon` leva o mesmo recorte sobre o
  creme da marca, porque o iOS ignora transparência e a renderiza preta.

Diferenças deliberadas, todas correções e não redesenho: o texto das disciplinas é
legível (no site atual ele sai creme sobre creme), o botão do cabeçalho está em
terracota, as fotos nunca mostram alt antes de carregar, e o que dá para medir
passa em AA:

- **Contraste em superfícies sólidas** (medido com o Lighthouse): cabeçalho,
  rodapé, menu mobile, botões, títulos de case e cards do processo criativo.
  Para isso a paleta ganhou dois tons — `--terra-fill` (#cf432c), porque branco
  sobre o terracota da marca dá 4.24:1, e `--terra-on-pink` (#94301b), porque o
  terracota sobre o rosa do cabeçalho dá 2.62:1. O terracota da marca continua
  igual em bordas, estrelas e títulos grandes. Nenhum matiz novo foi inventado.
- **Alvos de toque**: as bolinhas dos carrosséis desenham 7 px, mas a área
  clicável é 24×24 px (WCAG 2.5.8). As margens negativas mantêm a linha com a
  mesma altura e o mesmo alinhamento óptico das bolinhas do site atual.
- **Nome acessível**: os cards de disciplina perderam o `aria-label`, que
  substituía o título e o texto visíveis (WCAG 2.5.3); o link passa a ser nomeado
  pelo próprio conteúdo. As bolinhas viraram botões com `aria-current`, não
  `role="tab"` sem tabpanel.
- **Skip link**: `<main>` tem `tabindex="-1"` e recebe o foco ao acionar “Pular
  para o conteúdo”.

**O que continua fora do AA, de propósito**: o texto sobre as texturas pintadas
(papel, areia, nuvens, céu). Medindo os pixels reais: o manifesto da home fica em
**2,4:1** (terracota-escuro sobre nuvens; era 1,5:1 com o terracota original), o
título de Serviços em **2,7:1** (sobre areia), o de Sobre nós em **2,1:1** (sobre
papel) e a cópia do Processo criativo entre **1,3:1 e 4:1** conforme a nuvem
trás. Escurecer a tipografia ajuda (terracota-escuro chega a 4,3:1 na areia) mas
não fecha a conta em nenhuma das texturas; chegar a AA ali exige um véu atrás do
texto ou abandonar a textura — decisão de direção de arte, não de código. Está
como no site atual.

O Lighthouse agora reporta isso: desde que o `body` passou a ter a **cor média da
textura** (e não creme) como fundo de segurança, a auditoria de contraste mede o
tom real por trás do texto. Por isso a nota de acessibilidade é **96**, não 100,
nas páginas com texto sobre textura. O 100 anterior era um artefato de medição —
a auditoria comparava com o creme do `body` enquanto a tela mostrava areia. Com
um véu atrás do texto, ou tipografia escura nas páginas de areia e papel (que
chegam a 7,3:1 e 5,6:1), a nota volta a 100 com números honestos.

## URLs e migração

A v1 usa **exatamente a mesma forma de URL do site atual**, para que trocar o
domínio não reescreva nenhum endereço já indexado:

- `trailingSlash: true` no `next.config.ts`. As páginas canônicas são as mesmas
do WordPress: `/`, `/servicos/`, `/sobre-nos/`, `/processo-criativo/`.
- O caminho sem barra responde **308 permanente** para a versão com barra — é o
  que o Next emite para essa normalização e o Google trata igual a um 301.
  Só 301 explícito no `redirects()` não funciona aqui: o Next normaliza a barra
  antes, e o redirect acabaria apontando para si mesmo.
- Canonical, `og:url`, sitemap e todos os links internos já saem com a barra
  final, então não há salto de redirect para quem é rastreado.
- Âncoras seguem o formato do original: `/servicos/#direcao-de-arte`.
- Sobras do WordPress que o sitemap antigo anunciava recebem **301** em vez de
  404: `/hello-world/` → `/`, `/category/*` → `/`, `/author/*` →
  `/sobre-nos/`, `/feed/` → `/`, e `/wp-sitemap*.xml` → `/sitemap.xml`
  (o Search Console pode ter o sitemap antigo cadastrado).

Ao apontar o domínio para a v1, o redirect 308→301 idêntico ao antigo pode ser
forçado no balanceador (regra de rewrite) se você quiser o código exato que o
WordPress devolvia; na aplicação ele é 308, que preserva o rank do mesmo jeito.

## O que mudou na v2

- Portfólio filtrável por disciplina e formato, com página própria por case.
- Hero editorial, tipografia Vidaloka/Poppins/Caprasimo, grid assimétrico.
- Lightbox com teclado, zoom e navegação.
- Página de contato com briefing que monta a mensagem de WhatsApp (sem backend).
- Movimento com `prefers-reduced-motion` respeitado em ambos.

## Deploy

```bash
PROJECT=${PROJECT:-carmatch-499019}
REGION=southamerica-east1
REPO=$REGION-docker.pkg.dev/$PROJECT/calcita

gcloud builds submit --project $PROJECT --region $REGION --config cloudbuild.yaml \
  --substitutions=_APP=v1,_IMAGE=$REPO/v1:latest .

gcloud run deploy calcita-v1 --project $PROJECT --region $REGION \
  --image $REPO/v1:latest --port 8080 --allow-unauthenticated \
  --memory 512Mi --cpu 1 --max-instances 4
```

Troque `_APP`/`v1` por `v2` para o segundo serviço. O build é multi-stage: `npm ci`,
`next build` com `output: "standalone"`, e a imagem final roda só o servidor Node.

O projeto precisa de billing ativo e das APIs `run`, `cloudbuild` e `artifactregistry`
habilitadas antes do primeiro deploy.

## Verificação

```bash
node scripts/audit.mjs <url> / /servicos /sobre-nos /processo-criativo   # falha com exit 1
node scripts/measure.mjs <url> "rótulo"                                  # peso por página
node scripts/shoot.mjs <url>                                             # screenshots desktop/mobile
```

`audit.mjs` checa h1 único, `alt`, nomes de link, idioma, tamanho de title/description,
canonical, OG, JSON-LD, ordem de headings, overflow horizontal em 1440 e 390 px, e erros
de console.

## Limites conhecidos

- `min-instances=0`: a primeira visita depois de um período ocioso paga cold start
  (~1,5–2 s). Para produção contínua, subir para `--min-instances 1`.
- O domínio `calcitastudio.com.br` continua apontando para o WordPress; os links canônicos
  já apontam para ele, então a troca de DNS é o último passo.
- O briefing da v2 monta a mensagem no navegador e abre o WhatsApp — não há envio por
  e-mail nem persistência.
