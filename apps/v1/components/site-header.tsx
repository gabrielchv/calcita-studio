"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Art } from "@/components/art";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll, trap focus and restore focus to the toggle on close.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      );
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      toggle?.focus();
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip" href="#main">
        Pular para o conteúdo
      </a>

      <div className="site-header__inner">
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-panel"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={`menu-toggle__bars ${open ? "is-open" : ""}`} aria-hidden="true" />
        </button>

        <Link className="site-header__brand" href="/" aria-label={`${site.name} — início`}>
          <Art
            id="logo-horizontal"
            alt=""
            plain
            priority
            sizes="(max-width: 720px) 128px, 168px"
            className="site-header__logo"
          />
        </Link>

        <nav className="site-nav" aria-label="Navegação principal">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  // `trailingSlash` makes `pathname` end in a slash; compare the
                  // bare paths so the current page is still marked.
                  aria-current={
                    pathname.replace(/\/+$/, "") === item.href.replace(/\/+$/, "")
                      ? "page"
                      : undefined
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          className="btn btn--outline site-header__cta"
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Entrar em contato
        </a>
      </div>

      <div
        id="menu-panel"
        ref={panelRef}
        className={`menu-panel ${open ? "is-open" : ""}`}
        hidden={!open}
      >
        <nav aria-label="Menu principal">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} style={{ transitionDelay: `${80 + i * 60}ms` }}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-panel__foot">
          <a className="btn" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </a>
          <a className="menu-panel__link" href={site.instagram} target="_blank" rel="noopener noreferrer">
            {site.instagramHandle}
          </a>
        </div>
      </div>
    </header>
  );
}
