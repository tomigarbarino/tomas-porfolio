# Descubrimiento profesional en buscadores generativos

La unidad de publicación es una URL canónica con un propósito humano y evidencia comprobable. La home identifica a Tomás Garbarino. El perfil técnico explica su alcance. Agora, Trainly, Orquestador y JEV exponen decisiones, contribuciones y límites en HTML bilingüe desde el servidor. Los vínculos con LinkedIn, GitHub y Flock Labs refuerzan la atribución.

## Requisitos y controles documentados

| Superficie | Condición y medición |
| --- | --- |
| ChatGPT Search | Permitir OAI-SearchBot y evitar que las IP oficiales reciban desafíos. ChatGPT-User cumple una función de recuperación a pedido. Una URL de respuesta puede llevar `utm_source=chatgpt.com`, como se observó en el benchmark. [Rastreadores](https://developers.openai.com/api/docs/bots) · [Búsqueda](https://help.openai.com/en/articles/9237897-conducting-your-searches-on-search) |
| Google AI Mode y AI Overviews | La página debe poder indexarse y mostrarse con fragmento en Google. Googlebot y los controles de Search Console afectan Search. Google publica un informe generativo para Search y Discover con disponibilidad progresiva. [Guía](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Informe](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) |
| Gemini Apps | Las fuentes que muestra la app y el uso para grounding se evalúan aparte del producto Search. Google-Extended es una señal conjunta para grounding y entrenamiento en productos cubiertos. [Controles](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) · [Fuentes de Gemini](https://support.google.com/gemini/answer/14143489) |
| Microsoft Copilot y Bing | Mantener rastreo e indexación por Bing y conservar controles de uso documentados. AI Performance informa citas, páginas citadas y una muestra de consultas de grounding en las superficies cubiertas. Interpretar Citation Share en su contexto y cobertura. [Controles](https://blogs.bing.com/webmaster/2023/9/Announcing-new-options-for-webmasters-to-control-usage-of-their-content-in-Bing-Chat/) · [AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) |
| Perplexity | Permitir PerplexityBot para búsqueda y la recuperación a pedido en las superficies públicas. Las citas y la lista completa de fuentes se registran por separado. [Rastreadores](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |
| Claude con búsqueda | Claude-SearchBot mejora la búsqueda y Claude-User recupera contenido a pedido. La sesión debe activar Web search para que las citas puedan atribuirse a la web. [Rastreadores](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) |

## Experimentos y decisiones

- **Práctica comprobada en este sitio.** Títulos descriptivos, enlaces HTML normales, canonical y hreflang recíprocos, perfil con biografía real y casos con contribución individual y validación diferenciadas. El identificador de Person se reutiliza en autoría. Son contratos técnicos y de presentación.
- **Hipótesis medible.** Fuentes externas que enlacen directamente al perfil o a JEV podrían mejorar la recuperación de evidencia más allá de consultas de nombre. Pedir un enlace editorial real cuando el contexto lo justifique y comparar resultados por consulta y plataforma a 30/60/90 días.
- **Evidencia insuficiente para ranking.** `llms.txt` es una [propuesta](https://llmstxt.org/) para lectores específicos. Se considerará ante un consumidor comprobable. `llms-full.txt` y Markdown duplicarían hoy el HTML o el PDF original sin un consumidor identificado. Un feed RSS/Atom generado desde el catálogo tiene valor para lectores humanos cuando haya cadencia o demanda. La salida de identidad vigente es JSON-LD integrado al HTML. Google documenta que sus experiencias de Search no usan llms.txt para posicionamiento.
- **IndexNow.** Es una señal gratuita de cambios para motores participantes, con archivo de verificación en el host y envío exclusivo de URLs cambiadas. El sitemap estático en alcance y la baja frecuencia permiten medir primero Bing Webmaster Tools. Retomar cuando haya una cadencia que justifique integrar el aviso al deploy. [Protocolo oficial](https://www.indexnow.org/documentation).
- **Autoridad.** Priorizar el perfil de LinkedIn y la ficha de Flock I+D, seguidos por el estudio original y contribuciones open source que contengan evidencia reproducible. El contenido técnico se desarrolla desde el backlog existente con datos sintéticos o ya públicos.

## Medición gratuita

| Fuente | Medida e interpretación |
| --- | --- |
| Search Console | Cobertura, canonical elegido e impresiones/clics. Usar el informe generativo cuando la propiedad lo muestre. Los clics no equivalen a citas ni cubren la app Gemini. |
| Bing Webmaster Tools | Apex verificado por CNAME y sitemap enviado. Revisar su procesamiento y AI Performance cuando tenga datos. Exportar citas, URLs citadas y consultas con el rango y la cobertura reportados. |
| Benchmark | Consultas fijas y repetibles, una sesión limpia por consulta, con búsquedas habilitadas o constatadas y evidencia de enlaces. Separar cobertura de identidad, citación y descubrimiento por capacidad. |
| Vercel | La configuración mostraba Web Analytics cancelado y Speed Insights deshabilitado. Mantener esa decisión. Una futura activación dentro del plan vigente podría medir referrers y landing pages de forma agregada. Usar solo origen y ruta, y excluir parámetros arbitrarios, datos de contacto y contenido de mensajes. [Privacidad de Web Analytics](https://vercel.com/docs/analytics/privacy-policy) |
| Contacto profesional | Si se habilita medición más adelante, contar clics agregados en CV o LinkedIn únicamente con una opción gratuita habilitada. Registrar oportunidades con origen declarado cuando la persona lo indique. Un clic es una señal de intención. |

Cruzar el protocolo de [SEO a 30/60/90 días](SEO_STRATEGY.md) con el [benchmark](AI_DISCOVERY_BENCHMARK.md). Mantener las corridas generativas manuales, sin APIs ni datos privados. Conservar el CNAME emitido por Bing y el TXT de Google. Las dos propiedades se pueden revisar desde la cuenta personal. [Panel de Bing](https://www.bing.com/webmasters/aiperformance?siteUrl=https://tomasgarbarino.com) · [Guía de verificación](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b).
