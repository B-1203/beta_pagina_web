import type { Metadata } from "next";
import PublicHome from "./components/PublicHome";
import { siteConfig } from "./config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Cabinas y Bungalows en Playa Lagarto, Guanacaste | El Artesano Beach House",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: "Cabinas y Bungalows en Playa Lagarto, Guanacaste",
    description: siteConfig.description,
    images: [siteConfig.defaultImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cabinas y Bungalows en Playa Lagarto, Guanacaste",
    description: siteConfig.description,
    images: [siteConfig.defaultImage],
  },
};

export default function Home() {
  return <PublicHome />;
}
