# CLAUDE.md — Portafolio de Rodrigo Mendoza Cortés

Contexto para retomar el trabajo en cualquier computadora o sesión (Claude Code, Cowork o humano). Léelo completo antes de tocar algo.

## Objetivo
Sitio personal publicado con GitHub Pages en https://rmendoza-code.github.io — posiciona a Rodrigo como **Agentic AI & Data Engineer** para vacantes de *Generative / Agentic AI Engineer* (LLMs, RAG, tool calling, MCP, guardrails, human-in-the-loop, integraciones, IA en producción). El CV en PDF enlaza directamente a secciones del sitio.

## Reglas de contenido (no negociables)
- **No inventar.** Solo hechos que Rodrigo haya dicho, que estén en su CV o en sus archivos. Si falta un dato, preguntar o marcarlo como pendiente.
- **Recreaciones, no datos reales.** Toda pantalla con cifras de CIMMYT u otros clientes es recreación con datos de muestra y debe decirlo en la propia pantalla.
- **Nada sensible en el repo (es público):** credenciales, IDs de hojas, webhooks, endpoints, correos de terceros. Las exportaciones de `lab/` se sanean con `tools/lab/sanitize.py` y se revisan con grep antes de publicar.
- **Honestidad en la matriz de capacidades:** ✓ solo con evidencia enlazada; ◐ para lo que está en construcción.
- Correo público: `rdgo.mendoza@gmail.com` (se arma en runtime con JS contra bots). LinkedIn `/in/rodrigomzc`.

## Estructura
| Ruta | Qué es |
|---|---|
| `index.html` | Landing (la sección `#dashboards` es un archivero: carpetas apiladas con título; al pasar el cursor se asoman los documentos y el clic abre el caso): hero oscuro con video del avatar que avanza/retrocede con el mouse (`assets/site/video/hero-wave.mp4`, póster `img/hero-poster.webp`), texto con efecto máquina de escribir y píldoras; perfil + métricas, servicios, **AI Lab** (`#ai-lab`, 8 ventanas; las dos primeras, `#lab-bi-agents` (01) y `#lab-harness` (02), son sistemas multiagente de su trabajo actual mostrados anonimizados), matriz **capacidades → evidencia** (`#capacidades`), **diplomado Tec** (`#diplomado`, `#tsp`), **Datos & BI** (`#dashboards`), trayectoria, stack, FAQ, contacto |
| `assets/site/styles.css`, `main.js` | Estilos y lógica del landing. **Textos en inglés en el objeto `EN` de `main.js`** (misma clave que `data-i18n`); el español vive en el HTML |
| `assets/site/case.css` | Estilos compartidos de las páginas de caso |
| `assets/site/scenes/` | Pestaña **"En acción"** (primera, por defecto) de `#lab-bi-agents` (`bi-office`), `#lab-harness` (`harness-rpg`) y `#lab-hotel` (`hotel-lobby`), como **carrusel por pasos** estilo hero de figuras: motor único `carousel.js` + `carousel.css` (IIFE sobre `.scene[data-scene]`, solo escribe atributos `data-step/tone/pos/pose/obj`; fondo = color del actor activo con paleta del sitio, grano, texto fantasma con el rol, flechas, pausa y autoplay por `data-dur`; reduced-motion = paso 1 + lista) y `<id>.css` mínimo con props propios. El fragmento `.html` (pegado en `index.html`) y el `.en.json` (ya en `EN` de `main.js`) viven en `tools/scenes/`. Cada figura lleva `data-actor` + `<img data-sprite hidden>` |
| `tools/scenes/` | `CAROUSEL.md` (diseño vigente del carrusel; manda sobre `PLAN.md` y `ROBOT.md` en escenario y coreografía), `PLAN.md` (storyboards y respaldo de cada paso), `ROBOT.md` (diseño del robot), `preview-*.html` (previews locales con `<base href="../../">`, requieren `tools/serve.py`) y `saber-mas.json` (fuente del diálogo "Saber más", ya integrado en `index.html`) |
| `assets/site/fonts/`, `img/` | Fuentes autoalojadas (Archivo, JetBrains Mono) e imágenes (figuras 3D en WebP) |
| `dashboards/procurement-analytics.html` | Caso completo PR→PO con dashboard interactivo |
| `dashboards/financial-execution.html` | Caso "Presupuesto vs gasto real" (dashboard Budget vs Expenses, anonimizado) con recreación interactiva |
| `dashboards/portfolio-overview.html` | Caso "Portafolio de proyectos" (reporte que reemplaza la PPT mensual de un portafolio regional, anonimizado) |
| `dashboards/cloud-billing.html` | Caso "Consumo cloud" (dashboard de consumo Azure, anonimizado, recursos con nombres genéricos) |
| `dashboards/training-app.html` | Caso Training App (anonimizado el 2026-10-18) |
| `dashboards/rams-mantenimiento.html` | Página "en construcción" con vista previa |
| `assets/site/db.css` | Estilos compartidos de las recreaciones interactivas (KPIs, barras de ejecución, tablas) |
| `assets/i18n.js` + `I18N.register({...})` | Motor ES⇄EN de las páginas de `dashboards/` (traduce nodos de texto exactos) |
| `lab/` | Exportaciones saneadas de agentes (Dify, n8n + MCP, Langflow RAG, Make) y proyecto TSP en Python, cada una con README |
| `CV_Rodrigo_Mendoza_Cortes.pdf` | CV publicado (se genera desde `tools/cv/cv.html`) |
| `assets/site/video/` | Video del hero (2560×1440, ~3 MB): Higgsfield Kling 3.0 std con cuadro inicial/final = `hero.webp`/`wave.webp` sobre degradado azul noche → cobalto, escalado a 2K y recodificado con keyframe cada 4 cuadros para el scrub. Receta en `tools/hero-video/` |
| `tools/` | Fuentes de trabajo: servidor local con Range (`serve.py`), receta del video del hero (`hero-video/`), CV en HTML, imagen OG, saneador de `lab/`, originales de las figuras 3D y hoja de personaje |

## Sistema de diseño
- Colores: fondo `#E8E8E8`, tinta `#111214`, cobalto `#3B4FE0` (acento en claro), lima `#B8E08C` (acento en oscuro). Hero: azul noche `#121C5C` → cobalto (tokens `--hero-*` en `styles.css`); si cambias el fondo hay que regenerar el video.
- Tipografía del sitio: **Archivo** (variable, condensada 62% en títulos) + **JetBrains Mono** (etiquetas).
- Tipografía del CV: **DM Sans** + **Fira Code** (la del CV original de Rodrigo). CV sobrio, una columna, amigable con ATS: no subir el `letter-spacing` de los títulos (rompe la extracción de texto).
- Figuras 3D: personaje de `tools/assets/hoja-de-personaje.png`, fondo transparente, generadas en Higgsfield (gpt_image_2_5). Receta: mismo personaje, camisa blanca, pantalón negro, reloj con correa cobalto.
- CSP estricta en `index.html`: solo `'self'`, `data:` para imágenes y `frame-src https://udify.app` (demo en vivo del agente del hotel). Si agregas otro iframe o host, actualiza la CSP.

## Flujo de trabajo
1. Editar HTML/CSS/JS directamente (sitio estático, sin build). Si cambias un CSS o JS, sube el `?v=AAAAMMDD` de sus enlaces en `index.html` y `dashboards/*.html` para que el navegador no use la versión en caché.
2. Probar en local: `python tools/serve.py` → http://127.0.0.1:8000 (`http.server` no soporta Range y el video del hero no hace scrub) (revisa ES y EN, escritorio y móvil).
3. Verificar enlaces y anclas antes de publicar (todas las anclas que usa el CV: `ai-lab, capacidades, lab-hotel, lab-mcp, lab-rag, lab-fabric, lab-auto, lab-langgraph, tsp, dashboards`; además `lab-harness` y `lab-bi-agents` cuando se agreguen al CV). Si agregas una página pública en `dashboards/`, súmala a `sitemap.xml`.
4. Regenerar derivados si cambió su fuente: `node tools/render.js cv` y `node tools/render.js og` (requiere Playwright).
5. `git add -A && git commit && git push origin main` → GitHub Pages publica en 1–2 min.

## Estado al 2026-10-23
- Publicado: v2 (rediseño), v3 (AI Lab + matriz + diplomado), v4 (dashboards rediseñados), CVs, casos Cloud billing y Training App, `CLAUDE.md` + `tools/`.
- Publicado: **hero v5** — video del avatar en 2K sobre azul noche → cobalto, controlado por el mouse (scrub) y reproducido una vez en móvil, con máquina de escribir y píldoras. Rodrigo lo aprobó.
- Hero revisado por Rodrigo en su celular el 2026-10-12: se ve bien.
- 2026-10-16: AI Lab con dos ventanas nuevas: harness multiagente de incidentes de datos (piloto de 2 días: arquitectura, 5 resultados con tiempo y costo, guardrails) y equipo de agentes que construye dashboards (equipo y etapas G0–G8). **Regla de Rodrigo: todo lo de su trabajo actual va anonimizado, solo resultados y diagramas;** sin nombres de workspaces, modelos, asuntos de correo ni cifras de la organización. Matriz: guardrails/HITL pasa a ✓ y se agrega la fila "Evaluación de agentes (evals) y control de costo" (◐).
- 2026-10-18: dashboards anonimizados (presupuesto vs gasto real, portafolio de proyectos, consumo cloud y Training App); `#dashboards` pasa a archivero de expedientes; versiones `?v=` en CSS/JS.
- 2026-10-23: `sitemap.xml` con todas las páginas públicas de `dashboards/` (RAMS queda fuera por `noindex`); las imágenes de `index.html` llevan `width`/`height` y `img{height:auto}` para evitar saltos de layout.
- Postulación en curso: vacante *Generative / Agentic AI Engineer* (datos de la reclutadora fuera del repo). Correo redactado; enviar con el CV adjunto. **El PDF del CV es del 2026-09-29 y aún no incluye los sistemas multiagente.**
- 2026-10-23: AI Lab con pestaña **"En acción"** (escenas animadas, sin datos reales) en bi-agents, harness y hotel; botón **"Saber más"** en las 8 ventanas (un solo `<dialog id="lab-more">`, contenido en `<template data-more="<id>">` dentro de `#ai-lab`, inglés en `EN`); reorden: `#lab-bi-agents` es 01 (sin flip) y `#lab-harness` 02 (con `lab--flip`), ids intactos.

- 2026-10-23: las escenas de "En acción" pasan a **carrusel por pasos** estilo hero de figuras (robots XL, fondo por actor con la paleta del sitio, texto fantasma con el rol, flechas y autoplay); pasos, roles y subtítulos sin cambios. Versión de CSS/JS de escenas: `?v=20261026`.
- 2026-10-23: escenas como **carrusel por pasos** (estilo hero de figuras: fondo por agente, grano, rol en letras gigantes, flechas) con motor `assets/site/scenes/carousel.js/.css`. Los agentes son **personajes chibi** (cada uno una persona distinta) en `assets/site/img/agents/*.webp` (800×1200, alfa), generados con la CLI de Higgsfield (`gpt_image_2_5`, xhigh, 2K, 9:16, fondo transparente; el MCP está bloqueado por política) y recortados/encuadrados en 2:3; se conectan con `src` en `<img data-sprite>` y el SVG solo conserva marcas ✓/✕ y fichas (`.actor--sprite`). Plan del límite: 4 trabajos simultáneos.

## Pendientes / siguientes pasos
1. **Proyecto insignia:** portar el concierge del hotel a Python + LangGraph (RAG con base vectorial, guardrails, validación de RFC, `interrupt()` para aprobación humana, evaluación, demo pública). Al terminar, actualizar `#lab-langgraph`, la matriz (◐ → ✓) y el CV.
2. Confirmar estado de módulos 5–6 del diplomado (hoy marcados "En curso").
3. Completar el caso RAMS (hoy "en construcción"). Los casos de dashboards de CIMMYT van anonimizados: sin logo, colores de marca, nombres de unidades, personas, recursos, workspaces ni cifras reales; las recreaciones usan datos inventados.
4. Decidir si se nombra a CIMMYT en el landing: hoy aparece en la matriz (evidencia "Fabric data agents · CIMMYT"), la trayectoria y el FAQ; las páginas de caso ya no lo nombran.
5. Limitar gasto de OpenAI del agente público de Dify.
6. **Ahorro estimado** de los dos sistemas multiagente: falta el punto de partida de Rodrigo (horas manuales por caso, casos al mes, horas del Excel mensual). Fórmula: (horas manuales − horas de revisión) × casos/mes × costo/hora − costo de agentes. No publicar cifras de ahorro sin ese dato.
7. Correr los 3 jueces de evals del harness (USD 4–12 equivalentes) y, con resultados, actualizar la ventana `#lab-harness`.
8. Agregar los dos sistemas multiagente al CV (`tools/cv/cv.html`) con enlaces a `#lab-harness` y `#lab-bi-agents`.
9. Seguridad local (fuera del repo): en `Downloads\Datos_y_codigo` había una llave de cuenta de servicio de Google Cloud y un token tipo AstraDB en texto plano → revocar y borrar.
10. Personajes de las escenas: hechos el 2026-10-23 (17 chibis en `assets/site/img/agents/`, ver Estado). Si se agrega un agente, generarlo igual y conectarlo con el `src` de su `<img data-sprite>`.

## Convenciones de git
- Rama `main`, mensajes en español describiendo el cambio.
- Nunca subir `.bundle`, zips ni archivos de `Downloads`.
