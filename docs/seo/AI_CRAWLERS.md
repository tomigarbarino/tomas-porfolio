# Acceso de rastreadores y recuperación a pedido

| Agente | Función documentada | Contrato del sitio |
| --- | --- | --- |
| Googlebot | Rastreo de Search y sus funciones generativas | Permitido |
| bingbot (Bingbot) | Rastreo de Bing | Permitido |
| OAI-SearchBot | Descubrimiento para ChatGPT Search | Permitido |
| ChatGPT-User | Recuperación por acción del usuario. Las reglas de robots pueden no aplicar a estas acciones. | HTTP público |
| PerplexityBot | Búsqueda de Perplexity | Permitido |
| Perplexity-User | Recuperación por acción del usuario | HTTP público |
| Claude-SearchBot | Descubrimiento para búsqueda de Claude | Permitido |
| Claude-User | Recuperación por acción del usuario | Permitido |
| GPTBot y ClaudeBot | Rastreadores de entrenamiento con reglas propias | Disallow en todo el host |
| Google-Extended | Token de uso, sin UA de rastreo independiente. Afecta entrenamiento y grounding de productos cubiertos, incluyendo Gemini Apps. | Política previa conservada |
| GoogleOther | Rastreador no dedicado a Search | Política previa conservada |

Fuentes oficiales: [Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), [Bing](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0), [OpenAI](https://developers.openai.com/api/docs/bots), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

## Infraestructura y verificación

- En el proyecto personal, Vercel CLI informó cero reglas personalizadas y cero reglas de IP blocking. La API de estado devolvió cero anomalías activas en la consulta. Deployment Protection del apex no exigió sesión. Los aliases internos de despliegue conservan `X-Robots-Tag: noindex` y los dos hosts públicos anteriores redirigen al apex. El listado de bypass del plan Hobby no estuvo disponible.
- Correr `python scripts/verify-portfolio-routes.py --base-url https://tomasgarbarino.com --crawler-audit`. Comprueba sitemap, robots, canonical, redirecciones, HTML inicial y 40 respuestas con identificadores de ocho agentes sobre home, perfil, JEV, robots y sitemap. Las etiquetas HTTP simuladas no reproducen IPs reales ni prueban que una plataforma haya rastreado o indexado.
- Las rutas de casos envían el texto en los fragmentos HTML de React. Su pantalla de carga incluye una regla `noscript` para mostrar esos fragmentos y ocultar el indicador de carga cuando el navegador no ejecuta JavaScript. La transición normal sigue dentro del flujo de Next.js.
- La señal de entrenamiento depende de que el proveedor la respete. No revoca datos recogidos previamente ni reemplaza controles de acceso. Conservar WAF y mitigaciones. Si una IP verificada recibe bloqueos, cotejar eventos de firewall con los rangos oficiales y limitar cualquier excepción al alcance afectado.
- Confirmar periódicamente Googlebot real con Crawl Stats si hay datos, Bingbot con Webmaster Tools y, si Vercel aporta eventos suficientes, los demás con agente e IP verificados. La evidencia disponible de una respuesta generativa se registra en el benchmark con fecha y fuentes.
