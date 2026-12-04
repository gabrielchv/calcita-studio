import type { MediaId } from "@/lib/media";

export type DisciplineSlug =
  | "direcao-de-arte"
  | "design-grafico"
  | "branding"
  | "campanhas";

export type Discipline = {
  slug: DisciplineSlug;
  index: string;
  title: string;
  short: string;
  lead: string;
  body: string;
  image: MediaId;
  imageAlt: string;
};

export const disciplines: Discipline[] = [
  {
    slug: "direcao-de-arte",
    index: "01",
    title: "Direção de arte & cenografia",
    short: "Criamos atmosferas visuais e experiências com presença, narrativa e intenção.",
    lead: "Criamos atmosferas visuais e experiências com presença, narrativa e intenção.",
    body: "Antes da primeira foto existir, a gente decide o que aquele espaço precisa fazer sentir. Direção de arte é isso: escolher cor, textura, luz e objeto até que o ambiente conte a mesma história que a marca quer contar. Cenografia, styling e composição entram como parte da narrativa, não como enfeite.",
    image: "d-art",
    imageAlt:
      "Mesa de cenografia montada em um pátio: poltrona rosa, tapete persa, louças sobrepostas, flores e uma mala de couro ao lado de plantas.",
  },
  {
    slug: "design-grafico",
    index: "02",
    title: "Design gráfico & ilustração",
    short: "Traduzimos conceitos em universos visuais autorais e atemporais.",
    lead: "Traduzimos conceitos em universos visuais autorais e atemporais.",
    body: "Tem um momento do projeto em que a conversa vira desenho. Ilustração, tipografia, composição, o jeito como uma página respira: tudo isso é decisão — e decisão que vem do repertório daquela marca. Por isso nossas peças não se parecem com as de ninguém, nem com as nossas anteriores.",
    image: "pattern",
    imageAlt:
      "Padrão ilustrado da Calcita com serpentes verdes, estrelas amarelas e tipografia solta em vermelho sobre fundo creme.",
  },
  {
    slug: "branding",
    index: "03",
    title: "Comunicação & branding",
    short: "Construímos marcas com essência, posicionamento e conexão.",
    lead: "Construímos marcas com essência, posicionamento e conexão.",
    body: "Marca é uma coisa que as pessoas sentem antes de conseguir explicar. Por isso a gente passa um tempo considerável ouvindo: a história do negócio, o que sustenta as decisões, quem está do outro lado. Só depois disso a estética entra, já sabendo o que precisa dizer. Trabalhamos com marcas nascendo, marcas crescendo e marcas que perceberam que já não são mais aquilo que aparentam.",
    image: "d-brand",
    imageAlt:
      "Vista aérea de uma mesa coberta de referências, amostras de cor, cadernos e recortes durante uma sessão de criação.",
  },
  {
    slug: "campanhas",
    index: "04",
    title: "Direção criativa & campanhas",
    short: "Concebemos narrativas visuais que conectam marcas e pessoas.",
    lead: "Concebemos narrativas visuais que conectam marcas e pessoas.",
    body: "Toda campanha nasce de uma pergunta: o que essa marca precisa que as pessoas sintam agora? A resposta vira conceito, o conceito vira imagem, e a imagem vira filme, cartaz, feed — o que for necessário. A gente acompanha essa travessia inteira, porque é no meio do caminho que as ideias costumam se perder.",
    image: "d-camp",
    imageAlt:
      "Duas pessoas de vestido branco caminhando e dançando entre flores secas em uma praia de mar calmo.",
  },
];

export const disciplineBySlug = Object.fromEntries(
  disciplines.map((d) => [d.slug, d]),
) as Record<DisciplineSlug, Discipline>;
