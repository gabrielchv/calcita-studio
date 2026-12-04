import type { MediaId } from "@/lib/media";

export const site = {
  name: "Calcita Studio",
  url: "https://calcitastudio.com.br",
  tagline:
    "Estúdio criativo que transforma conexões em narrativas visuais, unindo estratégia, arte e liberdade para criar marcas com identidade.",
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
  { href: "/sobre-nos", label: "Sobre nós" },
  { href: "/servicos", label: "Serviços" },
  { href: "/processo-criativo", label: "Processo criativo" },
] as const;

export const quotes = {
  manifesto:
    "Somos um estúdio criativo que transforma conexões em narrativas visuais, unindo estratégia, arte e liberdade para criar marcas com identidade.",
  about:
    "Não suavizamos para caber, criamos para expandir.",
  process:
    "Queremos transformar ideias em experiências visuais que impactam e ressoam com autenticidade.",
  processClose:
    "Acreditamos que grandes ideias nascem da escuta. Nosso processo une pesquisa, troca e experimentação para construir soluções autênticas e duradouras.",
} as const;

export type Founder = {
  name: string;
  role: string;
  bio: string[];
  image: MediaId;
  imageAlt: string;
};

export const founders: Founder[] = [
  {
    name: "Juliana Rosa",
    role: "Mãe, Artista Visual e Diretora Criativa",
    bio: [
      "Com trajetória marcada pelo muralismo, traz como bagagem a formação em Direção de Arte Cinematográfica.",
      "Sua visão é conectada à arte e à percepção sensorial do espaço, encontrando beleza na estranheza e profundidade no que é autêntico. É a mente que equilibra a estratégia com criações magnéticas.",
    ],
    image: "team-scan-01",
    imageAlt:
      "Juliana Rosa sentada em uma cadeira vermelha ao lado de Thais Ileck, em uma sala com cartazes e objetos de arte.",
  },
  {
    name: "Thais Ileck",
    role: "Mãe, Artista Visual e Diretora",
    bio: [
      "Conectada à arte urbana e ao grafite, iniciou como muralista, mas é designer por formação, com estudos em Comunicação e Estratégia.",
      "É quem estrutura nosso material e dá corpo ao universo da Calcita, do digital ao físico, criando universos visuais em total sintonia e movimento.",
    ],
    image: "team-scan-02",
    imageAlt:
      "Thais Ileck e Juliana Rosa em uma mesa de trabalho coberta de esboços, tintas e referências, em um estúdio iluminado.",
  },
];

export type ProcessStep = {
  index: string;
  title: string;
  body: string;
  note: string;
};

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Imersão",
    note: "Escuta, repertório e base estratégica.",
    body:
      "Tudo começa com um encontro. A gente mergulha no seu universo para ouvir não só o que você precisa, mas quem você é. É o momento da investigação, onde exercemos nossa sensibilidade e intuição para entender a essência do projeto. Colhemos referências, exploramos caminhos e construímos a base estratégica com intenção e profundidade. Você é parte fundamental da construção conjunta do projeto.",
  },
  {
    index: "02",
    title: "Criação",
    note: "Experimentação visual e direção.",
    body:
      "Com o repertório alinhado, abrimos espaço para a experimentação visual. É a hora em que nossa veia artística e ousada assume o controle para dar forma às narrativas. Transformamos conceitos em imagens, vídeos e experiências autênticas que provocam reflexão e geram conexão real. No nosso estúdio, o processo é consciente e cada detalhe é lapidado com profissionalismo e sensibilidade.",
  },
  {
    index: "03",
    title: "Refinamento",
    note: "Consciência, presença e troca real.",
    body:
      "Na Calcita, a gente não acredita em fórmulas prontas ou processos engessados. O design e o audiovisual surgem como narrativa, fruto do tempo, da presença e da troca real.",
  },
];

export const stats = [
  { value: "7", label: "projetos publicados" },
  { value: "4", label: "frentes de trabalho" },
  { value: "2", label: "diretoras à frente" },
] as const;
