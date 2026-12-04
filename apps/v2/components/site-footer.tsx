import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div>
            <Image
              className="footer-logo"
              src="/media/logo-full/logo-full-640.webp"
              alt="Calcita Studio"
              width={720}
              height={329}
              loading="lazy"
              sizes="(max-width: 760px) 62vw, 260px"
            />
            <p className="footer-tag">Não suavizamos para caber, criamos para expandir.</p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h2>Navegar</h2>
              <Link href="/">Início</Link>
              {nav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <Link href="/contato">Contato</Link>
            </div>
            <div className="footer-col">
              <h2>Onde estamos</h2>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                {site.instagramHandle}
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                {site.whatsappNumber}
              </a>
              <p>
                {site.city}, {site.region}
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Calcita Studio. Todos os direitos reservados.</p>
          <p>Direção de arte, design e narrativa visual — feito em Santos, SP.</p>
        </div>
      </div>
    </footer>
  );
}
