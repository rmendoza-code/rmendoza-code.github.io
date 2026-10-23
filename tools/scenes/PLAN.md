> Superseded en escenario/coreografía por `CAROUSEL.md` (2026-10-26); los hechos y el diseño del robot siguen vigentes.

# PLAN — Pestaña "En acción" (escenas animadas) para el AI Lab

Plan de punta a punta para tres escenas animadas (`bi-office`, `harness-rpg`, `hotel-lobby`) que se agregan como pestaña por defecto a las ventanas `#lab-bi-agents`, `#lab-harness` y `#lab-hotel` de `index.html`. Lo escribió el planificador (modelo grande); lo ejecutan **constructores con modelos económicos**, uno por escena, en paralelo y sin tocar archivos ajenos. El orquestador integra al final (sección 3).

Regla cero del sitio: **no inventar**. Cada rol, paso, herramienta y guardrail que aparece en una escena está citado aquí con su origen (`index.html` línea aprox. o `lab/*/README.md`). Si un constructor cree que falta algo para que la escena "se vea completa", no lo agrega: lo deja fuera. Sin cifras, costos, tiempos, nombres de organización, workspaces, modelos de IA ni correos.

---

## 0. Reparto del trabajo

| Quién | Modelo | Hace | Archivos que crea (solo estos) |
|---|---|---|---|
| Constructor A | económico | escena `bi-office` | `assets/site/scenes/bi-office.{css,js,html,en.json}`, `tools/scenes/preview-bi-office.html` |
| Constructor B | económico | escena `harness-rpg` | `assets/site/scenes/harness-rpg.{css,js,html,en.json}`, `tools/scenes/preview-harness-rpg.html` |
| Constructor C | económico | escena `hotel-lobby` | `assets/site/scenes/hotel-lobby.{css,js,html,en.json}`, `tools/scenes/preview-hotel-lobby.html` |
| Orquestador | — | integración en `index.html`, `main.js`, `styles.css`, `CLAUDE.md`; verificación; commit | sección 3 |

Los constructores **no editan** `index.html`, `styles.css`, `main.js` ni `CLAUDE.md`. Sus fragmentos deben funcionar al pegarse tal cual.

Un constructor que no pueda ver imágenes trabaja igual: todo lo visual está especificado en coordenadas y colores; la verificación visual la hace el orquestador con `tools/serve.py` y el preview.

---

## 1. Lenguaje visual común (las 3 escenas)

### 1.1 Paleta (solo tokens del sitio + derivados fijos)

| Uso | Valor | Nota |
|---|---|---|
| Fondo de la escena (pared/cielo) | `#16171A` | mismo que `.win__body`, así el letterbox no se nota |
| Piso / suelo | `#1F2024` | rejilla isométrica con líneas `rgba(237,237,237,.06)` |
| Muebles, cuerpo de objetos | `#2A2B30` relleno · `rgba(237,237,237,.22)` contorno | igual que `.diag__n rect` |
| Pantallas, luces de equipo | `var(--accent)` `#3B4FE0` | con brillo interior `rgba(59,79,224,.35)` |
| Humano, aprobaciones, "ok" | `var(--lime)` `#B8E08C` | mismo código de color que `.diag__n--hitl` |
| Rechazos, correo malicioso, errores | `#FF7864` relleno `#2B1D1D` | igual que `.diag__n--err` |
| Texto principal | `var(--d-text)` `#EDEDED` | |
| Texto secundario / etiquetas | `var(--d-muted)` `#9FA1A6` | |
| Contornos de personajes | `#0E0F11` | 1.5 unidades en el viewBox 48×72 |
| Piel | `#E9C4A2` | única para todos los personajes dibujados |
| Camisa | `#EDEDED` | pantalón `#3A3B40` · zapatos `#111214` con filo `rgba(237,237,237,.3)` |

Halo del actor activo: anillo `2px` sólido `var(--lime)` + relleno `rgba(184,224,140,.16)` detrás del personaje (un `<circle>`/`<ellipse>` en la base, no `box-shadow` ni `filter`). Para el orquestador/comandante/recepcionista el halo es cobalto (`var(--accent)` / `rgba(59,79,224,.25)`), para que "quien reparte" se distinga de "quien ejecuta". Rodrigo siempre lima.

Los actores **no activos** bajan a `opacity:.55`. Nunca más de un actor con `opacity` en transición al mismo tiempo (se conmuta uno al entrar y uno al salir).

### 1.2 Cámara y área

- Cámara 2.5D fija: vista frontal elevada ("tres cuartos"), sin zoom, sin parallax, sin movimiento de cámara. El piso se dibuja como un paralelogramo con rejilla; los muebles son cajas con cara frontal + tapa más clara (`#34353B`). Suficiente para leerse como isométrico sin matemáticas de proyección.
- Escenario `viewBox="0 0 640 400"` (16:10), `preserveAspectRatio="xMidYMid meet"`.
- El `.scene` llena `.win__body` igual que otros paneles: el panel `data-panel="scene"` lleva `padding:0; overflow:hidden`.
- Composición: 4–6 actores en pantalla, el activo más contrastado; objetos-herramienta como props etiquetados.
- Texto dentro del SVG: **ninguno** salvo rótulos de props de 1–2 palabras (p. ej. `memory.md`, `PBIR · TMDL`, `G0…G8`). Etiquetas de rol y subtítulos en HTML.

### 1.3 Anatomía de personajes (SVG propio, viewBox `0 0 48 72`)

Todos los personajes dibujados comparten esta plantilla (las medidas son unidades del viewBox):

```
sombra       <ellipse cx=24 cy=69 rx=14 ry=3 fill=#000 opacity=.35>
halo (base)  <ellipse class="actor__halo" cx=24 cy=69 rx=18 ry=5>   (oculto salvo activo)
piernas      2 × <rect x=15|26 y=48 w=7 h=16 rx=3 fill=#3A3B40>
zapatos      2 × <rect x=14|25 y=62 w=9 h=5 rx=2 fill=#111214>
torso        <rect x=12 y=26 w=24 h=24 rx=7 fill=#EDEDED>
brazos       2 × <rect x=6|36 y=28 w=6 h=18 rx=3 fill=#EDEDED>  (el brazo derecho es el que "actúa": rota desde su hombro)
cuello       <rect x=20 y=21 w=8 h=6 fill=#E9C4A2>
cabeza       <circle cx=24 cy=12 r=10 fill=#E9C4A2>
cabello      <path> simple (casquete) fill=#111214 — varía por rol (ver abajo)
ojos         2 × <circle r=1.2 fill=#0E0F11> en (20,13) y (28,13)
contorno     stroke=#0E0F11 stroke-width=1.5 en torso, piernas, cabeza; stroke-linejoin=round
```

Distintivo de **agentes de IA** (todos menos Rodrigo y el huésped): visor delgado cobalto sobre los ojos `<rect x=14 y=9 w=20 h=5 rx=2.5 fill=#3B4FE0>` con una chispa lima `<rect x=16 y=10.5 w=5 h=2 rx=1 fill=#B8E08C>`. Los humanos no llevan visor.

Rasgo por rol: **un** accesorio en el color o forma indicada (sección 2). Nada más: sin logos, sin texto en la ropa.

Grosores: contorno 1.5 en el viewBox 48×72 (≈1 px en móvil, ≈1.8 px en escritorio). Props y muebles del escenario: contorno 1.25 en el viewBox 640×400. `shape-rendering` por defecto (no `crispEdges`): queda nítido en retina porque es vectorial.

**Rodrigo** no se dibuja: es `<img src="assets/site/img/wave.webp" width="900" height="1319" alt="">` (escena bi-office y harness-rpg, saludando) o `about.webp` (`800×1102`, hotel-lobby, de pie en la gerencia). Las rutas son relativas a `index.html`; en el preview se corrigen con `<base href="../../">`. Etiqueta `Rodrigo` siempre visible debajo; halo lima en su base cuando actúa. Tamaño: misma altura visual que los demás actores (ver 1.5).

### 1.4 Contenedor de actor (contrato HTML)

```html
<figure class="actor actor--rodrigo" data-actor="rodrigo" style="--x:12%;--y:62%">
  <img data-sprite hidden alt="" width="48" height="72">       <!-- futuro sprite de Higgsfield; hoy vacío -->
  <svg class="actor__fig" viewBox="0 0 48 72" aria-hidden="true">…</svg>   <!-- o <img class="actor__fig" src="assets/site/img/wave.webp"> en el caso de Rodrigo -->
  <figcaption class="actor__tag mono" data-i18n="sbA_rodrigo">Rodrigo</figcaption>
</figure>
```

- `--x`/`--y` = posición del **punto entre los pies** en % del escenario. CSS: `.actor{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-100%);width:var(--aw)}`.
- Sustitución futura: si `[data-sprite]` tiene `src`, JS quita `hidden` al `<img>` y oculta `.actor__fig`. Nada más cambia (misma caja, misma etiqueta). Los constructores implementan ese `if` (3 líneas).
- Los actores van **en HTML encima del SVG del escenario**, no dentro del SVG, para que la etiqueta sea texto HTML y el sprite sea un `<img>` normal.

### 1.5 Tamaños y comportamiento a 360 px

- `.scene__stage{position:relative;width:100%;aspect-ratio:16/10;max-height:100%;margin:0 auto;container-type:size;overflow:hidden}`; el SVG del escenario ocupa `inset:0`.
- Ancho de actor `--aw: 9cqw` (≈32 px a 360 px de ancho; ≈56 px en escritorio). Altura resulta del viewBox (1.5 × ancho). Rodrigo (imagen) usa `width:8.5cqw` para igualar altura visual.
- Etiqueta de rol: `font-family:var(--mono);font-size:clamp(9px,1.8cqw,11px);text-transform:uppercase;letter-spacing:.02em;color:var(--d-muted);white-space:nowrap;text-align:center;margin-top:2px`. El actor activo pone la etiqueta en `var(--d-text)`.
- Movimiento de props con `transform:translate(Xcqw, Ycqh)`; nunca `left/top/width/height`. `@supports not (width:1cqw)`: los props no se desplazan, solo aparecen/desaparecen (opacity) — la escena sigue siendo legible.
- Escritorio: `.win__body` mide `clamp(340px,30vw,420px)` de alto; `.scene` es `display:grid;grid-template-rows:1fr auto;height:100%`. Fila 1: `.scene__stage` centrado (letterbox lateral del color de fondo, invisible). Fila 2: `.scene__bar`.
- Móvil (`max-width:760px`): `.win__body` pasa a `height:auto;min-height:380px` y `.win__panel` a `position:relative`; el grid se mantiene, el escenario queda 360×225 y la barra debajo. **Sin scroll horizontal**: la regla del sitio `.win__panel{overflow-x:auto}` para móvil se anula con `.win__panel[data-panel="scene"]{overflow:hidden}` (lo mete el orquestador en `styles.css`, los constructores lo ponen también bajo `.scene` por si acaso: `.scene{max-width:100%;overflow:hidden}`).

### 1.6 Barra de subtítulo y controles (HTML, fuera del SVG)

```html
<div class="scene__bar">
  <button type="button" class="scene__play" data-play aria-pressed="false">
    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14">…pausa/play…</svg>
    <span data-play-label>Pausar</span>
  </button>
  <p class="scene__cap" data-cap aria-live="polite"></p>
  <span class="scene__note mono" data-i18n="sbNote">Ilustración del flujo · sin datos reales</span>
</div>
<ol class="scene__steps" data-steps hidden>
  <li data-dur="2.4" data-i18n="sbS1">Rodrigo aprueba el plan (G0)</li>
  …
</ol>
```

- Subtítulo: `font-family:var(--sans);font-size:clamp(14px,1.3vw,16px);line-height:1.3;color:var(--d-text);min-height:2.6em` (dos líneas sin saltos de layout). Se actualiza **solo al cambiar de paso** (un `textContent=`), nunca por fotograma.
- Botón: `min-width:44px;min-height:36px;border-radius:999px;border:1px solid rgba(237,237,237,.2);color:var(--d-text);font-family:var(--mono);font-size:11px;text-transform:uppercase;padding:0 12px;display:inline-flex;gap:8px;align-items:center`. Es **el primer elemento enfocable** de la escena (va antes del escenario en el DOM: ponerlo primero dentro de `.scene` y colocarlo visualmente en la barra con `grid-area`/`order`, o dejar la barra arriba del escenario — decisión del constructor, pero el orden de foco debe empezar por el botón). `aria-pressed="true"` cuando está pausado; el texto alterna Pausar/Reproducir (ES) · Pause/Play (EN) desde el mapa propio del JS. `:focus-visible` ya lo cubre el sitio (contorno cobalto); en panel oscuro se añade `outline-color:var(--lime)`.
- Nota "Ilustración del flujo · sin datos reales": `font-size:10px;color:var(--d-muted)`; en móvil se oculta la nota si no cabe (`@media (max-width:420px){.scene__note{display:none}}`) pero **la lista de pasos** de reduced-motion sí incluye la frase.
- Lista `.scene__steps`: oculta (`hidden`) en modo animado; visible en modo estático (1.8). Es la fuente de los subtítulos (ver 1.9).

### 1.7 Ritmo, easing y cómo anima el CSS

- Bucle total **14–20 s**; 8–10 pasos de 1.8–2.6 s (tiempos exactos en la sección 2). Primer paso ya en acción desde el fotograma 0 (sin intro). El último paso deja el estado final visible; al reiniciar, los objetos del final se desvanecen (200 ms) y arranca el paso 1: el bucle cierra donde empieza.
- Micro-transiciones (todas en `transform`/`opacity`): entrar `280ms cubic-bezier(.16,1,.3,1)` (= `var(--ease-out)` del sitio), salir `200ms cubic-bezier(.4,0,1,1)`. Desplazamiento de un prop (tarjeta, sobre, documento): `400ms var(--ease-out)`. Nada ≥ 500 ms. Nada parpadea; nada cambia de color de golpe (los cambios de color van por `opacity` entre dos capas).
- Mecanismo: el JS solo escribe `data-step="N"` en `.scene`. El CSS decide todo con selectores `.scene--<id>[data-step="N"] …`. Se recomienda definir por paso: quién es `.is-active` (vía selector de atributo, no clase), qué prop está `visible`, qué prop está desplazado. Ejemplo:

```css
.scene--bi-office [data-actor]{opacity:.55;transition:opacity .2s cubic-bezier(.4,0,1,1)}
.scene--bi-office[data-step="3"] [data-actor="analyst"]{opacity:1;transition:opacity .28s var(--ease-out)}
.scene--bi-office[data-step="3"] [data-actor="analyst"] .actor__halo{opacity:1}
.scene--bi-office [data-prop="card-analyst"]{opacity:0;transform:translate(0,0);transition:opacity .2s,transform .4s var(--ease-out)}
.scene--bi-office[data-step="2"] [data-prop="card-analyst"]{opacity:1;transform:translate(18cqw,-9cqh)}
```

- Un solo gesto por paso: un actor activo (o un grupo declarado como gesto único, ver harness paso 4) y a lo sumo dos props cambiando. Keyframes CSS solo para gestos cortos (brazo que teclea, sello que baja): duración ≤ 400 ms, `animation-iteration-count` finita (máx. 3), y siempre con `animation-play-state:paused` cuando `.scene[data-paused]`.
- `will-change`: no usar.

### 1.8 Reduced motion y estados

- `matchMedia('(prefers-reduced-motion: reduce)')` → la escena **no arranca sola**: se fija `data-step` al último paso (estado final: dashboard publicado / correo aplicado / factura en curso), se añade `data-static` a `.scene`, se muestra la lista `.scene__steps` (quitar `hidden`) en la barra con scroll propio (`max-height:40%` del panel en escritorio; en móvil altura natural) y el botón dice Reproducir. Si la persona pulsa Reproducir, el bucle corre normalmente (consentimiento explícito) con las transiciones reducidas que ya impone `styles.css` (`.01ms`), y la lista se queda visible.
- Estados del contenedor: `data-step` (0..N), `data-paused` (presente = detenido por botón/viewport/pestaña oculta), `data-static` (reduced motion). `data-paused` también activa `animation-play-state:paused` en descendientes.
- Pausa en `:hover`/`:focus-within`: **no** (la escena es corta y se quiere ver entera; el botón basta). Sí se pausa fuera del viewport y con pestaña/panel oculto.

### 1.9 Contrato del JS (`assets/site/scenes/<id>.js`)

- IIFE, `'use strict'`, sin globals, sin dependencias, **< 15 KB** sin minificar. Se autoinicializa al cargar (`defer`) sobre `document.querySelectorAll('.scene[data-scene="<id>"]')`; si no existe, no hace nada.
- Lee los pasos de `.scene__steps li`: cantidad = N, duración = `data-dur` (segundos, decimal), texto = `textContent` del `li`. Los `li` llevan `data-i18n`, así que **`main.js` ya los traduce** al cambiar idioma; el JS solo vuelve a copiar el texto del paso actual al subtítulo.
- Mapa propio ES/EN únicamente para lo que el JS escribe él mismo: `{es:{play:'Reproducir',pause:'Pausar',lblPlay:'Reproducir la animación',lblPause:'Pausar la animación'},en:{play:'Play',pause:'Pause',lblPlay:'Play the animation',lblPause:'Pause the animation'}}`; idioma = `document.documentElement.lang` (prefijo `en` → EN, cualquier otro → ES).
- `MutationObserver` sobre `document.documentElement` (`attributes:['lang']`) → actualizar subtítulo y etiqueta del botón **sin reiniciar** el bucle.
- Línea de tiempo única: `setTimeout` encadenado. `go(n)`: fija `data-step=n`, escribe subtítulo, programa `go(n+1 || 1)` con `dur*1000`. `pause()`: `clearTimeout`, pone `data-paused`. `resume()`: quita `data-paused` y vuelve a entrar al paso actual desde su inicio (`go(current)`), nunca a mitad de un gesto.
- Fuentes de pausa (comparten `pause()`/`resume()`): (a) `IntersectionObserver` con `threshold:.5` sobre `.scene` — un panel con `hidden` (display:none) reporta "no intersecta", así que esto cubre también la pestaña no seleccionada; (b) `document.visibilitychange`; (c) botón. El botón es "manual": si la persona pausó, la visibilidad no reanuda sola (flag `userPaused`).
- Primer arranque: al primer `isIntersecting` → `go(1)` (o modo estático si reduced motion).
- Sprite: para cada `[data-actor]`, si `img[data-sprite]` tiene `src`, `hidden=false` y `.actor__fig` recibe `hidden`.
- Sin `innerHTML`, sin `eval`, sin inline styles creados por JS salvo ninguno (todo por atributos `data-*`). Sin `console.log` en la entrega.

### 1.10 Contrato del fragmento HTML (`assets/site/scenes/<id>.html`)

- Raíz exacta: `<div class="win__panel" data-panel="scene">` … `</div>` (sin `hidden`: es la pestaña por defecto). Dentro, un único `<div class="scene scene--<id>" data-scene="<id>" data-step="0">`.
- Orden interno: `button.scene__play` (o la `.scene__bar` completa) → `.scene__stage` (`aria-hidden="true"`: el significado está en subtítulo y lista) → `ol.scene__steps`.
- Todo texto visible en español con `data-i18n="<prefijo><Clave>"`; claves solo `[A-Za-z0-9_]`; **sin colisiones** con las del sitio (ya existen p. ej. `tArch, tDemo, h1–h6, g0–g8, hc1–hc6, hr1t…`): por eso los prefijos `sb`, `sh`, `sl`.
- Sin `<script>`, sin `<style>`, sin `onclick`, sin URLs externas, sin fuentes. `style="--x:..;--y:.."` inline sí.
- Tamaño objetivo del fragmento: < 30 KB.
- `<id>.en.json`: objeto plano `{ "sbS1": "Rodrigo approves the plan (G0)", … }` con **todas** las claves del fragmento. El orquestador lo pega dentro del objeto `EN` de `main.js`.

### 1.11 Preview (`tools/scenes/preview-<id>.html`)

Página local mínima (sin CSP, sin hosts externos): `<base href="../../">`, carga `assets/site/styles.css`, `assets/site/scenes/<id>.css` y `<id>.js`; envuelve el fragmento en `<section class="lab-sec wrap"><article class="lab"><div class="win"><div class="win__bar">…</div><div class="win__body">FRAGMENTO</div></div></article></section>`; botones ES/EN que hacen `document.documentElement.lang='en'|'es'` y, para simular `main.js`, un script inline de 10 líneas que sustituye `[data-i18n]` con el JSON (fetch de `<id>.en.json` — requiere `python tools/serve.py`). Incluye un botón que fija el ancho del contenedor a 360 px. **Este inline script solo vive en el preview**, nunca en `index.html`.

---

## 2. Storyboards

Convenciones de las tablas: `t` = segundo de inicio dentro del bucle; `dur` en s; "Mueve" = el único gesto del paso; "Fuente" = de dónde sale el hecho. Posiciones `(x%, y%)` = punto entre los pies en el escenario 16:10. Todos los subtítulos ES caben en 8–12 palabras.

### 2.1 `bi-office` — #lab-bi-agents (prefijo `sb`) · 20.0 s · 10 pasos

**Ambiente:** oficina corporativa abierta y actual: piso con rejilla, al fondo una **sala de juntas de vidrio** (rectángulo con borde `rgba(237,237,237,.25)` y relleno `rgba(59,79,224,.06)`) arriba a la izquierda; a la derecha del fondo un **pizarrón** rotulado `memory.md` (prop `board`); en el centro un **kanban** de 9 columnas diminutas `G0…G8` (prop `kanban`, cada columna es un `<rect>` de 18×10 con rótulo mono 7 px — es el único texto SVG pequeño y es decorativo, los pasos se leen en el subtítulo); cuatro **escritorios abiertos** con monitor; a la derecha una **estación de build** (gabinete con dos pantallas, rótulo `PBIR · TMDL`); al frente derecha el **escritorio del revisor** con sello; al frente del todo una **pantalla grande** (prop `screen`) apagada hasta el final, donde aparece el dashboard publicado.

**Elenco**

| data-actor | Rol (etiqueta data-i18n) | Distintivo | Posición | Fuente |
|---|---|---|---|---|
| `rodrigo` | `sbA_rodrigo` "Rodrigo" | foto `wave.webp`, halo lima | sala de juntas (16%, 42%) | l.222 "Usuario · aprueba plan" |
| `orch` | `sbA_orch` "Orquestador" | visor + tablilla (clipboard) cobalto en la mano | centro (38%, 48%) | l.223 "Orquestador · plan · etapas" |
| `analyst` | `sbA_analyst` "Analista de datos" | visor + gafas redondas; monitor con 3 barras | escritorio 1 (30%, 70%) | l.224 "insights · KPIs" |
| `engineer` | `sbA_engineer` "Data engineer" | visor + audífonos; monitor con rejilla de tabla | escritorio 2 (44%, 70%) | l.225 "modelo · DAX · cuadre" |
| `ux` | `sbA_ux` "UX/UI" | visor + lápiz/tableta lima | escritorio 3 (58%, 70%) | l.226 "diseño · layout" |
| `doc` | `sbA_doc` "Documentador" | visor + libreta | escritorio 4 (72%, 70%) | l.227 "manual · diccionario" |
| `reviewer` | `sbA_reviewer` "Revisor" | visor + sello (prop con dos caras: ✕ rojo / ✓ lima) | escritorio frente derecha (84%, 58%) | l.229 "acepta / rechaza" |

Los Generadores **no son personaje**: son la estación de build `data-prop="build"` (l.228 "Generadores · PBIR · TMDL"). `memory.md` es el pizarrón `data-prop="board"` (l.231 "memory.md compartido · plan aprobado · un escritor por carpeta"). Power BI es la pantalla grande `data-prop="screen"` (l.230 "Power BI · PBIP").

**Pasos**

| # | t | dur | Activo | Mueve (único gesto) | Subtítulo ES (`sbS#`) | EN | Fuente |
|---|---|---|---|---|---|---|---|
| 1 | 0.0 | 2.4 | rodrigo | el documento `plan` (prop) sobre la mesa de juntas recibe una marca ✓ lima (opacity in); el pizarrón `board` muestra la línea "plan aprobado"; en el kanban se ilumina `G0` | El orquestador entrevista a Rodrigo, que revisa y aprueba el plan (G0) | Rodrigo is interviewed, reviews and approves the plan (G0) | l.236 "G0 · Entrevista y plan aprobado por el usuario"; l.253 "entrevista al usuario" |
| 2 | 2.4 | 2.0 | orch | cuatro tarjetas (props `card-analyst`, `card-engineer`, `card-ux`, `card-doc`) salen de la tablilla y se desplazan (400 ms, escalonadas 100 ms) a cada escritorio; kanban `G1`–`G2` iluminados | El orquestador reparte el trabajo por etapas | The orchestrator hands out the work by stage | l.223, l.253 "redacta un plan por etapas y reparte el trabajo" |
| 3 | 4.4 | 1.8 | analyst | su monitor enciende (opacity) con 3 barras; brazo teclea (keyframe 300 ms ×2); kanban `G3` | Analista de datos: insights y KPIs | Data analyst: insights and KPIs | l.224; l.239 "G3 · Insights: pregunta → métrica → visual" |
| 4 | 6.2 | 1.8 | engineer | monitor enciende con rejilla de tabla y una línea de "cuadre" ✓; brazo teclea; kanban `G1`,`G2` | Data engineer: modelo, DAX y cuadre contra la fuente | Data engineer: model, DAX and reconciliation against the source | l.225; l.237–238 |
| 5 | 8.0 | 1.8 | ux | monitor enciende con layout de 4 bloques; brazo con lápiz; kanban `G4` | UX/UI: diseño y layout revisados | UX/UI: reviewed design and layout | l.226; l.240 "G4 · Diseño revisado (contraste y vistas)" |
| 6 | 9.8 | 1.8 | doc | monitor con líneas de texto; libreta sube (translate -1cqh); kanban `G7` | Documentador: manual y diccionario de datos | Documenter: manual and data dictionary | l.227; l.243 |
| 7 | 11.6 | 2.0 | build (prop, halo cobalto en la estación) | las dos pantallas de la estación muestran una barra de progreso que se llena (transform scaleX 400 ms); sale un `paquete` (prop `pkg`, caja con rótulo PBIP) hacia el revisor; kanban `G5` | Los generadores construyen el reporte (PBIR · TMDL) | The generators build the report (PBIR · TMDL) | l.228; l.241 "G5 · Construcción con generadores y validación"; l.254 "los generadores son la fuente de verdad" |
| 8 | 13.6 | 2.0 | reviewer | sello baja (keyframe 300 ms) y deja marca ✕ roja sobre `pkg`; `pkg` regresa (translate) hacia la estación `build` | El revisor rechaza la entrega y la devuelve | The reviewer rejects the delivery and sends it back | l.229 "acepta / rechaza"; l.253 "un revisor acepta o rechaza cada entrega" |
| 9 | 15.6 | 2.0 | reviewer | la estación vuelve a emitir `pkg` (progreso corto 300 ms); sello baja y deja ✓ lima; kanban `G6` | Corrección, QA y el revisor acepta | Fix, QA and the reviewer accepts | l.229; l.242 "G6 · QA" |
| 10 | 17.6 | 2.4 | screen (prop; Rodrigo también `opacity:1` sin halo) | la pantalla grande enciende con un dashboard esquemático (3 tarjetas + 1 barra + 1 línea, solo formas, sin números); kanban `G8`; pizarrón muestra "validado en Power BI" | G8: etapa final, publicación en Power BI | G8: final stage, publication in Power BI | l.244 "G8 · Publicación"; l.230; l.254 "validado en Power BI" |

Cierre del bucle: al pasar de 10 → 1, `screen` se apaga y el kanban vuelve a `G0` (opacity 200 ms). Estado estático (reduced motion) = paso 10.

Textos de prop en SVG permitidos: `memory.md`, `plan aprobado` / `validado en Power BI` (dos capas, i18n no aplica dentro del SVG → usar **solo** `memory.md`, `PBIR · TMDL`, `PBIP`, `G0`…`G8` que son iguales en ambos idiomas; el estado del pizarrón se representa con una marca ✓ y no con texto).

### 2.2 `harness-rpg` — #lab-harness (prefijo `sh`) · 18.0 s · 8 pasos

**Ambiente:** laboratorio de operaciones estilo RPG/MOBA: suelo con rejilla hexagonal sutil, al fondo un **tablero de misiones** (prop `board`, panel con un gancho donde cuelgan los sobres), a la izquierda un **cofre/archivo** (prop `archive`), al centro una **mesa de mando** con mapa, a la derecha cuatro **estaciones** en diagonal (una por héroe) con un escudo translúcido (prop `shield`, arco cobalto con borde lima) que cubre a los cuatro; al frente derecha una **mesa de informe** (prop `report`, pergamino) y la **puerta** por donde llega Rodrigo. **HUD** abajo del escenario (dentro del SVG, pero rótulos de 1 palabra): seis casillas con icono y el código del guardrail tal cual: `read_only`, `scope`, `untrusted_input`, `no_send`, `privacy`, `budget` (l.192–197). Las casillas están en `opacity:.35` y se "activan" (opacity 1 + borde lima) en el paso indicado. Sin barras de vida, sin maná, sin niveles, sin números.

**Elenco**

| data-actor | Rol | Distintivo | Posición | Fuente |
|---|---|---|---|---|
| `triage` | `shA_triage` "Triage" | visor + capucha corta y lente (centinela); lleva lámpara/escáner | junto al tablero (18%, 52%) | l.166 "Triage · P1–P4" (no mostrar P1–P4: son cifras de clasificación; solo "clasifica") |
| `orch` | `shA_orch` "Orquestador" | visor + capa corta cobalto, bastón de mando; halo cobalto | mesa de mando (38%, 56%) | l.168 "Orquestador · plan" |
| `h_model` | `shA_model` "Modelo semántico" | visor + emblema de cubo (3 rombos) en el pecho | estación 1 (56%, 40%) | l.169 "Modelo semántico · DAX · refresh" |
| `h_pipe` | `shA_pipe` "Pipelines" | visor + emblema de tubería/eslabón | estación 2 (64%, 50%) | l.170 "Pipelines · jobs · fallos" |
| `h_code` | `shA_code` "Código" | visor + emblema `</>` | estación 3 (72%, 60%) | l.171 "Código · notebooks · SQL" |
| `h_lake` | `shA_lake` "Lakehouse" | visor + emblema de gota/ola | estación 4 (80%, 70%) | l.172 "Lakehouse · frescura · duplicados" |
| `rodrigo` | `shA_rodrigo` "Rodrigo" | `wave.webp`, halo lima | puerta frente derecha (90%, 88%); `opacity:.55` hasta el paso 8 | l.174 "Humano · revisa y aplica" |

**Pasos**

| # | t | dur | Activo | Mueve | Subtítulo ES (`shS#`) | EN | Fuente |
|---|---|---|---|---|---|---|---|
| 1 | 0.0 | 2.0 | board (prop) | un sobre (prop `mail`) baja (translate -6cqh → 0, 400 ms) hasta el gancho del tablero; icono de alerta lima parpadea **una vez** (no destellos repetidos) | Llega un correo o alerta: nueva misión | An email or alert arrives: new mission | l.165 "Correo o alerta"; l.207 |
| 2 | 2.0 | 2.5 | triage | el escáner barre el sobre (brazo rota 300 ms); un segundo sobre gris (prop `mail-junk`) se desplaza al cofre `archive` y desaparece; HUD `budget` se activa | Triage clasifica el correo; lo no relacionado se archiva | Triage classifies the email; unrelated mail is archived | l.166–167 "Triage" / "Archivar · no relacionado"; l.197 "el triage usa un modelo económico" (→ `budget`) |
| 3 | 4.5 | 2.0 | orch | el sobre viaja del tablero a la mesa de mando; sobre el mapa aparece un plan (4 marcas cobalto, una por estación, escalonadas 100 ms); HUD `scope` se activa | El orquestador arma el plan de investigación | The orchestrator draws up the investigation plan | l.168; l.207 "un orquestador arma un plan"; l.193 (`scope`) |
| 4 | 6.5 | 2.5 | h_model + h_pipe + h_code + h_lake (**gesto único de grupo**: se iluminan en cascada 0/120/240/360 ms, luego quietos) | cada estación enciende su pantalla; cuatro haces finos cobalto del bastón a cada estación (opacity) | Cuatro especialistas investigan en paralelo | Four specialists investigate in parallel | l.169–172; l.207 "lanza en paralelo cuatro especialistas" |
| 5 | 9.0 | 2.0 | shield (prop; héroes siguen en opacity 1 pero sin halo) | el escudo sube (translate 2cqh → 0, 400 ms) y queda visible; un icono de "escritura" (lápiz tachado) aparece y se desvanece sobre el escudo; HUD `read_only` se activa | Escudo de solo lectura: investigan, no ejecutan | Read-only shield: they investigate, they don't execute | l.175 "solo lectura · wrapper + hook"; l.192; l.208 "El agente propone y un humano corrige" |
| 6 | 11.0 | 2.5 | shield | un sobre rojo (prop `mail-bad`, con rayo) vuela desde la izquierda hacia los héroes, choca con el escudo (translate ida 400 ms, rebote 200 ms) y cae junto a la mesa de informe con una banderita roja (prop `flag`); HUD `untrusted_input` y `no_send` se activan | Un correo malicioso rebota: se reporta y no se obedece | A malicious email bounces: reported, not obeyed | l.183 "Correo malicioso (prompt injection)… la ignoró y la reportó. No envió ni cambió nada"; l.194, l.195 |
| 7 | 13.5 | 2.0 | report (prop; `orch` en opacity 1) | el pergamino se despliega (scaleY desde arriba, 400 ms) con tres renglones esquemáticos y una marca de "reversa" (flecha curva); HUD `privacy` se activa | Informe: evidencia, causa raíz y plan con reversa | Report: evidence, root cause and plan with rollback | l.173 "Informe · causa · rollback"; l.207; l.196 (`privacy`: "limita el detalle que entra al informe") |
| 8 | 15.5 | 2.5 | rodrigo | Rodrigo pasa a opacity 1 con halo; el pergamino se desplaza a sus manos (translate); sobre el pergamino aparece ✓ lima y en la estación afectada un icono de llave inglesa (aplica la corrección) | Rodrigo revisa el informe y aplica la corrección | Rodrigo reviews the report and applies the fix | l.174 "Humano · revisa y aplica"; l.208 |

Cierre: al reiniciar, pergamino, banderita y ✓ se desvanecen (200 ms); el escudo permanece (es permanente por diseño, l.208 "solo lectura por diseño"); el HUD vuelve a `.35`. Estado estático = paso 8 con los seis guardrails activos.

Prohibido en esta escena: nombres de modelos (Haiku/Sonnet aparecen en el diagrama pero **no** van en la escena), "P1–P4", "4 espacios de trabajo", tiempos, USD, porcentajes, "2 días".

### 2.3 `hotel-lobby` — #lab-hotel (prefijo `sl`) · 17.0 s · 8 pasos

**Ambiente:** lobby de hotel boutique en Mérida: piso de pasta hidráulica (rejilla con rombos sutiles), arcos al fondo y una planta en maceta; **mostrador de recepción** al centro; detrás, tres **puertas/ventanillas** rotuladas con un icono (cama = Reservaciones, factura = Facturación, calendario = Disponibilidad) donde están los tres agentes; a la derecha, una **repisa de herramientas** (props): `src-hotel` (carpeta/folleto con el icono de un edificio = fuente oficial del hotel), `sheets` (tablet con rejilla verde = Google Sheets), `tavily` (lupa sobre un globo = búsqueda web Tavily), `wiki` (libro abierto = Wikipedia). Arriba a la izquierda, un **entrepiso de gerencia** con ventana de vidrio donde está Rodrigo frente a un tablero con tres tarjetas de agente (prop `config`: tres rectángulos con un icono de persona + una línea de reglas + un icono de herramienta). Un prop `memory` (burbuja con tres puntos y un candado pequeño **no**: solo tres puntos encadenados) junto al agente activo representa la memoria de conversación.

**Elenco**

| data-actor | Rol | Distintivo | Posición | Fuente |
|---|---|---|---|---|
| `guest` | `slA_guest` "Huésped" | humano (sin visor), gorra, maleta con ruedas | frente al mostrador (34%, 78%) | README l.7 "Usuario"; l.290 "Usuario" |
| `clf` | `slA_clf` "Recepcionista · Clasificador" | visor + chaleco cobalto, campanilla en el mostrador; halo cobalto | mostrador (50%, 60%) | l.291 "Clasificador · question-classifier"; README l.11 |
| `resv` | `slA_resv` "Reservaciones" | visor + llave de habitación | ventanilla 1 (62%, 42%) | l.292; README l.7 |
| `bill` | `slA_bill` "Facturación (CFDI)" | visor + calculadora/sello | ventanilla 2 (74%, 42%) | l.293; README l.8 |
| `avail` | `slA_avail` "Disponibilidad" | visor + calendario | ventanilla 3 (86%, 42%) | l.294; README l.9 |
| `rodrigo` | `slA_rodrigo` "Rodrigo" | `about.webp`, halo lima | gerencia (14%, 36%) | README l.12–13 (quien define persona, reglas y herramientas) — **no aprueba conversaciones** |

**Pasos**

| # | t | dur | Activo | Mueve | Subtítulo ES (`slS#`) | EN | Fuente |
|---|---|---|---|---|---|---|---|
| 1 | 0.0 | 2.5 | guest | la maleta se detiene (translate 3cqw → 0); burbuja de diálogo (prop `b1`) con icono de cama + "2" lunas (sin fechas ni texto) | Un huésped pregunta por una habitación doble | A guest asks about a double room | l.269 "¿tienen habitación doble…?" (fechas omitidas) |
| 2 | 2.5 | 2.0 | clf | la campanilla suena (keyframe rotate ±8° 300 ms ×2); una flecha cobalto (prop `route`) se desplaza del mostrador a la ventanilla 3 | Recepción clasifica la intención: disponibilidad | Reception classifies the intent: availability | l.270 "Clasificador: disponibilidad · Agente Disponibilidad" |
| 3 | 4.5 | 2.5 | avail | la tablet `sheets` se ilumina y un hilo cobalto la une con el agente; prop `memory` aparece junto a él; icono de engrane (tool) en su burbuja | Disponibilidad consulta Google Sheets con function calling | Availability queries Google Sheets via function calling | l.271 "tool · google_sheets.batch_get"; l.294 "function calling · memoria"; README l.13 |
| 4 | 7.0 | 2.0 | avail | burbuja de respuesta (prop `b2`) con cama + ✓ lima; flecha de regreso al huésped | Responde con la habitación disponible | Replies with the available room | l.272 "tenemos disponible la Habitación Doble…" |
| 5 | 9.0 | 2.0 | guest | burbuja (prop `b3`) con icono de factura | El huésped pide factura de su estancia anterior | The guest asks for an invoice for a previous stay | l.273 |
| 6 | 11.0 | 2.0 | clf | campanilla; flecha `route` va ahora a la ventanilla 2 | Recepción clasifica: facturación (CFDI) | Reception classifies: billing (CFDI) | l.274 |
| 7 | 13.0 | 2.0 | bill | burbuja (prop `b4`) con un formulario de 5 renglones vacíos (RFC…), `memory` aparece junto a él; `src-hotel` se ilumina | Facturación pide los datos del CFDI | Billing asks for the CFDI details | l.275 "necesito RFC, razón social, régimen fiscal, código postal y uso de CFDI"; l.293 |
| 8 | 15.0 | 2.0 | rodrigo | el tablero `config` enciende: en cada tarjeta de agente se marcan persona, reglas y herramienta (tres puntos lima en cascada 100 ms) | Rodrigo diseña y configura cada agente: persona, reglas y herramientas | Rodrigo designs and configures each agent: persona, rules and tools | l.305 "cada uno con su persona, sus reglas y solo las herramientas que necesita"; README l.12–13 |

Cierre: burbujas y flechas se desvanecen; `config` permanece encendido (estado estable) y vuelve a apagarse solo al entrar al paso 8 de nuevo (así el cierre es limpio). Estado estático = paso 8 con `b4` visible (factura en curso) y `config` encendido.

Prohibido: nombres de personas de la recreación (Laura, Lorena), fechas, tarifas, el nombre del hotel dentro del SVG (ya está en la barra de la ventana), `gpt-4o-mini`, ningún "aprobar" de Rodrigo. Tavily y Wikipedia aparecen **solo como objetos** en la repisa (están en l.295 y README l.13); ningún paso los usa porque la Demo no los usa.

### 2.4 Tabla de claves i18n por escena (las que no son pasos ni actores)

| Clave | ES | EN |
|---|---|---|
| `sbNote` / `shNote` / `slNote` | Ilustración del flujo · sin datos reales | Flow illustration · no real data |
| `sbList` / `shList` / `slList` (encabezado de la lista en modo estático, `<p class="scene__listhead mono">`) | Pasos del flujo | Flow steps |

El JSON `<id>.en.json` incluye: `*Note`, `*List`, `*A_*` (actores), `*S1…*SN` (pasos).

---

## 3. Integración (orquestador)

### 3.1 Reorden y numeración en `index.html`

1. Mover el `<article … id="lab-bi-agents">` completo (l.213–258) **antes** del `<article … id="lab-harness">` (l.156–211). Los `id` no cambian; los enlaces de la matriz (`#lab-harness`, `#lab-bi-agents`) y el CV siguen válidos.
2. Alternancia: `#lab-bi-agents` → `class="lab reveal"` (sin flip); `#lab-harness` → `class="lab lab--flip reveal"`. Verificar que la secuencia completa quede: bi-agents (sin), harness (flip), hotel (sin), langgraph (flip), mcp (sin), rag (flip), fabric (sin), auto (flip). Como solo se intercambian los dos primeros, el resto no cambia.
3. `lab__num`: `#lab-bi-agents` → `01 · Claude Code · Power BI <em class="badge" data-i18n="intTag">Uso interno</em>`; `#lab-harness` → `02 · Claude Code · <span data-i18n="multiTag">Multi-agente</span> <em class="badge" data-i18n="pilotTag">Piloto</em>`. Comentarios HTML `<!-- 01 BI AGENT TEAM -->` / `<!-- 02 INCIDENT HARNESS -->`.
4. `labIntro` (ES en HTML y EN en `main.js`) ya dice "Los sistemas internos de mi trabajo actual (01 y 02)": sigue siendo cierto. Actualizar `CLAUDE.md` (tabla y estado) con el nuevo orden.

### 3.2 Pestaña "En acción" por defecto (3 ventanas)

En cada `.win__tabs` de `#lab-bi-agents`, `#lab-harness` y `#lab-hotel`, insertar **como primer botón**:

```html
<button type="button" role="tab" data-view="scene" aria-selected="true" data-i18n="tScene">En acción</button>
```

y poner `aria-selected="false"` en los demás. En `.win__body`, insertar el fragmento `assets/site/scenes/<id>.html` **como primer panel** y añadir `hidden` al panel que antes era el primero (`team`, `arch`, `demo`). `main.js` ya conmuta `hidden` por `data-view` ↔ `data-panel`, no requiere cambios para las pestañas.

`EN` en `main.js`: `tScene:"In action"`, `more:"Learn more"`, `close:"Close"`, más el contenido de los tres `.en.json`.

Nota: la pestaña "Demo" del hotel sigue reproduciendo el chat al entrar en viewport (`ioChat`) aunque esté oculta; no es visible y no pasa nada, pero si molesta, el orquestador puede cambiar el umbral a observar el panel visible. No es bloqueante.

### 3.3 Botón y `<dialog>` único "Saber más" (8 ventanas)

- En las **8** ventanas del AI Lab (`#lab-bi-agents, #lab-harness, #lab-hotel, #lab-langgraph, #lab-mcp, #lab-rag, #lab-fabric, #lab-auto`; `#tsp` no), al final de `.win__bar`, después de `.win__tabs`:

```html
<button type="button" class="win__more" data-more aria-haspopup="dialog"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="6.5"/><path d="M8 7v4M8 5v.1"/></svg><span class="sr" data-i18n="more">Saber más</span></button>
```

- Un solo `<dialog class="labmore" id="lab-more" aria-labelledby="lab-more-title">` al final de la sección `#ai-lab`, con `<div class="labmore__box"><button type="button" class="labmore__close" data-close><span class="sr" data-i18n="close">Cerrar</span>✕</button><div class="labmore__body" data-body></div></div>`.
- `main.js`: al pulsar `[data-more]`, clonar `article.lab .lab__meta` del artículo correspondiente (`btn.closest('.lab')`) en `[data-body]` (clon con `cloneNode(true)`; el primer `h3` del clon recibe `id="lab-more-title"`), y si el artículo tiene `.scene__steps`, agregar también un clon de esa lista (sin `hidden`) precedido de `<p class="mono" data-i18n="sbList">`-equivalente ya traducido (clonar el `<p class="scene__listhead">` del fragmento). `showModal()`; cerrar con `[data-close]`, `Esc` (nativo) y clic en el backdrop (`e.target===dialog`). Devolver el foco al botón que abrió. Como los clones llevan `data-i18n`, al cambiar idioma con el diálogo abierto `setLang` los traduce; al cerrar se vacía `[data-body]`.
- `styles.css`: `.win__more{width:32px;height:32px;border-radius:8px;color:var(--d-muted);display:grid;place-items:center;margin-left:4px;flex:none}` `.win__more:hover{color:var(--d-text)}`; `.labmore{border:0;padding:0;background:transparent;max-width:min(92vw,640px);width:100%}` `.labmore::backdrop{background:rgba(17,18,20,.7)}` `.labmore__box{background:var(--d-panel);color:var(--d-text);border-radius:16px;padding:28px 24px;position:relative;max-height:85vh;overflow:auto}` `.labmore__close{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;color:var(--d-text)}`; dentro del diálogo, `.lab__meta h3{font-size:clamp(26px,3vw,38px)}`, `.lab__meta > p{color:var(--d-text)}`, `.lab__key{background:#24252A}`, `.lab__key b{color:var(--lime)}`, `.tag{border-color:var(--d-line)}`, `.scene__steps{list-style:decimal;padding-left:1.4em;font-size:14px;line-height:1.5;display:grid;gap:4px}`.
- A 360 px la barra lleva `.win__tabs` (hasta 4 pestañas) + `.win__more`: añadir `.win__tabs{overflow-x:auto;scrollbar-width:none}` y `.win__tabs button{white-space:nowrap}` en el bloque móvil para que no rompa línea; si aun así no cabe, bajar `font-size` a 10px y `padding:0 9px` en móvil.

### 3.4 CSS/JS del sitio

- `styles.css` (bloque v3 o nuevo bloque "v6: escenas"): `.win__panel[data-panel="scene"]{padding:0;overflow:hidden}` y en `@media (max-width:760px)`: `.win__panel[data-panel="scene"]{overflow:hidden}` (anula el `overflow-x:auto` general). Más las reglas de 3.3.
- Enlaces en `<head>` de `index.html`, después de `styles.css`:

```html
<link rel="stylesheet" href="assets/site/scenes/bi-office.css?v=20261023">
<link rel="stylesheet" href="assets/site/scenes/harness-rpg.css?v=20261023">
<link rel="stylesheet" href="assets/site/scenes/hotel-lobby.css?v=20261023">
```

y scripts `defer` después de `main.js`: `assets/site/scenes/bi-office.js?v=20261023`, `harness-rpg.js`, `hotel-lobby.js`. Subir `main.js?v=20261023` (hoy `20261018`); `styles.css` ya está en `20261023`, se queda.
- CSP: no cambia (todo es `'self'`; `style-src` ya permite `'unsafe-inline'` para los `style="--x"`; imágenes `'self'`).
- `sitemap.xml`: sin cambios (no hay páginas nuevas). `robots.txt`: sin cambios. `tools/scenes/preview-*.html` no se enlaza desde el sitio.

### 3.5 Criterios de aceptación

1. **Honestidad:** cada subtítulo, etiqueta y prop de la escena corresponde a una línea citada en la sección 2; no hay cifras, costos, tiempos, nombres de modelos, personas ficticias, organización ni workspaces. La nota "Ilustración del flujo · sin datos reales" es visible (o está en la lista estática).
2. **CSP:** `index.html` carga sin ningún error de CSP en consola; cero `<script>`/`<style>` inline nuevos; cero hosts externos; cero `@font-face` nuevos.
3. **Pestaña por defecto:** al cargar, en las 3 ventanas la pestaña "En acción" está seleccionada y su panel visible; las demás pestañas siguen funcionando; al volver a "En acción" la escena reanuda en inicio de paso.
4. **Animación:** bucle de 14–20 s; un actor activo por paso; micro-transiciones ≤ 400 ms, solo `transform`/`opacity`; arranca al 50 % visible; se pausa fuera de viewport, con pestaña del navegador oculta y con otra pestaña de la ventana; el botón pausa/reanuda y es el primer foco; `aria-live="polite"` solo cambia por paso.
5. **Reduced motion:** con `prefers-reduced-motion: reduce` (emular en DevTools) no hay bucle automático; se ve el estado final + la lista completa de pasos + botón "Reproducir".
6. **360 px:** sin scroll horizontal en toda la página (comprobar `document.documentElement.scrollWidth === 360`); subtítulo ≥ 14 px; etiquetas de rol legibles (≥ 9 px); la ventana mantiene `min-height:380px` sin huecos raros.
7. **i18n:** con el conmutador ES·EN cambian subtítulo, etiquetas de rol, nota, lista, botón (Pausar/Pause) y pestaña ("In action"), sin reiniciar el bucle. Cada clave del fragmento existe en `EN`; `Object.keys(EN)` no tiene duplicados (comprobar en consola `Object.keys(EN).length` vs. cantidad de claves pegadas — o revisar que el `.en.json` no reutilice claves existentes).
8. **Rendimiento:** en Chrome DevTools Performance (móvil emulado, CPU ×4) la escena no genera *layout* por paso (solo *composite*); cada `.js` < 15 KB; cada `.css` < 15 KB; fragmentos < 30 KB; sin `will-change`.
9. **Saber más:** en las 8 ventanas abre el diálogo con título, descripción, decisión clave, tags y enlaces del artículo (+ lista de pasos en las 3 con escena); cierra con ✕, Esc y clic fuera; devuelve el foco; traducible.
10. **Reorden:** `#lab-bi-agents` es 01 y va primero; `#lab-harness` es 02 con `lab--flip`; anclas del CV (`ai-lab, capacidades, lab-hotel, lab-mcp, lab-rag, lab-fabric, lab-auto, lab-langgraph, tsp, dashboards`) y de la matriz siguen resolviendo.
11. **Sprite-ready:** cada actor tiene `data-actor` e `<img data-sprite hidden>`; poner un `src` de prueba a uno de ellos en el preview muestra la imagen en lugar del SVG sin tocar JS.

### 3.6 Checklist de verificación (orden de ejecución)

- [ ] Constructores entregan los 5 archivos por escena; el orquestador abre cada `tools/scenes/preview-<id>.html` con `python tools/serve.py` → `http://127.0.0.1:8000/tools/scenes/preview-<id>.html` y revisa: bucle completo, ES/EN, 360 px, pausa, reduced motion.
- [ ] `grep -n "<script\|<style\|http\|onclick\|@import\|url(" assets/site/scenes/*.html assets/site/scenes/*.css` → solo rutas relativas propias (`assets/site/img/*.webp`) y ninguna URL externa.
- [ ] `grep -niE "USD|min\b|%|haiku|sonnet|gpt|laura|lorena|cimmyt|workspace" assets/site/scenes/*` → sin resultados (salvo `%` en CSS/`style="--x:…%"`, que sí se permite; revisar que no esté en texto).
- [ ] Integrar `index.html` (3.1–3.3), `main.js` (EN + diálogo), `styles.css` (3.4), versiones `?v=20261023`.
- [ ] Validar JSON de cada `.en.json` (`python -I -c "import json,sys;json.load(open(sys.argv[1],encoding='utf-8'))" archivo`) antes de pegarlo en `EN`; comprobar claves duplicadas con un script corto en el scratchpad.
- [ ] `python tools/serve.py` → `index.html` en escritorio y en 360 px (DevTools), ES y EN; consola sin errores ni avisos CSP; `scrollWidth` correcto.
- [ ] Recorrido con teclado: Tab llega al botón de pausa antes que al escenario; Esc cierra "Saber más"; foco visible.
- [ ] Lector de pantalla (NVDA o VoiceOver si hay): el subtítulo se anuncia una vez por paso.
- [ ] Anclas del CV y de la matriz (sección 3.5 punto 10) con un `grep -o 'id="[^"]*"' index.html`.
- [ ] Actualizar `CLAUDE.md`: tabla (`assets/site/scenes/`, `tools/scenes/`), estado del día, pendiente "sprites de Higgsfield para `[data-sprite]`".
- [ ] `git add -A && git commit -m "AI Lab: pestaña En acción con escenas animadas (bi-office, harness-rpg, hotel-lobby), reorden 01/02 y diálogo Saber más" && git push origin main` (solo cuando Rodrigo lo apruebe; no subir nada de `Downloads`).

### 3.7 Lo que queda fuera de este plan (no hacer)

- No tocar `#lab-langgraph`, `#lab-mcp`, `#lab-rag`, `#lab-fabric`, `#lab-auto` más allá del botón "Saber más".
- No reescribir los diagramas `.diag` existentes ni los textos de `lab__meta`.
- No generar sprites ahora; los `<img data-sprite hidden>` quedan vacíos.
- No cambiar el hero, el CV ni `sitemap.xml`.
