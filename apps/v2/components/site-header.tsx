"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      // Hide only while moving down and well past the top of the page.
      if (y > 420 && y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4 || y < 420) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation and unlock the page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className="site-header"
        data-scrolled={scrolled}
        data-hidden={hidden && !open}
      >
        <div className="shell header-inner">
          <Link href="/" className="brand" aria-label={`${site.name} — página inicial`}>
            <Image
              src="/media/logo-horizontal/logo-horizontal-480.webp"
              alt={site.name}
              width={480}
              height={207}
              priority
              sizes="112px"
            />
          </Link>

          <nav className="nav" aria-label="Navegação principal">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="btn btn--ghost btn--sm header-cta" href="/contato">
            Entrar em contato
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </header>

      <div className="mobile-menu" id="menu-mobile" data-open={open} aria-hidden={!open}>
        <nav aria-label="Navegação principal (mobile)">
          <Link href="/" tabIndex={open ? 0 : -1} aria-current={pathname === "/" ? "page" : undefined}>
            Início
          </Link>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <Link className="btn btn--light" href="/contato" tabIndex={open ? 0 : -1}>
            Entrar em contato
          </Link>
          <div className="mobile-menu__meta">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              {site.instagramHandle}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
              {site.whatsappNumber}
            </a>
            <span>
              {site.city}, {site.region}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
