import type { Metadata } from "next";
import { Caprasimo, Poppins, Vidaloka } from "next/font/google";
import "./globals.css";
import "./pages.css";
import { MotionRoot } from "@/components/motion-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";

const vidaloka = Vidaloka({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-vidaloka",
});

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

const caprasimo = Caprasimo({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caprasimo",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Calcita Studio — narrativas visuais com identidade",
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
    title: "Calcita Studio — narrativas visuais com identidade",
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcita Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calcita Studio — narrativas visuais com identidade",
    description: site.description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/media/logo-horizontal/logo-horizontal-240.webp", type: "image/webp" }],
    apple: [{ url: "/media/logo-horizontal/logo-horizontal-480.webp" }],
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  image: `${site.url}/og.jpg`,
  telephone: "+5513978044684",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  sameAs: [site.instagram],
  areaServed: "BR",
  knowsAbout: [
    "Direção de arte",
    "Cenografia",
    "Design gráfico",
    "Ilustração",
    "Branding",
    "Direção criativa",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${vidaloka.variable} ${poppins.variable} ${caprasimo.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <MotionRoot />
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </body>
    </html>
  );
}
