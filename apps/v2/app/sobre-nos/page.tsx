import type { Metadata } from "next";
import { Art } from "@/components/art";
import { CtaBand } from "@/components/cta-band";
import { founders, quotes, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Calcita Studio é um estúdio criativo em Santos formado por Juliana Rosa e Thais Ileck, unindo muralismo, direção de arte cinematográfica, design e estratégia.",
  alternates: { canonical: "/sobre-nos" },
  openGraph: {
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
    title: "Sobre nós — Calcita Studio",
    description:
      "Juliana Rosa e Thais Ileck: duas artistas visuais, um estúdio que transforma conexões em narrativas visuais.",
    url: "/sobre-nos",
  },
};

const mosaic = [
  {
    id: "team-scan-03" as const,
    alt: "Juliana e Thais sentadas no chão de um estúdio, cercadas por plantas, livros e objetos de arte.",
  },
  {
    id: "duo-room" as const,
    alt: "As duas diretoras da Calcita sentadas em poltronas vermelhas em uma sala com quadros e plantas.",
  },
  {
    id: "team-scan-04" as const,
    alt: "Cadeira de lona branca ao ar livre em um dia nublado, com uma flor seca sobre o assento.",
  },
  {
    id: "duo-window" as const,
    alt: "Juliana e Thais em uma mesa de trabalho coberta de esboços, tintas e referências, em um estúdio iluminado.",
  },
];

export default function SobreNosPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="shell">
          <p className="page-hero__crumb">
            Início <span aria-hidden="true">/</span> Sobre nós
          </p>
          <div className="page-hero__grid">
            <h1 className="display">Quem dá vida a esse movimento</h1>
            <p className="page-hero__lead">
              Duas artistas visuais, duas trajetórias que se cruzaram na arte urbana e se
              encontraram de novo na direção criativa. Juntas, formamos a Calcita Studio.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-label="As diretoras do estúdio">
        <div className="shell">
          {founders.map((founder) => (
            <article key={founder.name} className="founder" data-reveal>
              <div className="founder__media">
                <Art
                  id={founder.image}
                  alt={founder.imageAlt}
                  sizes="(max-width: 860px) 92vw, 40vw"
                  ratio="4 / 5"
                  focus="50% 35%"
                />
              </div>
              <div className="founder__body">
                <h2 className="display">{founder.name}</h2>
                <p className="founder__role">{founder.role}</p>
                <div className="founder__bio">
                  {founder.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-tight" aria-labelledby="studio-title">
        <div className="shell">
          <h2 id="studio-title" className="display display-md balance" data-reveal>
            Um estúdio que trata estratégia e arte como a mesma coisa.
          </h2>
          <div className="about-mosaic">
            {mosaic.map((entry, i) => (
              <div key={entry.id} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <Art
                  id={entry.id}
                  alt={entry.alt}
                  sizes="(max-width: 860px) 92vw, (max-width: 1100px) 46vw, 30vw"
                  ratio={i % 3 === 0 ? "4 / 5" : "4 / 3"}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="manifesto section" aria-labelledby="about-quote">
        <div className="shell manifesto__grid">
          <div className="manifesto__text" data-reveal>
            <p className="eyebrow">Nosso jeito</p>
            <h2 id="about-quote" className="manifesto__quote display display-sm">
              &ldquo;{quotes.about}&rdquo;
            </h2>
            <p className="lead muted">
              Trabalhamos com marcas nascendo, marcas crescendo e marcas que perceberam que já
              não são mais aquilo que aparentam.
            </p>
          </div>
          <figure className="manifesto__figure" data-reveal>
            <Art
              id="studio-table"
              alt="Mesa de estúdio vista de cima, coberta de papéis, tintas, recortes e referências de projeto."
              sizes="(max-width: 900px) 92vw, 34vw"
              ratio="4 / 3"
            />
            <figcaption>Mesa de trabalho durante uma imersão — {site.city}, {site.region}.</figcaption>
          </figure>
        </div>
      </section>

      <CtaBand
        eyebrow="Solicite um orçamento"
        title="Vamos construir uma marca com identidade?"
        note="Marque uma conversa. A gente escuta primeiro, desenha depois."
      />
    </main>
  );
}
