import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Conte sobre o seu projeto: direção de arte, design gráfico, ilustração, branding ou campanha. A Calcita Studio responde pelo WhatsApp.",
  alternates: { canonical: "/contato" },
  openGraph: {
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
    title: "Contato — Calcita Studio",
    description: "Vamos conversar sobre o seu próximo projeto.",
    url: "/contato",
  },
};

export default function ContatoPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="shell">
          <p className="page-hero__crumb">
            Início <span aria-hidden="true">/</span> Contato
          </p>
          <div className="page-hero__grid">
            <h1 className="display">Vamos conversar</h1>
            <p className="page-hero__lead">
              Toda parceria começa com uma escuta. Conte o que você tem em mente — a gente
              responde com um caminho possível.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell contact-layout">
          <div className="contact-aside">
            <div className="contact-block">
              <h2 className="contact-block__title">Direto</h2>
              <a
                className="contact-link"
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
                <span>{site.whatsappNumber}</span>
              </a>
              <a
                className="contact-link"
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
                <span>{site.instagramHandle}</span>
              </a>
            </div>

            <div className="contact-block">
              <h2 className="contact-block__title">Onde estamos</h2>
              <p>
                {site.city}, {site.region} — Brasil
              </p>
              <p className="muted">Atendemos projetos remotos em todo o país.</p>
            </div>

            <div className="contact-block">
              <h2 className="contact-block__title">Como trabalhamos</h2>
              <p className="muted">
                Resposta em até dois dias úteis. Se o projeto tiver aderência, marcamos uma
                conversa de imersão antes de qualquer proposta.
              </p>
            </div>
          </div>

          <div className="contact-main">
            <h2 className="display display-sm contact-main__title">
              Monte um briefing rápido
            </h2>
            <p className="muted contact-main__note">
              Quanto mais contexto, melhor a primeira resposta. Leva menos de dois minutos.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
