import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/art";
import { Gallery } from "@/components/gallery";
import { cta, disciplines, homeCarousel, homeStrip, manifesto, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Calcita Studio — estúdio criativo em Santos",
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main">
      {/* Hero: full-bleed studio photo with the wordmark over it. */}
      <section className="hero" aria-label="Calcita Studio">
        <div className="hero__media">
          <Art
            id="studio-table"
            alt=""
            priority
            sizes="100vw"
            className="hero__photo"
            focus="50% 45%"
          />
        </div>
        <div className="hero__mark">
          <Art
            id="logo-full"
            alt="Calcita Studio — estúdio criativo"
            plain
            priority
            sizes="(max-width: 720px) 92vw, 1100px"
          />
        </div>
      </section>

      {/* Manifesto on the cloud texture */}
      <section className="band band--pink manifesto">
        <div className="shell manifesto__inner">
          <h1 className="display manifesto__quote" data-reveal>
            {manifesto}
          </h1>
          <Link className="btn" href="/sobre-nos" data-reveal>
            Sobre nós
          </Link>
        </div>
      </section>

      {/* Photo carousel */}
      <section className="band band--pink strip" aria-label="Do estúdio">
        <div className="shell">
          <Gallery
            items={homeCarousel}
            label="Fotografias do estúdio e dos projetos"
            sizes="(max-width: 560px) 88vw, (max-width: 900px) 78vw, 33vw"
          />
        </div>
      </section>

      {/* O que fazemos */}
      <section className="band band--pink what" aria-labelledby="what-title">
        <div className="shell">
          <header className="what__head">
            <h2 id="what-title" className="display display--xl" data-reveal>
              O que fazemos
            </h2>
            <p className="what__sub" data-reveal>
              Concebemos narrativas visuais que conectam marcas e pessoas.
            </p>
          </header>

          <ul className="disciplines">
            {disciplines.map((discipline) => (
              <li className="discipline" key={discipline.slug} data-reveal>
                <div className="discipline__media">
                  <Art
                    id={discipline.image}
                    alt={discipline.imageAlt}
                    ratio={4 / 3}
                    sizes="(max-width: 560px) 92vw, (max-width: 1000px) 46vw, 23vw"
                  />
                </div>
                <h3 className="discipline__title">{discipline.title}</h3>
                <p className="discipline__body">{discipline.lead}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects strip */}
      <section className="band band--pink strip" aria-labelledby="projects-title">
        <div className="shell">
          <div className="strip__head">
            <h2 id="projects-title" className="eyebrow">
              Portfólio
            </h2>
            <Link className="eyebrow eyebrow--terra" href="/servicos">
              Ver todos os projetos →
            </Link>
          </div>
          <ul className="strip__track">
            {homeStrip.map((item) => (
              <li className="strip__item" key={item.id}>
                <Link href="/servicos" aria-label={item.alt}>
                  <Art id={item.id} alt="" ratio={1} sizes="(max-width: 720px) 30vw, 140px" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="band band--cream cta" aria-labelledby="cta-title">
        <div className="shell cta__inner">
          <p className="eyebrow" data-reveal>
            Trabalhe conosco
          </p>
          <h2 id="cta-title" className="display display--xl cta__title" data-reveal>
            {cta.home}
          </h2>
          <Link className="btn" href="/processo-criativo" data-reveal>
            Processo criativo
          </Link>
        </div>
      </section>
    </main>
  );
}
