# Línea base SEO · 27 de noviembre de 2026

- Producción inicial: deployment `dpl_8Hj1E9z6tX6eCehFG4kNLUoUKV5F` del proyecto `tomas-porfolio`, rama `main`. El origen público era `tomas-garbarino.vercel.app`. El dominio comprado aún no completaba HTTPS al primer control.
- Next.js 16.3.8 con App Router, React 19, Webpack y compilación i18n propia. Las 14 páginas de contenido tenían variantes EN/ES, HTML renderizado, canonical, sitemap, robots y metadatos sociales. Canonical, hreflang y sitemap referían al host anterior.
- Lighthouse móvil inicial, una corrida desde el equipo local, sobre la home anterior. Rendimiento **79**, accesibilidad **100**, buenas prácticas **100**, SEO **100**, LCP **3,83 s**, CLS **0**, TBT **343 ms**, FCP **1,30 s**. Métricas de laboratorio. INP de campo, impresiones, clics, CTR, páginas indexadas y backlinks carecían de una línea base comprobada.
- La muestra de búsqueda web del 27/11 encontró el LinkedIn del ingeniero, la ficha de Flock I+D y el LinkedIn del profesional audiovisual homónimo. Esta muestra sirve para identificar entidades. La posición en Google para cada consulta requiere una muestra fechada, con país, dispositivo y método constantes.
- La nueva propiedad de dominio se verificó el 27/11. Su descripción general mostraba datos en procesamiento para Rendimiento, Indexación y Experiencia.

## Comparación de laboratorio

| Corrida móvil · Lighthouse 12.8.2 | Rendimiento | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: |
| Origen anterior, primera corrida | 79 | 3,83 s | 343 ms | 0 |
| Dominio nuevo, primera corrida | 52 | 5,35 s | 1.555 ms | 0 |
| Deployment anterior, repetición | 74 | 4,12 s | 436 ms | 0 |
| Dominio nuevo, repetición | 86 | 4,00 s | 107 ms | 0 |
| Deployment anterior, tercera corrida | 85 | 4,11 s | 126 ms | 0 |
| Dominio nuevo, tercera corrida | 78 | 4,65 s | 270 ms | 0 |

Las mediciones iniciales sobre los dominios públicos dieron 100 en accesibilidad, buenas prácticas y SEO. Las repeticiones usaron el mismo deployment anterior con el encabezado `X-Robots-Tag: noindex` propio de la URL del deployment, por eso se excluye su nota SEO. La mediana de rendimiento pasó de 79 a 78 y la de LCP de 4,11 a 4,65 s. El título del hero fue el elemento LCP. La dispersión impide atribuir la diferencia al dominio con estas muestras. Faltan LCP, INP y CLS de usuarios reales.

Fuentes: [GitHub Deployments](https://github.com/tomigarbarino/tomas-porfolio/deployments), [Search Console](https://search.google.com/search-console?resource_id=sc-domain%3Atomasgarbarino.com), [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/), [Ficha pública en Flock I+D](https://www.flocklabs.ar/labs/producto).
