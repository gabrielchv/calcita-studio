import Link from "next/link";
import { Art } from "@/components/art";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link className="site-footer__brand" href="/" aria-label={`${site.name} — início`}>
          <Art
            id="logo-horizontal"
            alt=""
            plain
            sizes="(max-width: 720px) 200px, 240px"
            className="site-footer__logo"
          />
        </Link>

        <p className="site-footer__tagline">{site.tagline}</p>

        <nav className="site-footer__nav" aria-label="Navegação do rodapé">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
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

        <p className="site-footer__legal">
          © {new Date().getFullYear()}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
