# Auditoría SEO · migración de dominio

## Estado inicial

La aplicación ya usaba App Router y entregaba HTML rastreable y contenido bilingüe. Los metadatos, los documentos de descubrimiento y las referencias públicas apuntaban al dominio de Vercel. El dominio comprado delegaba DNS en Vercel y aún carecía de HTTPS funcional. La metadata de perfil técnico duplicaba una versión parcial de Person. Los verificadores HTTP asumían un conjunto anterior de rutas. Ver [línea base](BASELINE.md).

## Cambios aplicados

- Apex y www vinculados al proyecto existente. Los aliases históricos conservan las rutas reales. Las rutas heredadas se resuelven directamente a la URL final, con parámetros de consulta.
- Next.js 16.4.6. `metadataBase` y canonical en el dominio propio, sitemap y robots generados por App Router, equivalencias EN/ES recíprocas y etiquetas Open Graph y X con imágenes existentes.
- Entidad `Person` común con `ProfilePage` y `WebSite`. Las narrativas de casos y el artículo JEV referencian la misma entidad de autor. El artículo incorpora BreadcrumbList de la navegación visible. La fecha del estudio se atribuye a su publicación original.
- El README y el enlace del PDF de CV apuntan al dominio propio. Los visores de figuras preservan su meta `noindex, follow`. El build renderiza estáticamente las 14 páginas del sitemap.
- Search Console verificó la propiedad del dominio mediante TXT y leyó 14 URLs del sitemap. Confirmó solicitudes de indexación para la home EN/ES, el perfil profesional inglés, JEV, Agora y Trainly. La indexación y el canonical elegido por Google se registran cuando haya datos.
- El host histórico se verificó como prefijo de URL mediante una etiqueta HTML servida en la home de destino. El asistente de Google aceptó el 308 y confirmó el cambio de dirección el 27/11/2026. [Estado del traslado](https://search.google.com/search-console/settings/change-address?resource_id=https%3A%2F%2Ftomas-garbarino.vercel.app%2F).

## Evidencia de producción

- 147 comprobaciones HTTP y 34 comprobaciones de datos estructurados y HTML pasaron. Los aliases HTTPS redirigen en un salto con ruta y consulta intactas. Vercel aplica primero HTTPS a las peticiones HTTP. Los aliases internos de deploy observados contestan con `X-Robots-Tag: noindex`.
- Chrome reprodujo cuatro rutas a 390 y 1440 px. Las ocho capturas en movimiento reducido coincidieron píxel por píxel con la versión previa. [Resultado enriquecido de la home](https://search.google.com/test/rich-results/result?id=vfWR5yCt2ExpjBx0Nxrkrg) · [Resultado enriquecido del estudio JEV](https://search.google.com/test/rich-results/result?id=eHGENa5L1OxZ6mdvEYgROA).
- El perfil y el README de GitHub, la URL del repositorio y el enlace del CV apuntan al dominio propio.
- El HTML inicial enlazó ocho destinos HTTP externos distintos. Siete respondieron 200 y LinkedIn limitó la consulta automatizada; su ficha profesional estaba publicada en la búsqueda consultada.

## Verificación y rollback

Ejecutar `npm test`, `npm run build`, `npm run typecheck`, `npm run lint` y `python scripts/verify-portfolio-routes.py --base-url https://tomasgarbarino.com`. El verificador valida respuestas HTTP, HTML inicial, alternates, sitemap y redirecciones de producción. Ante una regresión, revertir el commit por el flujo Git y verificar los tres hosts. Conservar los aliases y el TXT mientras se diagnostica.

Especificaciones usadas: [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [Article](https://developers.google.com/search/docs/appearance/structured-data/article), [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [Schema.org Person](https://schema.org/Person).
