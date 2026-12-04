# Calcita Studio — auditoria do site atual

Levantado em 2026-12-03 a partir de `https://calcitastudio.com.br/` (WordPress 7.0.9 + Elementor 4.4.1 + Hello Biz/Hello Plus, hospedado na Hostinger/LiteSpeed).

## O que existe hoje

4 páginas públicas, todas estáticas em Elementor:

- `/` — hero com logo, citação, carrossel de 8 fotos, 4 disciplinas, carrossel de 10 cases, CTA
- `/sobre-nos` — galeria de 7 fotos + texto das duas fundadoras
- `/servicos` — 7 cases em blocos de 5–9 imagens + 4 disciplinas
- `/processo-criativo` — 3 etapas (Imersão, Criação, Refinamento)

Idioma `pt-BR`. Contato só por WhatsApp (`wa.me/5513978044684`) e Instagram. Endereço: Santos, SP.

## Problemas encontrados

### Peso e imagens

- **128 URLs de imagem** para 73 imagens reais, todas JPEG. Nenhum WebP ou AVIF.
- A home serve **JPEGs de 2048–2560 px** em carrosséis de 300–400 px de largura: `FOTO-02-1-1-2048x2033.jpg` = 1,0 MB num slide de ~300 px.
- A página de serviços chega a **628 KB de HTML** e carrega 1,3 MB (`Scan39814-scaled.jpg`), 1,2 MB (`Scan39826-scaled.jpg`), 829 KB (`Scan46583-scaled.jpg`), 818 KB (`Comunicacao-branding-scaled.jpg`).
- O hero usa `Logo-Principal-original-2048x936.png` (236 KB PNG) + `img17-scaled.jpg` (640 KB) como background fixo — `background-attachment: fixed` (caro no mobile, e o iOS ignora).
- `6.png` é um PNG de 5,2 MB.
- Não há `srcset` com AVIF/WebP, não há `sizes`, e o WordPress gera variantes duplicadas (`FOTO-04-1.jpg` = `FOTO-04-2.jpg`, 106 KB cada).
- Zero compressão real. O servidor responde com `cache-control: no-store, private` em HTML e até em imagens (404 de imagem devolve HTML com `no-store`), ou seja, **nada é cacheado**.

### Performance

- 29 `<script>` tags na home, incluindo jQuery + Elementor + Swiper + Hostinger Reach + Google Tag Manager.
- ~20 folhas de CSS separadas e bloqueantes (theme, header-footer, elementor, swiper, 4 widgets, 5 arquivos `post-*.css`, hello-plus…).
- 4 famílias do Google Fonts carregadas com **todos os pesos 100–900 e itálicos**: Vidaloka, Poppins, Caprasimo, League Spartan. Vidaloka e Caprasimo só têm 400, então 90% desses arquivos são requests que retornam o mesmo arquivo.
- TTFB ~450 ms; sem CDN, sem cache de página, sem compressão Brotli/gzip visível na resposta HTML.
- Sem `preconnect` para fonts (só dns-prefetch), sem `preload` de LCP.

### SEO

- **Nenhuma página tem `<h1>`.** Tudo é `<h2>`, inclusive o título da home.
- `<title>` da home é só "Calcita Studio"; `sobre-nos` tem "Sobre nos" sem acento no title.
- Sem `meta description`, sem Open Graph, sem Twitter Card.
- Sem dados estruturados (LocalBusiness/Organization/VisualArtist).
- `sitemap.xml` redireciona; o único sitemap é `wp-sitemap.xml` (562 B, sem prioridades nem lastmod úteis).
- Todos os `alt` vêm do nome do arquivo: `"FOTO 04"`, `"Cases site- final-37"`, `"Cases site- Tercer mundo mo-16"`. Vários `alt=""` em imagens de portfólio.
- Imagens de fundo carregadas via CSS (invisíveis para o Google Imagens).

### Acessibilidade

- **Contraste reprovado em quase toda a paleta**: terracota `#D94931` sobre creme `#FFF4E4` = 3,90:1 (mínimo 4,5); `#D94931` sobre rosa `#FFBAAF` = 2,62:1; marigold `#F2A633` sobre terracota = 2,08:1. Títulos grandes passam no limite de 3:1, texto pequeno não.
- Carrossel Swiper sem controle por teclado decente, botões `role="button" tabindex="0"` sem `aria-label`, `aria-live="off"`.
- Menu mobile sem trap de foco, sem `aria-expanded` no que abre.
- Nenhum link "pular para o conteúdo", nenhum `:focus-visible` customizado.
- Imagens de portfólio clicáveis com `tabindex="-1"` no `<a>` — links que não recebem foco.

### Conteúdo e experiência

- Página `/servicos` mistura **portfólio e serviços** na mesma rolagem: 40+ imagens sem agrupamento visual, sem filtro, sem página de case, sem legendas de cliente/ano/escopo.
- Nenhuma imagem ampliável: o trabalho é o produto e não dá para vê-lo em tamanho real.
- Textos institucionais longos em blocos com largura fixa (`elementor-widget__width-initial`) — no mobile o texto quebra em colunas de 2–3 palavras.
- Blocos com muito espaço vazio: a home tem ~2.000 px de rolagem em que só existe uma frase.
- `Sobre nós`: nome das artistas em **negrito verde sem link**, sem retrato individual, sem trajetória separada.
- Erros de digitação no conteúdo publicado: "eferências" (referências), "presença" escrito "resença", "ILUSTRAÇAO" sem til, "Sobre nos" sem acento.
- Zero caminho de conversão além de dois botões de WhatsApp. Sem formulário, sem e-mail, sem briefing.
- Não há 404 próprio (devolve a home com 404).
- `2026/02` e `2026/09` nos uploads indicam conteúdo enviado "no futuro" e sem política de nomes — impossível saber o que é o quê pelo arquivo.

## O que a reconstrução entrega

- Next.js 16 (App Router) + TypeScript, tudo pré-renderizado em HTML estático, ~zero JS por página.
- Pipeline de imagem próprio em `sharp`: AVIF q=70 para arte/ilustração e q=58 para foto, WebP de fallback, 4 larguras responsivas, placeholder blur inline, dimensões explícitas (CLS 0).
- Fontes self-hosted via `next/font` (subset latin), só os pesos usados.
- Paleta mantida, com variantes de contraste aprovadas para texto pequeno (`#A8351F`, `#465237`).
- `<h1>` por página, headings semânticos, `alt` descritivo escrito à mão para cada peça.
- Portfólio filtrável por disciplina, case study em rota própria (`/servicos/[slug]`), lightbox com teclado, zoom e navegação.
- Metadata completa, OG image, JSON-LD, sitemap e robots.
- Movimento com `prefers-reduced-motion` respeitado; nada de `background-attachment: fixed`.
- Conteúdo em camada tipada (`content/*.ts`) pronta para virar CMS depois.
