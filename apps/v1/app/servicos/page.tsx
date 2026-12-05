import type { Metadata } from "next";
import { Art } from "@/components/art";
import { Gallery } from "@/components/gallery";
import { PageSkin } from "@/components/page-skin";
import { cases, cta, disciplines, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços e portfólio",
  description:
    "Projetos de identidade visual, ilustração, estamparia e campanhas da Calcita Studio, além das quatro frentes de trabalho do estúdio.",
  alternates: { canonical: "/servicos" },
};

/**
 * The live page has the sand background on the heading plus the first two case
 * blocks, then cream for the rest. Kept for visual parity.
 */
const SAND_CASES = 2;

function CaseBlock({ item }: { item: (typeof cases)[number] }) {
  return (
    <article className="case" aria-labelledby={`case-${item.slug}`}>
      <div className="case__head">
        <h2 id={`case-${item.slug}`} className="case__title">
          {item.client}
        </h2>
        <Art id="star" alt="" plain sizes="28px" className="case__star" />
        <p className="case__format">{item.format}</p>
      </div>

      <Gallery
        items={item.gallery}
        label={`${item.client} — ${item.format}`}
        variant="case"
        arrows={false}
        dots
        stepBy="slide"
        caption={item.summary}
        sizes="(max-width: 720px) 82vw, 30vw"
      />
    </article>
  );
}

export default function ServicesPage() {
  return (
    <main id="main">
      <PageSkin texture="sand" />
      <section className="band" aria-labelledby="services-title">
        <header className="shell page-head">
          <h1 id="services-title" className="display page-head__title">
            Serviços / Portfolio
          </h1>
        </header>
        <div className="shell cases">
          {cases.slice(0, SAND_CASES).map((item) => (
            <CaseBlock key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="band">
        <div className="shell cases">
          {cases.slice(SAND_CASES).map((item) => (
            <CaseBlock key={item.slug} item={item} />
          ))}
        </div>

        {disciplines.map((discipline, index) => (
          <section
            className={`shell discipline-row ${index % 2 === 0 ? "discipline-row--flip" : ""}`}
            key={discipline.slug}
            aria-labelledby={`disc-${discipline.slug}`}
            data-reveal
          >
            <div className="discipline-row__media">
              <Art
                id={discipline.image}
                alt={discipline.imageAlt}
                ratio={4 / 3}
                sizes="(max-width: 820px) 92vw, 46vw"
              />
            </div>
            <div className="discipline-row__body">
              <h2 id={`disc-${discipline.slug}`} className="discipline-row__title">
                {discipline.title}
              </h2>
              <p className="discipline-row__lead">{discipline.lead}</p>
              <p className="discipline-row__text">{discipline.body}</p>
            </div>
          </section>
        ))}

        <div className="cta" aria-labelledby="work-title">
          <div className="cta__inner">
            <p className="cta__eyebrow">Trabalhe conosco</p>
            <h2 id="work-title" className="display cta__title">
              {cta.process}
            </h2>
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
