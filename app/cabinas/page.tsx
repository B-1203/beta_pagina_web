import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '../components/JsonLd';
import { siteConfig } from '../config/site';
import { cabinas } from '../data/sitio';

export const metadata: Metadata = {
  title: 'Cabinas y Bungalows en Playa Lagarto',
  description:
    'Consulta los alojamientos de El Artesano Beach House en Playa Lagarto, Guanacaste y solicita tu reservación por WhatsApp.',
  alternates: {
    canonical: '/cabinas',
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/cabinas',
    siteName: siteConfig.name,
    title: 'Cabinas y Bungalows en Playa Lagarto',
    description:
      'Alojamientos acogedores en El Artesano Beach House, Playa Lagarto, Guanacaste.',
    images: [siteConfig.defaultImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cabinas y Bungalows en Playa Lagarto',
    description:
      'Alojamientos acogedores en El Artesano Beach House, Playa Lagarto, Guanacaste.',
    images: [siteConfig.defaultImage],
  },
};

export default function CabinasPage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: siteConfig.officialUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Cabinas',
        item: `${siteConfig.officialUrl}/cabinas`,
      },
    ],
  };

  return (
    <main className="detail-page">
      <JsonLd data={breadcrumb} />
      <Link className="detail-back" href="/#inicio">
        - Volver al inicio
      </Link>
      <header className="detail-header">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Alojamiento en Playa Lagarto
          </p>
          <h1>Nuestros alojamientos</h1>
        </div>
      </header>

      <section className="cabins-grid" aria-label="Listado de cabinas y bungalows">
        {cabinas.map((cabina) => (
          <article className="cabin-card" key={cabina.id}>
            <Link
              href={`/cabinas/${cabina.id}`}
              aria-label={`Ver ${cabina.nombre}`}
              style={{ position: 'relative', display: 'block', aspectRatio: '4 / 3' }}
            >
              <Image
                src={cabina.imagenes[0]}
                alt={`${cabina.nombre} en Playa Lagarto`}
                fill
                sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 33vw"
              />
            </Link>
            <div className="cabin-card-body">
              <div>
                <h3>{cabina.nombre}</h3>
                <p>
                  {cabina.capacidad} huéspedes · {cabina.habitaciones} habitaciones · {cabina.banos} baños
                </p>
              </div>
            </div>
            <Link className="card-link" href={`/cabinas/${cabina.id}`}>
              Consultar alojamiento <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
