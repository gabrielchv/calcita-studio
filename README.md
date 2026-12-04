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

- v1: https://calcita-v1-404714657867.southamerica-east1.run.app (build anterior)
- v2: https://calcita-v2-404714657867.southamerica-east1.run.app

Deploy em Cloud Run (`southamerica-east1`, São Paulo). O destino pretendido é o projeto
`thais-calcita`; veja **Deploy** abaixo para o comando com `PROJECT=thais-calcita`.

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

Peso na rede com compressão, carregando a página inteira (imagens já roladas):

- Home — 7,9 MB → **933 KB** (−88%), FCP 2,1 s → **0,33 s**
- Serviços — 23,6 MB → **2,0 MB** (−91%)
- Sobre nós — 4,8 MB → **605 KB** (−87%)
- Processo criativo — 769 KB → **319 KB** (−59%)

A página de serviços continua sendo a mais pesada porque mostra 46 peças de portfólio;
cada carrossel carrega só o que está à vista (`loading="lazy"` + `sizes`).

## Estrutura

```
apps/
  v1/                 reconstrução fiel (4 rotas + 404)
    app/              App Router, tudo estático
    components/       header, footer, carrossel acessível, <picture>
    content/site.ts   conteúdo tipado (textos, cases, disciplinas)
    public/media/     derivadas AVIF/WebP (geradas)
  v2/                 releitura editorial (7 cases em rota própria + contato)
assets/originals/     76 originais usados pelo pipeline
scripts/              imagens, screenshots, medição, auditoria
Dockerfile            uma imagem, `--build-arg APP=v1|v2`
cloudbuild.yaml       build no Cloud Build
```

Os dois apps compartilham o manifesto de mídia (`content/media.json`) e o pipeline de
imagem. O conteúdo é duplicado de propósito: v1 reproduz as legendas e a ordem dos
carrosséis do site atual; v2 usa cases, filtros e textos próprios.

## Imagens

Cada original vira AVIF + WebP em até 5 larguras, com qualidade por camada:

- `art` — pôsteres, ilustração, tipografia: AVIF q55, croma 4:4:4.
- `photo` — AVIF q56, croma 4:2:0.
- `texture` — AVIF q45 (fundos sempre recortados).
- `logo` — AVIF q70 com alfa.

Nada é ampliado. O manifesto guarda dimensões, larguras e um blur de 20 px, usado só em
imagens que preenchem o quadro. As texturas de nuvem e papel são a mesma imagem do site
original, recomprimida — inclusive no lugar do SVG de 1,1 MB que a home carregava.

## O que mudou na v1

- **Peso**: AVIF/WebP responsivo no lugar de JPEG de 2048–2560 px em slides de 400 px.
- **Cache**: `Cache-Control: immutable` em `/media/*`; o original respondia `no-store`.
- **SEO**: `<h1>` por página (o original não tinha nenhum), `title` e `description`
  únicos, canonical, Open Graph, Twitter Card, JSON-LD `ProfessionalService`, sitemap e
  robots de verdade, `alt` descritivo escrito à mão.
- **Acessibilidade**: contraste corrigido nos textos pequenos (terracota `#A33620` no
  lugar de `#D94931` sobre creme/rosa), skip link, foco visível, carrossel com botões
  reais, `aria-live`, teclado e swipe nativo, menu mobile com trap de foco e scroll lock.
- **Conteúdo**: "resença" → presença, "eferências" → referências, "ILUSTRAÇAO" →
  ilustração, "Sobre nos" → Sobre nós; `muralismo,traz` corrigido.
- **Navegação**: cada case ganhou link direto para o WhatsApp, e a página de serviços
  mantém a ordem e as legendas do original.

## O que mudou na v2

- Portfólio filtrável por disciplina e formato, com página própria por case.
- Hero editorial, tipografia Vidaloka/Poppins/Caprasimo, grid assimétrico.
- Lightbox com teclado, zoom e navegação.
- Página de contato com briefing que monta a mensagem de WhatsApp (sem backend).
- Movimento com `prefers-reduced-motion` respeitado em ambos.

## Deploy

```bash
PROJECT=thais-calcita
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
