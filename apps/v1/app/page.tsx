import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { Art } from "@/components/art";
import { Gallery } from "@/components/gallery";
import { PageSkin } from "@/components/page-skin";
import { imageSource } from "@/lib/media";
import { cta, disciplines, homeCarousel, homeStrip, manifesto, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Calcita Studio — estúdio criativo em Santos",
  description: site.description,
  alternates: { canonical: "/" },
};

const hero = imageSource("studio-table");
const wordmark = imageSource("logo-full");

export default function HomePage() {
  // Hero photo and wordmark are the LCP candidates: hoist both into <head>.
  preload(hero.fallback, {
    as: "image",
    type: "image/avif",
    imageSrcSet: hero.avif,
    imageSizes: "100vw",
    fetchPriority: "high",
  });
  preload(wordmark.fallback, {
    as: "image",
    type: "image/avif",
    imageSrcSet: wordmark.avif,
    imageSizes: "(max-width: 720px) 90vw, 1600px",
    fetchPriority: "high",
  });

  return (
    <main id="main" tabIndex={-1}>
      <PageSkin texture="clouds" />
      <section className="hero" aria-label="Calcita Studio">
        <Art
          id="studio-table"
          alt=""
          priority
          sizes="100vw"
          focus="50% 42%"
          className="hero__photo"
        />
        <div className="hero__mark">
          <Art
            id="logo-full"
            alt="Calcita Studio — estúdio criativo"
            contain
            priority
            sizes="(max-width: 720px) 90vw, 1600px"
            className="hero__logo"
          />
        </div>
      </section>

      {/* Clouds only behind the manifesto, exactly where the live site has them. */}
      <section className="band manifesto" aria-labelledby="manifesto">
        <div className="manifesto__inner">
          <h1 id="manifesto" className="display manifesto__quote">
            “{manifesto}”
          </h1>
          <Link className="btn" href="/sobre-nos/">
            Sobre nós
          </Link>
        </div>
      </section>

      <section className="band stage-band" aria-label="Fotografias do estúdio">
        <Gallery
          items={homeCarousel}
          label="Fotografias do estúdio e dos projetos"
          variant="stage"
          arrows
          priorityCount={3}
          autoplay={3000}
          speed={500}
          sizes="(max-width: 720px) 100vw, 33vw"
        />
      </section>

      <section className="band what" aria-labelledby="what-title">
        <div className="shell">
          <h2 id="what-title" className="display what__title">
            O que fazemos
          </h2>
          <p className="what__sub">Concebemos narrativas visuais que conectam marcas e pessoas.</p>

          <ul className="disciplines">
            {disciplines.map((discipline) => (
              <li className="discipline" key={discipline.slug}>
                {/* Each card links to its own section on /servicos, as on the
                    live site (…/servicos/#direcao-de-arte). No aria-label: it
                    would replace the visible title and lead, which is the
                    WCAG 2.5.3 label-in-name failure Lighthouse reports. */}
                <Link
                  className="discipline__link"
                  href={`/servicos/#${discipline.slug}`}
                >
                  <div className="discipline__media">
                    <Art
                      id={discipline.image}
                      alt={discipline.imageAlt}
                      /* The live cards are 333×229 at 390px. */
                      ratio={1.4545}
                      sizes="(max-width: 560px) 92vw, (max-width: 1000px) 46vw, 23vw"
                    />
                  </div>
                  <h3 className="discipline__title">{discipline.title}</h3>
                  <p className="discipline__body">{discipline.lead}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band strip-band" aria-label="Trabalhos recentes">
        <Gallery
          items={homeStrip}
          label="Trabalhos recentes"
          variant="strip"
          arrows
          autoplay={1500}
          speed={600}
          sizes="(max-width: 720px) 40vw, 12vw"
        />
      </section>

      <section className="band cta" aria-labelledby="cta-title">
        <div className="cta__inner">
          <p className="cta__eyebrow">Trabalhe conosco</p>
          <h2 id="cta-title" className="cta__title">
            {cta.home}
          </h2>
          <Link className="btn cta__btn" href="/processo-criativo/">
            Processo criativo
          </Link>
        </div>
      </section>
    </main>
  );
}
