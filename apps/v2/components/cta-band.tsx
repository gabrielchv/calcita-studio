import { site } from "@/content/site";

export function CtaBand({
  eyebrow = "Trabalhe conosco",
  title = "Acreditamos na conexão como base de todo processo.",
  note = "Criamos narrativas visuais com identidade, profundidade e conexão.",
  cta = "Solicitar orçamento",
}: {
  eyebrow?: string;
  title?: string;
  note?: string;
  cta?: string;
}) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="shell cta-band__inner" data-reveal>
        <div>
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h2 id="cta-title" className="display display-lg cta-band__title">
            {title}
          </h2>
          <p className="cta-band__note">{note}</p>
        </div>
        <div className="cta-band__actions">
          <a
            className="btn btn--light"
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            {cta}
          </a>
          <a
            className="cta-band__phone"
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.whatsappNumber}
          </a>
        </div>
      </div>
    </section>
  );
}
