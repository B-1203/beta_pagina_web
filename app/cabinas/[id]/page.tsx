import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '../../components/JsonLd';
import { siteConfig } from '../../config/site';
import { cabinas } from '../../data/sitio';

type CabinaDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return cabinas.map((cabina) => ({ id: cabina.id }));
}

export async function generateMetadata({
  params,
}: CabinaDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const cabina = cabinas.find((item) => item.id === id);

  if (!cabina) {
    return {
      title: 'Alojamiento no encontrado',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical = `/cabinas/${cabina.id}`;
  const image = cabina.imagenes[0] ?? siteConfig.defaultImage;
  const description =
    `${cabina.nombre} en Playa Lagarto, Guanacaste. ` +
    `${cabina.descripcion} Servicios: ${cabina.servicios.join(', ')}.`;

  return {
    title: `${cabina.nombre} en Playa Lagarto`,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title: `${cabina.nombre} en Playa Lagarto`,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cabina.nombre} en Playa Lagarto`,
      description,
      images: [image],
    },
  };
}

export default async function CabinaDetailPage({
  params,
}: CabinaDetailPageProps) {
  const { id } = await params;
  const cabina = cabinas.find((item) => item.id === id);

  if (!cabina) {
    notFound();
  }

  const pageUrl = `${siteConfig.officialUrl}/cabinas/${cabina.id}`;
  const accommodation = {
    '@context': 'https://schema.org',
    '@type': 'Accommodation',
    '@id': `${pageUrl}#accommodation`,
    name: cabina.nombre,
    description: cabina.descripcion,
    url: pageUrl,
    image: cabina.imagenes.map((image) => `${siteConfig.officialUrl}${image}`),
    numberOfRooms: cabina.habitaciones,
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: cabina.capacidad,
      unitText: 'Huéspedes',
    },
    amenityFeature: cabina.servicios.map((servicio) => ({
      '@type': 'LocationFeatureSpecification',
      name: servicio,
      value: true,
    })),
    containedInPlace: {
      '@id': `${siteConfig.officialUrl}/#lodging`,
    },
  };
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
      {
        '@type': 'ListItem',
        position: 3,
        name: cabina.nombre,
        item: pageUrl,
      },
    ],
  };

  return (
    <main className="detail-page">
      <JsonLd data={[accommodation, breadcrumb]} />
      <Link className="detail-back" href="/#cabinas">
        - Volver a cabinas
      </Link>

      <header className="detail-header">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Tu espacio privado
          </p>
          <h1>{cabina.nombre}</h1>
        </div>
        <span className="detail-status">Disponible</span>
      </header>

      <section className="detail-gallery" aria-label={`Galeria de ${cabina.nombre}`}>
        <div
          className="detail-main-image"
        >
          <Image
            src={cabina.imagenes[0]}
            alt={`${cabina.nombre}, fotografía principal`}
            fill
            sizes="(max-width: 720px) 100vw, 66vw"
            priority
          />
        </div>
        <div className="detail-thumbs">
          {cabina.imagenes.slice(0, 3).map((image, index) => (
            <div key={`${cabina.id}-${index}`} className="detail-thumb">
              <Image
                src={image}
                alt={`${cabina.nombre}, fotografía ${index + 1}`}
                fill
                sizes="(max-width: 720px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="detail-layout">
        <div className="detail-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Sobre la cabina
          </p>
          <h2>
            Un lugar para <em>quedarte.</em>
          </h2>
          <p>{cabina.descripcion}</p>
        </div>

        <aside className="detail-facts">
          <div>
            <span>Capacidad</span>
            <strong>{cabina.capacidad} huespedes</strong>
          </div>
          <div>
            <span>Habitaciones</span>
            <strong>{cabina.habitaciones}</strong>
          </div>
          <div>
            <span>Banos</span>
            <strong>{cabina.banos}</strong>
          </div>
          <div>
            <span>Precio</span>
            <strong>{cabina.precio}</strong>
          </div>
        </aside>
      </section>

      <section className="detail-service-list">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            Servicios
          </p>
          <h2>
            Todo lo que necesitas <em>al alcance.</em>
          </h2>
        </div>

        <ul>
          {cabina.servicios.map((servicio) => (
            <li key={`${cabina.id}-${servicio}`}>{servicio}</li>
          ))}
        </ul>
      </section>

      <div className="detail-actions">
        <Link className="button button-primary" href="/#reservar">
          Reservar esta cabina <span aria-hidden="true">&gt;</span>
        </Link>
      </div>
    </main>
  );
}
