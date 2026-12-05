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
- **Carrosséis**: trilho em transform com clones para loop contínuo (o último
  passo anima sobre o clone antes de voltar ao início), um slide por
  passo, autoplay de 3000 ms (vitrine e cases) e 1500 ms (tira de miniaturas),
  setas, bolinhas nos cases, arraste e setas do teclado. Pausam fora da tela, com
  a aba oculta e sob `prefers-reduced-motion`; qualquer interação para o autoplay,
  como no Swiper original.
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

Diferenças deliberadas, todas correções e não redesenho: o texto das disciplinas é
legível (no site atual ele sai creme sobre creme), os textos pequenos passam em
AA, o botão do cabeçalho está em terracota e as fotos nunca mostram alt antes de
carregar.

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
