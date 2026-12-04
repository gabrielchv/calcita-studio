import type { MediaId } from "@/lib/media";
import type { DisciplineSlug } from "@/content/disciplines";

export type CaseFormat = "identidade" | "ilustracao" | "estampa" | "campanha";

export type CaseStudy = {
  slug: string;
  client: string;
  format: CaseFormat;
  formatLabel: string;
  discipline: DisciplineSlug;
  summary: string;
  cover: MediaId;
  coverAlt: string;
  coverFocus?: string;
  gallery: { id: MediaId; alt: string; wide?: boolean }[];
};

export const formats: { value: CaseFormat | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "identidade", label: "Identidade visual" },
  { value: "ilustracao", label: "Ilustração" },
  { value: "estampa", label: "Estamparia" },
  { value: "campanha", label: "Campanha" },
];

export const cases: CaseStudy[] = [
  {
    slug: "she-wolf",
    client: "She Wolf",
    format: "identidade",
    formatLabel: "Identidade visual",
    discipline: "branding",
    summary:
      "Identidade visual desenvolvida para traduzir força, feminilidade e presença através de uma linguagem estética contemporânea e sensível.",
    cover: "sw-26",
    coverAlt:
      "Cartaz lilás da She Wolf com a cabeça de Medusa ilustrada em linha e o nome da marca em tipografia serifada.",
    coverFocus: "50% 50%",
    gallery: [
      {
        id: "sw-26",
        alt: "Cartaz lilás com a ilustração da Medusa em linha branca e o nome She Wolf by Giulia em tipografia serifada.",
      },
      {
        id: "sw-22",
        alt: "Caixas e cartões da She Wolf fotografados sobre uma paisagem de campo com ciprestes ao fundo.",
      },
      {
        id: "sw-23",
        alt: "Três versões do logotipo She Wolf em verde escuro, lilás e creme, mostrando as variações de cor da marca.",
      },
      {
        id: "sw-24",
        alt: "Cartão creme com a marca She Wolf em relevo seco, sem tinta.",
      },
      {
        id: "sw-25",
        alt: "Sacola de algodão verde escuro com a ilustração da Medusa e o logotipo She Wolf impressos, segurada por uma mão.",
      },
      {
        id: "sw-27",
        alt: "Porta-copos circular de cerâmica com o monograma SW em relevo, apoiado em uma superfície de linho.",
      },
    ],
  },
  {
    slug: "cali-cultural",
    client: "Cali Cultural",
    format: "ilustracao",
    formatLabel: "Stickers",
    discipline: "design-grafico",
    summary:
      "Desenvolvimento de stickers autorais para fortalecer o universo visual e a experiência de marca da edição Cali Break 25.",
    cover: "cc-03",
    coverAlt:
      "Garrafa térmica coberta de stickers ilustrados da Cali Break, com palmeiras, ônibus e tipografia.",
    gallery: [
      {
        id: "cc-03",
        alt: "Garrafa térmica coberta de stickers ilustrados da Cali Break, com palmeiras, ônibus e tipografia.",
      },
      {
        id: "cc-01",
        alt: "Folha de stickers da Cali Cultural com sol, palmeiras, bebidas, ônibus e o logotipo CALI BREAK.",
      },
      {
        id: "cc-02",
        alt: "Composição de vários adesivos da Cali Break aplicados lado a lado sobre fundo claro.",
      },
    ],
  },
  {
    slug: "cali-break",
    client: "Cali Break",
    format: "campanha",
    formatLabel: "Identidade de campanha",
    discipline: "campanhas",
    summary:
      "Construção da identidade visual para Cali Break 26, conectando direção criativa, linguagem gráfica e experiência de marca.",
    cover: "cb-46",
    coverAlt:
      "Cartaz da Cali Break 26 com tipografia curveada, palmeiras, ônibus amarelo e o selo 10 anos.",
    gallery: [
      {
        id: "cb-46",
        alt: "Cartaz da Cali Break 26 com tipografia curveada, palmeiras, ônibus amarelo e o selo 10 anos.",
      },
      {
        id: "cb-36",
        alt: "Cartaz da Cali Break com o sol se pondo atrás de palmeiras, ônibus em linha e tipografia branca.",
      },
      {
        id: "cb-38",
        alt: "Ilustração em linha branca sobre fundo azul de um coiote e um cacto para o staff da Cali Break.",
      },
      {
        id: "cb-39",
        alt: "Garrafa térmica e cartões da Cali Break dispostos sobre uma toalha azul texturizada.",
      },
      {
        id: "cb-45",
        alt: "Camiseta verde-oliva com estampa da Cali Break pendurada por um cabide contra fundo azul.",
      },
      {
        id: "cb-40",
        alt: "Camiseta branca com estampa circular Com calma e sem demora em tipografia preta.",
      },
      {
        id: "cb-41",
        alt: "Pôster verde com a frase Vida simples, pensamento elevado e uma serpente ilustrada.",
      },
    ],
  },
  {
    slug: "cari-kulture",
    client: "Cari Kulture",
    format: "ilustracao",
    formatLabel: "Ilustração",
    discipline: "design-grafico",
    summary:
      "Criação de estampa autoral traduzindo o universo visual e a expressão cultural da Cari Kulture.",
    cover: "ck-53",
    coverAlt:
      "Cartaz da Cari Kulture colado em uma parede de rua, com ilustração em linha e uma pessoa passando ao fundo.",
    gallery: [
      {
        id: "ck-53",
        alt: "Cartaz da Cari Kulture colado em uma parede de rua, com ilustração em linha e uma pessoa passando ao fundo.",
      },
      {
        id: "ck-48",
        alt: "Ilustração da Cari Kulture com personagens, arco-íris vermelho, grade urbana e o nome da marca em tipografia larga.",
      },
      {
        id: "ck-49",
        alt: "Pôster ilustrado em vinho e creme com uma bailarina de primavera em cena teatral, cercada de detalhes.",
      },
      {
        id: "ck-51",
        alt: "Detalhe da ilustração da Cari Kulture com arco-íris vermelho, personagem e chamas.",
      },
      {
        id: "ck-52",
        alt: "Pôster ilustrado em vinho com uma cena de teatro detalhada em linha fina.",
      },
      {
        id: "ck-54",
        alt: "Mural impresso da Cari Kulture aplicado em uma parede de concreto na rua.",
      },
    ],
  },
  {
    slug: "tercer-mundo",
    client: "Tercer Mundo",
    format: "ilustracao",
    formatLabel: "Ilustração",
    discipline: "design-grafico",
    summary:
      "Direção gráfica e desenvolvimento de material promocional com linguagem visual de impacto e forte presença estética.",
    cover: "tm-12",
    coverAlt:
      "Cartaz da Tercer Mundo colado em uma parede de concreto, com ilustração tropical em amarelo e verde.",
    gallery: [
      {
        id: "tm-12",
        alt: "Cartaz da Tercer Mundo colado em uma parede de concreto, com ilustração tropical em amarelo e verde.",
      },
      {
        id: "tm-16",
        alt: "Pôster da festa Tercer Mundo com sol, montanhas, palmeiras e personagens ilustrados em cores chapadas.",
      },
      {
        id: "tm-10",
        alt: "Cartaz da Tercer Mundo com um músico tocando cuíca entre plantas, em amarelo, verde e roxo.",
      },
      {
        id: "tm-11",
        alt: "Variação do cartaz da Tercer Mundo com a mesma cena tropical e tipografia em arco.",
      },
      {
        id: "tm-13",
        alt: "Pôster da Tercer Mundo com barco, figuras dançando e lettering desenhado sobre céu azul.",
      },
      {
        id: "tm-14",
        alt: "Detalhe da ilustração da Tercer Mundo com barco a remo, sol e palmeiras em verde e azul.",
      },
      {
        id: "tm-15",
        alt: "Cartaz da Tercer Mundo aplicado em um muro, com a ilustração tropical parcialmente na sombra.",
      },
      {
        id: "tm-17",
        alt: "Disco de vinil da Tercer Mundo com um arara vermelho ilustrado no selo central.",
      },
      {
        id: "tm-18",
        alt: "Cartaz da Tercer Mundo com o disco ilustrado e tipografia grande sobre fundo de nuvens.",
      },
    ],
  },
  {
    slug: "nova-era",
    client: "Nova Era",
    format: "estampa",
    formatLabel: "Estampa camiseta",
    discipline: "design-grafico",
    summary:
      "Criação de estampa para vestuário unindo conceito, identidade visual e expressão contemporânea.",
    cover: "ne-43",
    coverAlt:
      "Camiseta branca com a estampa tipográfica circular Com calma e sem demora aplicada no peito.",
    gallery: [
      {
        id: "ne-43",
        alt: "Camiseta branca com a estampa tipográfica circular Com calma e sem demora aplicada no peito.",
      },
      {
        id: "ne-44",
        alt: "Duas camisetas verdes, uma com estampa circular e outra com o lettering Nova Era em tipografia ondulada.",
      },
      {
        id: "ne-40",
        alt: "Pôster lilás com o lettering Com calma e sem demora e uma serpente ilustrada ao centro.",
      },
      {
        id: "ne-41",
        alt: "Fundo verde escuro com a frase Vida simples, pensamento elevado em tipografia clara.",
      },
      {
        id: "ne-42",
        alt: "Lettering Nova Era em lilás com tipografia arredondada e uma estrela de quatro pontas.",
      },
    ],
  },
  {
    slug: "feira-garimpa",
    client: "Feira Garimpa",
    format: "campanha",
    formatLabel: "Identidade de campanha",
    discipline: "campanhas",
    summary:
      "Direção visual e criação de elementos gráficos para fortalecer a narrativa estética e comunicação da feira.",
    cover: "fg-6",
    coverAlt:
      "Cartaz da Feira Garimpa com a frase Te vejo na Garimpa em tipografia serifada sobre papel creme rendado.",
    gallery: [
      {
        id: "fg-6",
        alt: "Cartaz da Feira Garimpa com a frase Te vejo na Garimpa em tipografia serifada sobre papel creme rendado.",
      },
      {
        id: "fg-1",
        alt: "Detalhe de pés calçados com sapatilhas prateadas sobre um tapete persa, com taça e uvas ao lado.",
      },
      {
        id: "fg-2",
        alt: "Mesa de café da manhã ao ar livre com toalha de crochê, frutas, bolos e plantas tropicais.",
      },
      {
        id: "fg-4",
        alt: "Mesa posta com toalha branca de crochê, cadeiras de ferro e um jardim ao fundo.",
      },
      {
        id: "fg-5",
        alt: "Bule de prata, xícaras, livros e uma bolsa rosa sobre mesa com tapete persa.",
      },
      {
        id: "fg-8",
        alt: "Cartões de papel da Garimpa com frases como Elegância e coerente e Garimpar é chique, sobre uma mesa posta.",
      },
      {
        id: "fg-3",
        alt: "Cena de mesa com louças, frutas e plantas em um quintal ensolarado.",
      },
      {
        id: "fg-7",
        alt: "Cartão da Garimpa com tipografia desenhada sobre papel texturizado.",
      },
      {
        id: "fg-9",
        alt: "Composição de cartões e materiais impressos da Feira Garimpa sobre mesa de madeira.",
      },
    ],
  },
];

export const caseBySlug = Object.fromEntries(cases.map((c) => [c.slug, c])) as Record<
  string,
  CaseStudy
>;

export function nextCase(slug: string): CaseStudy {
  const i = cases.findIndex((c) => c.slug === slug);
  return cases[(i + 1) % cases.length];
}
