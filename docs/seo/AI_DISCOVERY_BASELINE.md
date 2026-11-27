# Línea base de descubrimiento · 27 de noviembre de 2026

Toma inicial con el dominio recién migrado, antes del despliegue del addendum. El [registro por consulta](ai-discovery/2026-11-27.json) documenta fuentes, casos no observados y atribuciones dudosas. Poner las tasas en contexto de su tamaño y de la disponibilidad de búsqueda mostrada.

| Superficie | Evidencia inicial |
| --- | --- |
| ChatGPT | 13 respuestas en sesiones temporales no personalizadas. Reconoció al profesional en 9 de 10 consultas de marca, identidad o verificación. Dos respuestas enlazaron el apex. Ninguna lo confirmó como fuente de una afirmación. El alias histórico todavía apareció. Las tres consultas de capacidad sin nombre no mencionaron al profesional. |
| Perplexity | Una consulta anónima con búsqueda. Distinguió al ingeniero y recurrió a LinkedIn. La lista mostró diez fuentes recuperadas y ningún enlace confirmado al apex. El acceso invitado solicitó iniciar sesión para continuar. |
| Google AI Mode | Una consulta nueva, sin sesión. Distingue al perfil de ingeniería entre varios resultados de nombre, sin confirmar inequívocamente el perfil enlazado en esta captura ni mostrar el apex. |
| Gemini Apps | Una consulta nueva, sin sesión. Reconoció rol y empresa y mostró el alias anterior. Usó descripciones comerciales anteriores y una asociación de equipo que requieren verificación individual. |
| Google AI Overviews | La búsqueda clásica cargó para la consulta en español. No se observó un módulo de respuesta generativa en esa muestra. |
| Copilot y Claude Web | Sin respuesta evaluable por autenticación. El acceso al panel de Bing se verificó por separado. |

Se observaron **dos enlaces al apex y ninguna cita verificable del apex** en las 16 respuestas completadas de estas cuatro superficies. En particular, una respuesta de ChatGPT dijo que carecía de recuperación directa del contenido del dominio nuevo. Los sondeos técnicos del sitio miden disponibilidad HTTP, sin visibilidad de las decisiones de recuperación del motor.

## Hallazgos de contenido

- LinkedIn, GitHub, Talently y la ficha pública de Flock aportaron señales de identidad. El buscador puede enumerar otros homónimos sin mezclar sus trayectorias. La grafía errónea aislada generó una pregunta aclaratoria.
- ChatGPT atribuyó formación o herramientas de RAG en varias respuestas. El corpus público revisado permite afirmar formación o trazabilidad, con alcance de implementación de RAG sin corroborar. También aparecieron proyectos de la división y métricas históricas autodeclaradas. No incorporarlos a la ficha de identidad.
- La consulta sobre proyectos mencionó Agora y Trainly, omitió Orquestador y JEV y dependió principalmente de perfiles externos. Priorizar vínculos profundos a evidencias propias para mejorar recuperación y atribución.
- Bing Webmaster Tools verificó el dominio mediante CNAME y recibió el sitemap. Al revisar, el sitemap estaba en **Processing** y AI Performance mostraba **No data available**. [AI Performance](https://www.bing.com/webmasters/aiperformance?siteUrl=https://tomasgarbarino.com) · [Sitemaps](https://www.bing.com/webmasters/sitemaps?siteUrl=https%3A%2F%2Ftomasgarbarino.com).
- La propiedad de Google estaba procesando datos y todavía carecía de un informe generativo con métricas observables. [Rendimiento de Google](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Atomasgarbarino.com).

Repetir esta matriz en los controles de [30, 60 y 90 días](SEO_STRATEGY.md). Reportar clics, menciones, enlaces y citas por separado.
