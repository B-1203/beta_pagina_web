import type { Metadata } from "next";
import "./globals.css";
import JsonLd from "./components/JsonLd";
import { siteConfig } from "./config/site";
import { redesSociales, sitio } from "./data/sitio";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.officialUrl),
  title: {
    default: "Cabinas y Bungalows en Playa Lagarto, Guanacaste | El Artesano Beach House",
    template: "%s | El Artesano Beach House",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: {
    canonical: siteConfig.officialUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.officialUrl,
    siteName: siteConfig.name,
    title: "Cabinas y Bungalows en Playa Lagarto, Guanacaste",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.defaultImage,
        width: 1200,
        height: 630,
        alt: "El Artesano Beach House en Playa Lagarto, Guanacaste",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cabinas y Bungalows en Playa Lagarto, Guanacaste",
    description: siteConfig.description,
    images: [siteConfig.defaultImage],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const lodgingId = `${siteConfig.officialUrl}/#lodging`;
  const websiteId = `${siteConfig.officialUrl}/#website`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "LodgingBusiness",
      "@id": lodgingId,
      name: sitio.nombreNegocio,
      url: siteConfig.officialUrl,
      description: sitio.descripcionBreve,
      image: `${siteConfig.officialUrl}${siteConfig.defaultImage}`,
      telephone: sitio.telefono,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Playa Lagarto",
        addressRegion: "Guanacaste",
        addressCountry: "CR",
      },
      sameAs: [redesSociales.facebook, redesSociales.instagram],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: siteConfig.name,
      url: siteConfig.officialUrl,
      inLanguage: "es-CR",
      publisher: {
        "@id": lodgingId,
      },
    },
  ];

  return (
    <html lang="es-CR" data-scroll-behavior="smooth">
      <body>
        <JsonLd data={structuredData} />
        {children}
      </body>
    </html>
  );
}
