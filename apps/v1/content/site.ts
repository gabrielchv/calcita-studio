import type { MediaId } from "@/lib/media";

export const site = {
  name: "Calcita Studio",
  url: "https://calcitastudio.com.br",
  tagline: "Não suavizamos para caber, criamos para expandir.",
  description:
    "Estúdio criativo em Santos, SP. Direção de arte e cenografia, design gráfico e ilustração, comunicação e branding, direção criativa e campanhas.",
  city: "Santos",
  region: "SP",
  country: "BR",
  instagram: "https://www.instagram.com/calcitastudio",
  instagramHandle: "@calcitastudio",
  whatsappNumber: "+55 13 97804-4684",
  whatsapp:
    "https://wa.me/5513978044684?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20Calcita%20Studio%20e%20quero%20falar%20sobre%20um%20projeto.",
} as const;

export const nav = [
  { href: "/sobre-nos/", label: "Sobre nós" },
  { href: "/servicos/", label: "Serviços" },
  { href: "/processo-criativo/", label: "Processo criativo" },
] as const;

export const manifesto =
  "Somos um estúdio criativo que transforma conexões em narrativas visuais, unindo estratégia, arte e liberdade para criar marcas com identidade.";

export type Photo = { id: MediaId; alt: string };

export const homeCarousel: Photo[] = [
  {
    id: "ed-01",
    alt: "Cartaz Latinas & Perigosas em vermelho, com ilustração de uma mulher ao lado de uma serpente e tipografia branca.",
  },
  {
    id: "beach-flowers",
    alt: "Retrato de uma mulher segurando um buquê de flores vermelhas diante do mar, com o rosto parcialmente escondido.",
  },
  {
    id: "garimpa-hands",
    alt: "Mãos segurando uma taça e um cacho de uvas sobre uma toalha de crochê, ao lado de uma mesa posta.",
  },
  {
    id: "ck-53",
    alt: "Cartaz da Cari Kulture colado em uma parede de rua, com ilustração em linha e uma pessoa passando ao fundo.",
  },
  {
    id: "cb-36",
    alt: "Cartaz da Cali Break com o sol se pondo atrás de palmeiras, ônibus em linha e tipografia branca.",
  },
  {
    id: "tm-10",
    alt: "Cartaz da Tercer Mundo com um músico tocando cuíca entre plantas, em amarelo, verde e roxo.",
  },
  {
    id: "ed-06",
    alt: "Papelaria da She Wolf sobre uma pintura de paisagem italiana, com cartões e o logotipo da marca.",
  },
  {
    id: "garimpa-stickers",
    alt: "Cartões e adesivos da Feira Garimpa sobre uma toalha de crochê, ao lado de uvas e uma taça.",
  },
];

export const homeStrip: Photo[] = [
  { id: "st-09", alt: "Cartaz ilustrado com uma figura em um barco, em amarelo, verde e azul." },
  { id: "st-06", alt: "Camiseta branca com estampa tipográfica circular, pendurada contra um fundo neutro." },
  { id: "st-04", alt: "Cartaz da Tercer Mundo colado em uma parede, com ilustração tropical em cores chapadas." },
  { id: "st-53", alt: "Cartaz da Cari Kulture em uma parede de rua, com ilustração em linha." },
  { id: "st-37", alt: "Padrão ilustrado da Calcita com serpentes, estrelas e tipografia solta em vermelho." },
  { id: "st-08", alt: "Camiseta verde com estampa da Cali Break pendurada por um cabide contra fundo azul." },
  { id: "st-09b", alt: "Camiseta verde com a frase Vida simples, pensamento elevado em tipografia clara." },
  { id: "calcita-poster", alt: "Cartaz da Calcita Studio em papel texturizado, com tipografia desenhada." },
  { id: "beach-flowers", alt: "Retrato de uma mulher segurando um buquê de flores vermelhas diante do mar." },
  { id: "cb-45", alt: "Camiseta verde-oliva com estampa da Cali Break pendurada por um cabide." },
];

export type Discipline = {
  slug: string;
  title: string;
  lead: string;
  body: string;
  image: MediaId;
  imageAlt: string;
};

export const disciplines: Discipline[] = [
  {
    slug: "direcao-de-arte",
    title: "Direção de arte & cenografia",
    lead: "Criamos atmosferas visuais e experiências com presença, narrativa e intenção.",
    body: "Antes da primeira foto existir, a gente decide o que aquele espaço precisa fazer sentir. Direção de arte é isso: escolher cor, textura, luz e objeto até que o ambiente conte a mesma história que a marca quer contar. Cenografia, styling e composição entram como parte da narrativa, não como enfeite.",
    image: "d-art",
    imageAlt:
      "Mesa de cenografia montada em um pátio: poltrona rosa, tapete persa, louças sobrepostas, flores e uma mala de couro ao lado de plantas.",
  },
  {
    slug: "design-grafico",
    title: "Design gráfico & ilustração",
    lead: "Traduzimos conceitos em universos visuais autorais e atemporais.",
    body: "Tem um momento do projeto em que a conversa vira desenho. Ilustração, tipografia, composição, o jeito como uma página respira: tudo isso é decisão — e decisão que vem do repertório daquela marca. Por isso nossas peças não se parecem com as de ninguém, nem com as nossas anteriores.",
    image: "pattern",
    imageAlt:
      "Padrão ilustrado da Calcita com serpentes verdes, estrelas amarelas e tipografia solta em vermelho sobre fundo creme.",
  },
  {
    slug: "comunicacao-branding",
    title: "Comunicação & branding",
    lead: "Construímos marcas com essência, posicionamento e conexão.",
    body: "Marca é uma coisa que as pessoas sentem antes de conseguir explicar. Por isso a gente passa um tempo considerável ouvindo: a história do negócio, o que sustenta as decisões, quem está do outro lado. Só depois disso a estética entra, já sabendo o que precisa dizer. Trabalhamos com marcas nascendo, marcas crescendo e marcas que perceberam que já não são mais aquilo que aparentam.",
    image: "d-brand",
    imageAlt:
      "Vista aérea de uma mesa coberta de referências, amostras de cor, cadernos e recortes durante uma sessão de criação.",
  },
  {
    slug: "direcao-criativa",
    title: "Direção criativa & campanhas",
    lead: "Concebemos narrativas visuais que conectam marcas e pessoas.",
    body: "Toda campanha nasce de uma pergunta: o que essa marca precisa que as pessoas sintam agora? A resposta vira conceito, o conceito vira imagem, e a imagem vira filme, cartaz, feed — o que for necessário. A gente acompanha essa travessia inteira, porque é no meio do caminho que as ideias costumam se perder.",
    image: "d-camp",
    imageAlt:
      "Duas pessoas de vestido branco caminhando e dançando entre flores secas em uma praia de mar calmo.",
  },
];

export type Case = {
  slug: string;
  client: string;
  format: string;
  summary: string;
  gallery: Photo[];
};

export const cases: Case[] = [
  {
    slug: "she-wolf",
    client: "She Wolf",
    format: "Identidade visual",
    summary:
      "Identidade visual desenvolvida para traduzir força, feminilidade e presença através de uma linguagem estética contemporânea e sensível.",
    gallery: [
      { id: "sw-26", alt: "Cartaz lilás com a ilustração da Medusa em linha branca e o nome She Wolf by Giulia em tipografia serifada." },
      { id: "sw-27", alt: "Cartões de visita da She Wolf em papel texturizado, com o monograma e os dados de contato." },
      { id: "sw-21", alt: "Aplicação do logotipo She Wolf em três blocos de cor: creme, lilás e verde escuro." },
      { id: "sw-22", alt: "Caixas e cartões da She Wolf fotografados sobre uma paisagem de campo com ciprestes ao fundo." },
      { id: "sw-23", alt: "Três versões do logotipo She Wolf em verde escuro, lilás e creme, mostrando as variações de cor da marca." },
      { id: "sw-24", alt: "Cartão creme com a marca She Wolf em relevo seco, sem tinta." },
      { id: "sw-25", alt: "Sacola de algodão verde escuro com a ilustração da Medusa e o logotipo She Wolf impressos, segurada por uma mão." },
    ],
  },
  {
    slug: "cali-cultural",
    client: "Cali Cultural",
    format: "Stickers",
    summary:
      "Desenvolvimento de stickers autorais para fortalecer o universo visual e a experiência de marca da edição Cali Break 25.",
    gallery: [
      { id: "cc-01", alt: "Folha de stickers da Cali Cultural com sol, palmeiras, bebidas, ônibus e o logotipo CALI BREAK." },
      { id: "cc-03", alt: "Garrafa térmica coberta de stickers ilustrados da Cali Break, com palmeiras, ônibus e tipografia." },
      { id: "cc-02", alt: "Composição de vários adesivos da Cali Break aplicados lado a lado sobre fundo claro." },
    ],
  },
  {
    slug: "cali-break",
    client: "Cali Break",
    format: "Identidade visual de campanha",
    summary:
      "Construção da identidade visual para Cali Break 26, conectando direção criativa, linguagem gráfica e experiência de marca.",
    gallery: [
      { id: "cb-39", alt: "Garrafa térmica e cartões da Cali Break dispostos sobre uma toalha azul texturizada." },
      { id: "cb-45", alt: "Camiseta verde-oliva com estampa da Cali Break pendurada por um cabide contra fundo azul." },
      { id: "cb-46", alt: "Cartaz da Cali Break 26 com tipografia curveada, palmeiras, ônibus amarelo e o selo 10 anos." },
      { id: "cb-36", alt: "Cartaz da Cali Break com o sol se pondo atrás de palmeiras, ônibus em linha e tipografia branca." },
      { id: "cb-38", alt: "Ilustração em linha branca sobre fundo azul de um coiote e um cacto para o staff da Cali Break." },
    ],
  },
  {
    slug: "cari-kulture",
    client: "Cari Kulture",
    format: "Ilustração",
    summary:
      "Criação de estampa autoral traduzindo o universo visual e a expressão cultural da Cari Kulture.",
    gallery: [
      { id: "ck-49", alt: "Pôster ilustrado em vinho e creme com uma bailarina de primavera em cena teatral, cercada de detalhes." },
      { id: "ck-51", alt: "Detalhe da ilustração da Cari Kulture com arco-íris vermelho, personagem e chamas." },
      { id: "ck-52", alt: "Pôster ilustrado em vinho com uma cena de teatro detalhada em linha fina." },
      { id: "ck-53", alt: "Cartaz da Cari Kulture colado em uma parede de rua, com ilustração em linha e uma pessoa passando ao fundo." },
      { id: "ck-54", alt: "Mural impresso da Cari Kulture aplicado em uma parede de concreto na rua." },
      { id: "ck-48", alt: "Ilustração da Cari Kulture com personagens, arco-íris vermelho, grade urbana e o nome da marca em tipografia larga." },
    ],
  },
  {
    slug: "tercer-mundo",
    client: "Tercer Mundo",
    format: "Ilustração",
    summary:
      "Direção gráfica e desenvolvimento de material promocional com linguagem visual de impacto e forte presença estética.",
    gallery: [
      { id: "tm-12", alt: "Cartaz da Tercer Mundo colado em uma parede de concreto, com ilustração tropical em amarelo e verde." },
      { id: "tm-11", alt: "Variação do cartaz da Tercer Mundo com uma cena tropical e tipografia em arco." },
      { id: "tm-13", alt: "Pôster da Tercer Mundo com barco, figuras dançando e lettering desenhado sobre céu azul." },
      { id: "tm-16", alt: "Pôster da festa Tercer Mundo com sol, montanhas, palmeiras e personagens ilustrados em cores chapadas." },
      { id: "tm-14", alt: "Ilustração da Tercer Mundo com barco a remo, sol e palmeiras em verde e azul." },
      { id: "tm-17", alt: "Disco de vinil da Tercer Mundo com um arara vermelho ilustrado no selo central." },
      { id: "tm-15", alt: "Cartaz da Tercer Mundo aplicado em um muro, com a ilustração tropical parcialmente na sombra." },
      { id: "tm-18", alt: "Cartaz da Tercer Mundo com o disco ilustrado e tipografia grande sobre fundo de nuvens." },
      { id: "tm-10", alt: "Cartaz da Tercer Mundo com um músico tocando cuíca entre plantas, em amarelo, verde e roxo." },
    ],
  },
  {
    slug: "nova-era",
    client: "Nova Era",
    format: "Estampa camiseta",
    summary:
      "Criação de estampa para vestuário unindo conceito, identidade visual e expressão contemporânea.",
    gallery: [
      { id: "ne-40", alt: "Pôster lilás com o lettering Com calma e sem demora e uma serpente ilustrada ao centro." },
      { id: "ne-41", alt: "Fundo verde escuro com a frase Vida simples, pensamento elevado em tipografia clara." },
      { id: "ne-42", alt: "Lettering Nova Era em lilás com tipografia arredondada e uma estrela de quatro pontas." },
      { id: "ne-43", alt: "Camiseta branca com a estampa tipográfica circular Com calma e sem demora aplicada no peito." },
      { id: "ne-44", alt: "Duas camisetas verdes, uma com estampa circular e outra com o lettering Nova Era em tipografia ondulada." },
    ],
  },
  {
    slug: "feira-garimpa",
    client: "Feira Garimpa",
    format: "Identidade visual da campanha",
    summary:
      "Direção visual e criação de elementos gráficos para fortalecer a narrativa estética e comunicação da feira.",
    gallery: [
      { id: "fg-7", alt: "Cartão da Feira Garimpa com tipografia desenhada sobre papel texturizado." },
      { id: "fg-8", alt: "Cartões de papel da Garimpa com frases como Elegância e coerente e Garimpar é chique, sobre uma mesa posta." },
      { id: "fg-9", alt: "Composição de cartões e materiais impressos da Feira Garimpa sobre mesa de madeira." },
      { id: "fg-1", alt: "Detalhe de pés calçados com sapatilhas prateadas sobre um tapete persa, com taça e uvas ao lado." },
      { id: "fg-2", alt: "Mesa de café da manhã ao ar livre com toalha de crochê, frutas, bolos e plantas tropicais." },
      { id: "fg-3", alt: "Cena de mesa com louças, frutas e plantas em um quintal ensolarado." },
      { id: "fg-4", alt: "Mesa posta com toalha branca de crochê, cadeiras de ferro e um jardim ao fundo." },
      { id: "fg-5", alt: "Bule de prata, xícaras, livros e uma bolsa rosa sobre mesa com tapete persa." },
      { id: "fg-6", alt: "Cartaz da Feira Garimpa com a frase Te vejo na Garimpa em tipografia serifada sobre papel creme rendado." },
    ],
  },
];

/**
 * The order each carousel shows on first paint on the live site (read from the
 * active slide before autoplay advances). The cyclic sequence already matched;
 * this pins the starting slide so the first frame is identical too.
 */
const liveSlideOrder: Record<string, string[]> = {
  "she-wolf": ["sw-22", "sw-23", "sw-24", "sw-25", "sw-26", "sw-27", "sw-21"],
  "cali-cultural": ["cc-01", "cc-03", "cc-02"],
  "cali-break": ["cb-36", "cb-38", "cb-39", "cb-45", "cb-46"],
  "cari-kulture": ["ck-53", "ck-54", "ck-48", "ck-49", "ck-51", "ck-52"],
  "tercer-mundo": ["tm-16", "tm-14", "tm-17", "tm-15", "tm-18", "tm-10", "tm-12", "tm-11", "tm-13"],
  "nova-era": ["ne-43", "ne-44", "ne-40", "ne-41", "ne-42"],
  "feira-garimpa": ["fg-1", "fg-2", "fg-3", "fg-4", "fg-5", "fg-6", "fg-7", "fg-8", "fg-9"],
};

for (const entry of cases) {
  const order = liveSlideOrder[entry.slug];
  if (!order) continue;
  entry.gallery.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

export type Founder = {
  name: string;
  /** First paragraph verbatim; the name is emphasised inline, as on the site. */
  intro: string;
  body: string;
};

export const founders: Founder[] = [
  {
    name: "Juliana Rosa",
    intro:
      "Mãe, Artista Visual e Diretora Criativa. Com trajetória marcada pelo muralismo, traz como bagagem a formação em Direção de Arte Cinematográfica.",
    body: "Sua visão é conectada à arte e à percepção sensorial do espaço, encontrando beleza na estranheza e profundidade no que é autêntico. É a mente que equilibra a estratégia com criações magnéticas.",
  },
  {
    name: "Thais Ileck",
    intro:
      "Mãe, Artista Visual e Diretora. Conectada à arte urbana e ao grafite, iniciou como muralista mas é Designer por formação, com estudos em Comunicação e Estratégia.",
    body: "É quem estrutura nosso material e dá corpo ao universo da Calcita, do digital ao físico, criando universos visuais em total sintonia e movimento. Juntas formamos a Calcita Studio.",
  },
];

/**
 * Exactly the six photographs the live /sobre-nos page shows, in its order:
 * one wide hero, a row of three portraits, then a pair of editorials.
 */
export const aboutPhotos: Photo[] = [
  {
    id: "team-scan-02",
    alt: "Juliana e Thais sentadas a uma mesa de mármore sob um quadro antigo, com um gato deitado entre livros e cerâmicas.",
  },
  {
    id: "team-scan-03",
    alt: "Juliana e Thais sentadas em cadeiras vermelhas diante de uma parede com quadros e plantas.",
  },
  {
    id: "team-scan-04",
    alt: "Retrato das duas sócias em um café, com paredes de azulejo, quadros e flores sobre a mesa.",
  },
  {
    id: "team-scan-01",
    alt: "Juliana Rosa em uma cadeira vermelha ao lado de Thais Ileck, em uma sala com cartazes e objetos de arte.",
  },
  {
    id: "duo-window",
    alt: "As duas artistas sentadas no chão de um ateliê, ao lado de uma escultura de tecido e plantas.",
  },
  {
    id: "duo-room",
    alt: "Juliana e Thais diante de uma mesa de trabalho coberta de esboços, tintas e referências, em um estúdio iluminado.",
  },
];

export const processSteps = [
  {
    title: "Imersão",
    icon: "star-imersao" as MediaId,
    body: "Tudo começa com um encontro. A gente mergulha no seu universo para ouvir não só o que você precisa, mas quem você é. É o momento da investigação, onde exercemos nossa sensibilidade e intuição para entender a essência do projeto. Colhemos referências, exploramos caminhos e construímos a base estratégica com intenção e profundidade. Você é parte fundamental da construção conjunta do projeto.",
  },
  {
    title: "Criação",
    icon: "star-criacao" as MediaId,
    body: "Com o repertório alinhado, abrimos espaço para a experimentação visual. É a hora em que nossa veia artística e ousada assume o controle para dar forma às narrativas. Transformamos conceitos em imagens, vídeos e experiências autênticas que provocam reflexão e geram conexão real. No nosso estúdio, o processo é consciente e cada detalhe é lapidado com profissionalismo e sensibilidade.",
  },
  {
    title: "Refinamento",
    icon: "star-refinamento" as MediaId,
    body: "Na Calcita, a gente não acredita em fórmulas prontas ou processos engessados. O design e o audiovisual surgem como narrativa, fruto do tempo, da presença e da troca real.",
  },
];

export const cta = {
  home: "Acreditamos na conexão como base de todo processo. Criamos narrativas visuais com identidade, profundidade e conexão.",
  process: "Descubra como podemos levar um toque de beleza autêntica e transformadora ao seu próximo projeto.",
  about:
    "Somos um estúdio criativo que transforma conexões em narrativas visuais, unindo estratégia, arte e liberdade para criar marcas com identidade",
};

export const processIntro =
  "Queremos transformar ideias em experiências visuais que impactam e ressoam com autenticidade.";

export const processClose = [
  "Acreditamos que grandes ideias nascem da escuta",
  "Nosso processo une pesquisa, troca e experimentação para construir soluções autênticas e duradouras",
];
