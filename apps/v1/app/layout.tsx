import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { League_Spartan, Poppins, Vidaloka } from "next/font/google";
import "./globals.css";
import { MotionRoot } from "@/components/motion-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import { imageSource } from "@/lib/media";

const leagueSpartan = League_Spartan({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-league",
});

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

const vidaloka = Vidaloka({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-vidaloka",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Calcita Studio — estúdio criativo em Santos",
    template: "%s — Calcita Studio",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "estúdio criativo",
    "direção de arte",
    "cenografia",
    "design gráfico",
    "ilustração",
    "branding",
    "Santos",
    "São Paulo",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.name,
    title: "Calcita Studio — estúdio criativo em Santos",
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calcita Studio — estúdio criativo em Santos",
    description: site.description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffbbaf",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#studio`,
      name: site.name,
      url: site.url,
      description: site.description,
      image: `${site.url}/og.jpg`,
      logo: `${site.url}/icon.png`,
      telephone: `+${site.whatsappNumber.replace(/\D/g, "")}`,
      priceRange: "$$",
      areaServed: ["Santos", "Baixada Santista", "São Paulo", "Brasil"],
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressRegion: site.region,
        addressCountry: site.country,
      },
      sameAs: [site.instagram],
      founder: [
        { "@type": "Person", name: "Juliana Rosa", jobTitle: "Artista Visual e Diretora Criativa" },
        { "@type": "Person", name: "Thais Ileck", jobTitle: "Artista Visual e Diretora" },
      ],
      knowsAbout: [
        "Direção de arte",
        "Cenografia",
        "Design gráfico",
        "Ilustração",
        "Branding",
        "Campanhas publicitárias",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#site`,
      url: site.url,
      name: site.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${site.url}/#studio` },
    },
  ],
};

const headerLogo = imageSource("logo-horizontal");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // 10 KB and above the fold on every page — worth its own request slot.
  preload(headerLogo.fallback, {
    as: "image",
    type: "image/avif",
    imageSrcSet: headerLogo.avif,
    imageSizes: "(max-width: 720px) 128px, 168px",
    fetchPriority: "high",
  });

  return (
    <html
      lang="pt-BR"
      className={`${leagueSpartan.variable} ${poppins.variable} ${vidaloka.variable}`}
    >
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <MotionRoot />
        <script
          type="application/ld+json"
          // Static, authored object — no user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
