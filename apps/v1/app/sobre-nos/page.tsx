import type { Metadata } from "next";
import { Art } from "@/components/art";
import { PageSkin } from "@/components/page-skin";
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
  const pair = rest.slice(3, 5);

  return (
    <main id="main">
      <PageSkin texture="paper" />
      <section className="band about-top">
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

        {/* Pink ends part-way through this row on the live page. */}
        <div className="shell about-grid about-grid--split">
          {row.map((photo) => (
            <div key={photo.id} data-reveal>
              <Art
                id={photo.id}
                alt={photo.alt}
                ratio={440 / 663}
                sizes="(max-width: 720px) 92vw, 30vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="band about-rest">
        <div className="shell founders">
          {founders.map((founder) => (
            <section className="founder" key={founder.name}>
              <p>
                <strong>{founder.name}</strong>, {founder.intro}
              </p>
              <p>{founder.body}</p>
            </section>
          ))}
        </div>

        <div className="shell about-grid about-grid--two">
          {pair.map((photo) => (
            <div key={photo.id} data-reveal>
              <Art
                id={photo.id}
                alt={photo.alt}
                ratio={670 / 447}
                sizes="(max-width: 720px) 92vw, 46vw"
              />
            </div>
          ))}
        </div>

        <div className="cta about-cta">
          <div className="cta__inner">
            <h2 className="display cta__title">{cta.about}</h2>
            <a
              className="btn cta__btn"
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicite um orçamento exclusivo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
