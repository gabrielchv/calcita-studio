import type { Metadata } from "next";
import { Art } from "@/components/art";
import { CtaBand } from "@/components/cta-band";
import { processSteps, quotes } from "@/content/site";

export const metadata: Metadata = {
  title: "Processo criativo",
  description:
    "Imersão, criação e refinamento: como a Calcita Studio transforma ideias em experiências visuais que impactam e ressoam com autenticidade.",
  alternates: { canonical: "/processo-criativo" },
  openGraph: {
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
    title: "Processo criativo — Calcita Studio",
    description:
      "Imersão, criação e refinamento. Um processo consciente, sem fórmulas prontas.",
    url: "/processo-criativo",
  },
};

export default function ProcessoPage() {
  return (
    <main id="main">
      <section className="process-hero">
        <div className="process-hero__bg" aria-hidden="true">
          <Art id="sky" alt="" sizes="100vw" priority ratio={undefined} />
        </div>
        <div className="shell process-hero__inner">
          <p className="eyebrow">Como a gente faz</p>
          <h1 className="display">Processo criativo</h1>
          <p className="process-hero__lead">{quotes.process}</p>

          <ol className="process-index">
            {processSteps.map((step) => (
              <li key={step.index}>
                <a href={`#${step.title.toLowerCase()}`}>
                  <span className="accent">{step.index}</span>
                  {step.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-label="Etapas do processo">
        <div className="shell">
          {processSteps.map((step) => (
            <article
              key={step.index}
              id={step.title.toLowerCase()}
              className="step-card"
              data-reveal
            >
              <span className="step-card__index accent" aria-hidden="true">
                {step.index}
              </span>
              <div className="step-card__body">
                <h2 className="display">{step.title}</h2>
                <p className="step-card__note">{step.note}</p>
                <p>{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-tight" aria-labelledby="process-quote">
        <div className="shell">
          <div className="section-head" data-reveal>
            <p className="eyebrow">O que sustenta tudo</p>
            <h2 id="process-quote" className="display display-md section-head__title">
              &ldquo;{quotes.processClose.split(". ")[0]}.&rdquo;
            </h2>
            <p className="section-head__note">{quotes.processClose.split(". ").slice(1).join(". ")}</p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Começar um projeto"
        title="Toda boa ideia começa com uma conversa."
        note="Imersão é a primeira etapa — e ela começa com você contando a sua história."
        cta="Marcar uma conversa"
      />
    </main>
  );
}
