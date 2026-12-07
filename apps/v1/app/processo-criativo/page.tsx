import type { Metadata } from "next";
import { Art } from "@/components/art";
import { PageSkin } from "@/components/page-skin";
import { processClose, processIntro, processSteps, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Processo criativo",
  description:
    "Imersão, criação e refinamento: como a Calcita Studio transforma ideias em experiências visuais que impactam e ressoam com autenticidade.",
  alternates: { canonical: "/processo-criativo/" },
  // Without this each page inherits the home page's og:* values, so a
  // shared /servicos/ link showed the homepage title and og:url.
  openGraph: {
    url: "/processo-criativo/",
    title: "Processo criativo — Calcita Studio",
    description:
      "Imersão, criação e refinamento: como a Calcita Studio transforma ideias em experiências visuais que impactam e ressoam com autenticidade.",
    siteName: "Calcita Studio",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
    title: "Processo criativo — Calcita Studio",
    description:
      "Imersão, criação e refinamento: como a Calcita Studio transforma ideias em experiências visuais que impactam e ressoam com autenticidade.",
  },
};

export default function ProcessPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageSkin texture="sky" />
      {/* One sky surface behind the intro, the three cards and the closing
          call to action — the live page never breaks to a solid band. */}
      <div className="process-scene">
        <section className="process-hero" aria-labelledby="process-title">
          <div className="shell">
            <header className="process-hero__head">
              <h1 id="process-title" className="display process-hero__title">
                Processo criativo
              </h1>
              <p className="process-hero__intro">{processIntro}</p>
            </header>

            <ol className="process-steps">
              {processSteps.map((step) => (
                <li className="process-card" key={step.title} data-reveal>
                  <Art id={step.icon} alt="" plain sizes="100px" className="process-card__star" />
                  <h2 className="process-card__title">{step.title}</h2>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="process-close" aria-labelledby="close-title">
          <div className="shell process-close__inner">
            <h2 id="close-title" className="sr-only">
              Vamos começar
            </h2>
            {processClose.map((line) => (
              <p key={line.slice(0, 18)}>{line}</p>
            ))}
            <a
              className="btn process-close__btn"
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicite um orçamento exclusivo
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
