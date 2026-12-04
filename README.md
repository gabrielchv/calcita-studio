# Calcita Studio — site reconstruído

Reconstrução do site da Calcita Studio (`calcitastudio.com.br`) em Next.js 16, mantendo a
identidade visual e a estrutura de conteúdo do original, com performance, acessibilidade e
experiência refeitas do zero.

O diagnóstico completo do site anterior está em [`.research/AUDIT.md`](.research/AUDIT.md).

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Scripts

- `npm run images` — regera todas as derivadas de imagem em `public/media/` e o manifesto
  `content/media.json`. Aceita filtro por camada: `npm run images -- art logo`.
- `node scripts/generate-brand.mjs` — regera `app/icon.png`, `app/apple-icon.png` e `public/og.jpg`.
- `node scripts/shoot.mjs [url]` — screenshots de todas as rotas em desktop e mobile (`.research/shots/`).
- `node scripts/measure.mjs [url] "rótulo"` — relatório de peso por página (HTML/CSS/JS/imagem/fonte,
  bytes na rede com compressão) em duas viewports.
- `node scripts/verify-ui.mjs [url]` — checagens de interação e acessibilidade
  (h1 único, alt em todas as imagens, formatos modernos, skip link, reveal, header, filtros,
  lightbox com teclado, menu mobile com foco e scroll lock, overflow horizontal). Sai com código
  diferente de zero em falha.

## Estrutura

```
app/                 rotas (App Router), todas estáticas
  page.tsx           home
  servicos/          índice com filtro + [slug] para cada case
  sobre-nos/         sócias e mosaico do estúdio
  processo-criativo/ imersão, criação, refinamento
  contato/           WhatsApp direto + briefing que monta a mensagem
content/             conteúdo tipado (cases, disciplinas, textos, manifesto de mídia)
components/          UI; só 4 componentes são client
lib/media.ts         leitura do manifesto de imagem + helper de <picture>
scripts/             pipeline de imagem, screenshots, medições e verificação
public/media/        derivadas AVIF/WebP por largura
```

## Imagens

Cada original é exportado em AVIF e WebP em até 5 larguras, com qualidade por camada:

- `art` (pôsteres, ilustração, tipografia) — AVIF q55 com croma 4:4:4 para não borrar borda de letra.
- `photo` — AVIF q56, croma 4:2:0.
- `texture` — AVIF q45 (fundos sempre muito recortados).
- `logo` — AVIF q70 com alfa.

Nada é ampliado: a maior largura é sempre menor ou igual ao original. O manifesto guarda
dimensões, larguras disponíveis e um placeholder blur de 20 px usado só em imagens que
preenchem o quadro (nunca em artes com `contain`, onde o blur apareceria como faixa).

Resultado medido: 32,3 MB de originais → 12,2 MB na maior variante AVIF (−62%), e a home
carrega 784 KB no total em desktop com todas as imagens já roladas.

## Conteúdo

Todo o texto vive em `content/`. Trocar um projeto, um alt ou uma disciplina não exige tocar
em JSX. O manifesto de mídia é gerado, então um asset novo entra em `scripts/assets.mjs`,
roda-se `npm run images` e o id fica disponível com tipagem.

## Deploy

Build 100% estático (`next build` gera HTML por rota; `generateStaticParams` cobre os cases).
Serve em qualquer host Node ou exportado para CDN. `next.config.ts` já define
`Cache-Control: immutable` para `/media/*`.

Ao publicar no domínio real, ajustar `site.url` em `content/site.ts` caso o domínio mude —
ele alimenta canonical, OG, sitemap e JSON-LD.
