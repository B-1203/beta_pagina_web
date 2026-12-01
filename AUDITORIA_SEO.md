# Auditoría SEO - El Artesano Beach House

Fecha de implementación: 2026-11-30

## 1. Diagnóstico inicial

El proyecto tenía Next.js 16.4.6, React y React DOM 19.2.8, App Router y páginas
públicas funcionales. No existían `sitemap.xml`, `robots.txt`, metadata dinámica,
canónicas individuales ni datos estructurados JSON-LD. El layout contenía metadatos
genéricos y la ruta dinámica de una cabina era un componente cliente que mostraba
la primera cabina como respaldo y no devolvía 404 para IDs inexistentes.

## 2. Objetivos SEO

- Consolidar `https://elartesanobeachhouse.com` como URL oficial.
- Mejorar la indexación de la página principal y las cabinas.
- Implementar metadatos, enlaces canónicos y datos estructurados precisos.
- Mantener el diseño, las reservas por WhatsApp y las medidas de seguridad.

## 3. Problemas detectados

- Falta de metadataBase y metadatos específicos por ruta.
- Ausencia de sitemap y robots.
- `/cabinas` era una redirección a un ancla de la portada.
- Ruta dinámica sin `notFound()` ni metadata server-side.
- JSON-LD ausente.
- Varias imágenes relevantes aún eran fondos CSS o imágenes sin semántica HTML.
- Información comercial como dirección exacta, coordenadas y horarios no debía
  añadirse sin confirmación verificable.

## 4. Mejoras implementadas

- Configuración centralizada del dominio oficial.
- Metadata global y específica.
- Metadatos dinámicos y SSG para las tres cabinas existentes.
- Respuesta HTTP 404 real para IDs inexistentes.
- Listado público `/cabinas`.
- `sitemap.xml` y `robots.txt`.
- JSON-LD para LodgingBusiness, WebSite, Accommodation y BreadcrumbList.
- Imágenes principales de detalle convertidas a `next/image`.
- Idioma documentado como `es-CR`.

## 5. Archivos creados

- `app/config/site.ts`
- `app/components/JsonLd.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- `AUDITORIA_SEO.md`

## 6. Archivos modificados

- `app/layout.tsx`
- `app/page.tsx`
- `app/cabinas/page.tsx`
- `app/cabinas/[id]/page.tsx`
- `app/globals.css`

## 7. Metadatos implementados

La raíz define título global, descripción, metadataBase, robots, Open Graph,
Twitter Cards, favicon, nombre del sitio y canonical. La portada usa su propio
título absoluto y canonical. El listado y cada detalle tienen título,
descripción, canonical, Open Graph y Twitter independientes.

No se usa meta `keywords`.

## 8. Sitemap y robots

`app/sitemap.ts` incluye exclusivamente HTTPS, sin www:

- `/`
- `/cabinas`
- `/cabinas/lagarto-01`
- `/cabinas/lagarto-02`
- `/cabinas/lagarto-03`

No se añadieron fechas modificadas ficticias.

`app/robots.ts` permite `/` a todos los rastreadores y declara el sitemap oficial.

## 9. URLs canónicas

Las canónicas se generan con el dominio oficial, incluso en pruebas locales.
Los detalles apuntan a su propia ruta y no a la portada.

## 10. Datos estructurados

Se implementaron JSON-LD serializados de forma segura:

- LodgingBusiness para el negocio.
- WebSite para el dominio.
- Accommodation para cada alojamiento.
- BreadcrumbList en listado y detalles.

No se inventaron coordenadas, dirección exacta, calificaciones, reseñas, precios,
disponibilidad, categorías hoteleras ni horarios adicionales.

## 11. Optimización de imágenes

Las imágenes principales y thumbnails de las páginas de detalle usan
`next/image`, `fill`, `sizes`, texto ALT y prioridad en la imagen principal.
El listado también usa `next/image`.

Las galerías existentes conservan su estructura visual y el comportamiento de zoom.

## 12. Accesibilidad

Se conservó el idioma español, H1 por página, navegación y controles accesibles.
Las rutas dinámicas usan Server Components y no necesitan hidratarse solo para
renderizar contenido.

Pendiente: auditoría visual automática de contraste y navegación en lectores
de pantalla.

## 13. Rendimiento

Las páginas de detalle se prerenderizan con `generateStaticParams`.
No se añadieron bibliotecas ni scripts externos.
Los detalles principales usan carga prioritaria y tamaños responsive.

Core Web Vitals reales requieren medición en producción con datos de campo.

## 14. Seguridad

No se modificaron ni debilitaron CSP, HSTS, `X-Frame-Options`,
`X-Content-Type-Options`, Referrer Policy ni Permissions Policy.
El JSON-LD reemplaza caracteres `<` antes de serializar y no usa HTML controlado
por usuarios.

`AUDITORIA_SEGURIDAD.md` conserva el historial anterior y no requirió cambios
por estas mejoras.

## 15. Resultados reales de las pruebas

| Prueba | Resultado |
|---|---|
| `npm ls next react react-dom` | PASS: Next 16.4.6, React y React DOM 19.2.8 |
| `npm audit` | 7 vulnerabilidades moderadas en `minimatch` de desarrollo |
| `npm audit --omit=dev` | PASS: 0 vulnerabilidades |
| `npx tsc --noEmit` | PASS |
| `npm run lint` | PASS |
| `npm run build` | PASS; `/`, `/cabinas`, detalles, sitemap y robots se generan |
| `/` | HTTP 200 |
| `/cabinas` | HTTP 200 |
| `/cabinas/lagarto-01` | HTTP 200 |
| `/cabinas/lagarto-02` | HTTP 200 |
| `/cabinas/lagarto-03` | HTTP 200 |
| `/cabinas/no-existe` | HTTP 404 |
| `/sitemap.xml` | HTTP 200 |
| `/robots.txt` | HTTP 200 |
| Canonical oficial en detalle local | PASS |
| Open Graph y Twitter en detalle local | PASS |
| JSON-LD Accommodation y BreadcrumbList | PASS |
| Cabeceras de seguridad locales | PASS |

No se ejecutó Lighthouse/PageSpeed ni se verificó el CDN de producción.

## 16. Información pendiente de confirmar

- Dirección postal exacta, si se desea publicar.
- Coordenadas geográficas exactas.
- Horario real adicional al usado actualmente en la interfaz.
- Propiedad y configuración de Google Business Profile.
- Código de verificación de Google Search Console.

## 17. Preparación para Google Search Console

1. En Namecheap, crear registro TXT con el código proporcionado por Google.
2. Verificar el dominio `elartesanobeachhouse.com`.
3. Enviar `https://elartesanobeachhouse.com/sitemap.xml`.
4. Inspeccionar `/`, `/cabinas` y los tres detalles.
5. Solicitar indexación de las páginas principales cuando proceda.
6. Supervisar cobertura, rastreo, canonicalización y rendimiento.

No se modifican DNS ni se inventan códigos de verificación.

## 18. Google Business Profile

Después de confirmar dirección, horario, categoría y autorización del negocio:

1. Reclamar o crear el perfil.
2. Usar el nombre comercial exacto.
3. Añadir dominio, teléfono WhatsApp, ubicación y redes sociales consistentes.
4. Mantener horarios y servicios sincronizados con el sitio.

## 19. Checklist posterior al despliegue

- Confirmar HTTP 200 y HTTPS en todas las rutas públicas.
- Confirmar redirección sin www y HTTP a HTTPS en Vercel.
- Buscar canonical, OG, título y JSON-LD en HTML producido.
- Confirmar sitemap y robots públicos.
- Solicitar indexación en Search Console.
- Revisar 404 de rutas inexistentes.
- Ejecutar Lighthouse en móvil y escritorio.
- Supervisar CLS, INP y LCP reales.
- Confirmar WhatsApp y enlaces externos.
- Revisar cabeceras desde el dominio productivo.

## 20. Estado final

El proyecto queda preparado para desplegar a nivel SEO técnico, sujeto a:

- Dependencias de desarrollo moderadas pendientes en `minimatch`.
- Falta de medición real de Core Web Vitals.
- Verificación manual de CDN, HSTS y certificados en producción.
- Confirmación de datos comerciales antes de enriquecer más el JSON-LD.
