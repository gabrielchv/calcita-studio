import type { Metadata } from "next";
import { Art } from "@/components/art";
import { aboutPhotos, cta, founders, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Juliana Rosa e Thais Ileck, artistas visuais e diretoras da Calcita Studio, em Santos. Conheça o estúdio e quem dá vida a esse movimento.",
  alternates: { canonical: "/sobre-nos" },
};

export default function AboutPage() {
  const [hero, ...rest] = aboutPhotos;
  const row = rest.slice(0, 3);
  const rowTwo = rest.slice(3, 5);

  return (
    <main id="main">
      <section className="band band--pink about-top">
        <header className="shell about-title">
          <h1 className="display">Sobre nós</h1>
        </header>

        <div className="shell about-hero">
          <div className="about-hero__media">
            <Art
              id={hero.id}
              alt={hero.alt}
              priority
              ratio={1360 / 902}
              sizes="(max-width: 1440px) 92vw, 1360px"
              focus="50% 40%"
            />
          </div>
        </div>

        <div className="shell about-who">
          <h2 className="display">Quem dá vida a esse movimento</h2>
        </div>

        {/* The live page changes from pink to cream part-way through this row. */}
        <div className="shell about-grid about-grid--split">
          {row.map((photo) => (
            <div key={photo.id} data-reveal>
              <Art
                id={photo.id}
                alt={photo.alt}
                ratio={2 / 3}
                sizes="(max-width: 720px) 46vw, 30vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="band band--cream">
        <div className="shell founders">
          {founders.map((founder) => (
            <section className="founder" key={founder.name} data-reveal>
              <h2>
                {founder.name} · {founder.role}
              </h2>
              {founder.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="shell about-grid about-grid--two">
          {rowTwo.map((photo) => (
            <div key={photo.id} data-reveal>
              <Art
                id={photo.id}
                alt={photo.alt}
                ratio={3 / 2}
                sizes="(max-width: 720px) 92vw, 46vw"
              />
            </div>
          ))}
        </div>

        <div className="cta">
          <div className="cta__inner">
            <h2 className="display cta__title" data-reveal>
              {cta.about}
            </h2>
            <a
              className="btn cta__btn"
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              Solicite um orçamento exclusivo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
