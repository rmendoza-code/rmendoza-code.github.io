# CAROUSEL — La pestaña "En acción" como carrusel por pasos

Plan de ejecución para convertir las tres escenas (`bi-office` → `#lab-bi-agents`, `harness-rpg` → `#lab-harness`, `hotel-lobby` → `#lab-hotel`) en un **carrusel de figuras por pasos**: el fondo toma el color del actor activo, un texto fantasma gigante dice su rol, la figura activa está al centro grande y nítida, el actor anterior y el siguiente la flanquean desenfocados, y abajo van "Paso n/N", un título corto, el subtítulo existente, flechas, pausa y un enlace grande a la pestaña de arquitectura/equipo. **El propósito no cambia:** explicar el flujo paso a paso con los mismos hechos, pasos, roles y subtítulos que ya están en `PLAN.md`.

Este documento **sustituye** las secciones de escenario, coreografía y CSS de `PLAN.md` (1.1–1.7, 2.x) y de `ROBOT.md` (2 y 3). Siguen vigentes: la regla cero (no inventar; sin cifras, nombres de organización, workspaces, modelos ni datos reales), los hechos citados en `PLAN.md` §2, el diseño del robot de `ROBOT.md` §1 (aquí se redibuja a tamaño grande con las mismas proporciones) y la nota de `ROBOT.md` sobre no nombrar el robot de referencia ni sus fabricantes en el repo. La paleta de fondos es **la del sitio** (cobalto, lima, azul noche, derivados de Sky/Lavender/Cream/Graphite), no la de la referencia de estilo.

Lo escribió el planificador; lo ejecutan un **constructor del motor** (que además hace `bi-office`), **dos constructores en paralelo** (`harness-rpg`, `hotel-lobby`) y un **integrador**. Nadie hace commit.

---

## 0. Decisiones (resumen ejecutivo)

| Tema | Decisión |
|---|---|
| Motor | Uno solo, compartido: `assets/site/scenes/carousel.js` + `carousel.css`. IIFE, se autoinicializa sobre `.scene[data-scene]`. |
| Datos por escena | Todo en el HTML del fragmento: elenco (figuras con `data-actor`, `data-tone`, etiqueta de rol con `data-i18n`), pasos (`li` con `data-dur`, `data-actor`, `data-pose`, `data-obj`, `data-i18n`), títulos cortos (`ol.scene__titles`), nombres fantasma alternativos (`ul.scene__ghosts`, opcional). |
| Colores | En `carousel.css` por **tono** (`[data-tone="cobalt|night|sky|lavender|sand|moss|graphite"]`), no por escena. El motor copia el tono del actor activo a `.scene`. |
| `<id>.js` | **Se eliminan** los tres (`bi-office.js`, `harness-rpg.js`, `hotel-lobby.js`) y sus `<script>` de `index.html`. |
| `<id>.css` | **Se reescriben desde cero** y quedan mínimos: solo reglas propias de la escena que el motor no cubre (HUD de guardrails en harness; "on" de props en bi-office; burbujas/herramientas en hotel). Máximo 4 KB cada uno. Si una escena no necesita nada, el archivo se borra y el integrador quita su `<link>`. |
| Escenario SVG actual (oficina, laboratorio, lobby) | **Desaparece.** El escenario es ahora fondo de color + grano + texto fantasma + figuras. Los props que eran "actor" de un paso (estación de build, pantalla grande, tablero de misiones, escudo, mesa de informe) pasan a ser **figuras-objeto** con el mismo contrato de figura. |
| Duración | `data-dur` **no cambia**. El motor espera `data-dur × 1000 + 650 ms` por paso (el paso se ve su duración completa una vez asentada la transición). Bucles ≈ 26.5 s / 24.5 s / 22.5 s. |
| Reduced motion | Sin autoplay ni transiciones; paso 1 al cargar; flechas y botón Reproducir funcionales; lista de pasos visible. |
| Texto nuevo | Solo: marca (`*Brand`), títulos cortos (`*T1…*TN`), enlace (`*More`), etiquetas de figuras-objeto (`sbA_build`, `sbA_screen`, `shA_squad`). Todo con `data-i18n` y su EN. Subtítulos, roles y `data-dur` **intactos**. |

---

## 1. Arquitectura

### 1.1 Archivos

| Archivo | Quién | Contenido |
|---|---|---|
| `assets/site/scenes/carousel.css` | motor | Layout del carrusel, tonos, grano, texto fantasma, posiciones y transiciones de figuras, controles, móvil, reduced motion, variantes de color del robot (`.bot--cream/sky/lavender/graphite`), poses e idle del robot, objetos sujetados y overlays. < 16 KB. |
| `assets/site/scenes/carousel.js` | motor | Lógica (sección 1.4). < 12 KB sin minificar. Sin `innerHTML`, sin `eval`, sin `console.log`, sin globals. |
| `tools/scenes/<id>.html` | cada constructor | Fragmento = panel `<div class="win__panel" data-panel="scene">…</div>` con marca, figuras, controles y datos. Idéntico a lo que se pega en `index.html`. < 32 KB. |
| `assets/site/scenes/<id>.css` | cada constructor | Solo extras de la escena (ver 1.6). < 4 KB o se borra. |
| `tools/scenes/<id>.en.json` | cada constructor | Claves EN del fragmento (las existentes + las nuevas de este plan). |
| `tools/scenes/preview-<id>.html` | cada constructor | Mismo preview de hoy, pero carga `carousel.css`, `carousel.js` y (si existe) `<id>.css`. |
| `assets/site/scenes/<id>.js` | integrador | **Borrar.** |

Rutas de imágenes relativas a `index.html` (`assets/site/img/wave.webp`, `about.webp`); el preview las corrige con `<base href="../../">`.

### 1.2 Contrato del fragmento HTML

```html
<div class="win__panel" data-panel="scene">
  <div class="scene scene--bi-office" data-scene="bi-office" data-step="0">
    <p class="scene__brand mono" data-i18n="sbBrand">Equipo de agentes · Power BI</p>

    <div class="scene__stage" aria-hidden="true">
      <div class="scene__grain"></div>
      <p class="scene__ghost" data-ghost></p>
      <svg class="scene__defs" width="0" height="0" focusable="false"><defs>…piezas del robot XL y objetos (prefijo sb-)…</defs></svg>

      <figure class="actor actor--human" data-actor="rodrigo" data-tone="night">
        <img data-sprite hidden alt="" width="120" height="180">
        <img class="actor__fig" src="assets/site/img/wave.webp" width="900" height="1319" alt="" decoding="async">
        <svg class="actor__ov" viewBox="0 0 120 180" focusable="false">…overlays data-obj (plan ✓, informe, tablero)…</svg>
        <figcaption class="actor__tag" data-i18n="sbA_rodrigo">Rodrigo</figcaption>
      </figure>
      <figure class="actor" data-actor="orch" data-tone="cobalt">
        <img data-sprite hidden alt="" width="120" height="180">
        <svg class="actor__fig bot bot--graphite" viewBox="0 0 120 180" focusable="false">…plantilla 3.7…</svg>
        <figcaption class="actor__tag" data-i18n="sbA_orch">Orquestador</figcaption>
      </figure>
      … (una figura por actor y por figura-objeto, en el orden del elenco de la sección 4)
    </div>

    <div class="scene__ui">
      <div class="scene__info">
        <span class="scene__count mono" data-count></span>
        <b class="scene__title" data-title></b>
        <p class="scene__cap" data-cap aria-live="polite"></p>
      </div>
      <div class="scene__ctl">
        <button type="button" class="scene__nav" data-prev><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
        <button type="button" class="scene__nav" data-next><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
        <button type="button" class="scene__play" data-play aria-pressed="false">
          <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path class="i-pause" d="M4 3h3v10H4zM9 3h3v10H9z"/><path class="i-play" d="M5 2.5l8.5 5.5L5 13.5z"/></svg>
          <span data-play-label>Pausar</span>
        </button>
      </div>
      <button type="button" class="scene__more" data-goto-tab="team"><span data-i18n="sbMore">Ver el equipo</span><span class="scene__more-arrow" aria-hidden="true">→</span></button>
      <span class="scene__note mono" data-i18n="sbNote">Ilustración del flujo · sin datos reales</span>
    </div>

    <p class="scene__listhead mono" data-i18n="sbList" hidden>Pasos del flujo</p>
    <ol class="scene__steps" data-steps hidden>
      <li data-dur="2.4" data-actor="rodrigo" data-pose="approve" data-obj="plan" data-i18n="sbS1">El orquestador entrevista a Rodrigo, que revisa y aprueba el plan (G0)</li>
      …
    </ol>
    <ol class="scene__titles" data-titles hidden>
      <li data-i18n="sbT1">Plan aprobado (G0)</li>
      …
    </ol>
    <!-- opcional: nombre fantasma distinto del rol del actor central -->
    <ul class="scene__ghosts" data-ghosts hidden>
      <li data-for="4" data-i18n="shA_squad">Especialistas</li>
    </ul>
  </div>
</div>
```

Reglas:
- Raíz y segunda línea **exactas** (`<div class="win__panel" data-panel="scene">` / `<div class="scene scene--<id>" data-scene="<id>" data-step="0">`) y cierre con el primer `</div>` en columna 0: así funciona el script de reemplazo del integrador (5.4).
- Los `li` de `.scene__steps` conservan **texto, orden, `data-dur` y `data-i18n`** tal cual están hoy; solo se les agregan `data-actor`, `data-pose`, `data-obj` (y `data-also` en harness paso 4). El diálogo "Saber más" clona esta lista: los atributos extra no se ven.
- `.scene__titles` tiene exactamente N `li`, mismo orden que los pasos. `.scene__ghosts` solo si hace falta (`data-for` = número de paso).
- Cada figura: `figure.actor[data-actor][data-tone]` + `<img data-sprite hidden alt="" width="120" height="180">` + `.actor__fig` (svg del robot XL, svg del humano XL, o `<img>` de Rodrigo) + `figcaption.actor__tag[data-i18n]`. Rodrigo lleva además `svg.actor__ov` con sus overlays. El contrato de sprite sigue: si `img[data-sprite]` trae `src`, el motor lo muestra y oculta `.actor__fig` (los overlays siguen).
- **No usar `data-more`** en el fragmento (ya lo usa `main.js` para "Saber más"); el enlace del carrusel usa `data-goto-tab="<data-view de la pestaña>"`: `team` (bi-office), `arch` (harness-rpg y hotel-lobby).
- Sin `<script>`, `<style>`, `onclick`, hosts externos, fuentes, `will-change`. `style="…"` inline solo en `<defs>` para `fill:var(--bot-*)`.
- Claves i18n con prefijo de la escena (`sb`, `sh`, `sl`) y solo `[A-Za-z0-9_]`; no reutilizar claves del sitio.
- Nada de texto dentro de los SVG salvo los rótulos permitidos iguales en ambos idiomas: `memory.md`, `PBIR · TMDL`, `PBIP`, `G0`…`G8`, códigos del HUD (`read_only`…`budget`).

### 1.3 Atributos de estado (el motor solo escribe atributos; el CSS decide)

| Dónde | Atributo | Valores | Significado |
|---|---|---|---|
| `.scene` | `data-step` | `0..N` | paso actual (0 = sin iniciar) |
| `.scene` | `data-tone` | `cobalt` `night` `sky` `lavender` `sand` `moss` `graphite` | tono del actor central → `--bg`, `--panel` |
| `.scene` | `data-paused` | presente/ausente | autoplay detenido (botón, flechas, viewport, pestaña oculta) |
| `.scene` | `data-static` | presente/ausente | reduced motion: sin autoplay ni transiciones; lista visible |
| `.scene` | `data-anim` | presente 650 ms | bloqueo `isAnimating` (flechas ignoradas) |
| `figure.actor` | `data-pos` | `center` `left` `right` `back` `g1..g4` `off` | posición relativa al paso |
| `figure.actor` | `data-pose` | `idle` `hold` `work` `approve` `reject` `on` `alert` `bounce` | gesto (solo el central lo recibe; el resto vuelve a `idle`) |
| `figure.actor` | `data-obj` | tokens separados por espacio (`card`, `pkg`, `mail`, `mail-x`, `chip`, `scroll`, `ticket`, `plan`, `b1`…) | objetos visibles (en el pico o como overlay) |
| `figure.actor` | `data-swap` | presente/ausente | mismo actor en dos pasos seguidos: dispara el "bump" |
| `.scene__ghost` | `data-len` | `s` `m` `l` `xl` `xxl` | tamaño del texto fantasma por longitud |
| `button[data-play]` | `aria-pressed` | `true` = detenido | igual que hoy |

### 1.4 `carousel.js` (contrato)

- `'use strict'`, IIFE, `document.querySelectorAll('.scene[data-scene]')` → `init(root)` para cada una. Si falta `[data-steps] li`, no hace nada.
- Lee: `cast` = `[...root.querySelectorAll('.scene__stage [data-actor]')]` (orden DOM = orden del elenco); `steps` = `li` de `[data-steps]` → `{dur, actor, pose, obj, also, el}`; `titles` = `li` de `[data-titles]`; `ghosts` = mapa `{paso → li}` de `[data-ghosts]`.
- Textos propios (único mapa): `{es:{play:'Reproducir',pause:'Pausar',lblPlay:'Reproducir la animación',lblPause:'Pausar la animación',prev:'Paso anterior',next:'Paso siguiente',step:'Paso'},en:{play:'Play',pause:'Pause',lblPlay:'Play the animation',lblPause:'Pause the animation',prev:'Previous step',next:'Next step',step:'Step'}}`; idioma por `document.documentElement.lang` (prefijo `en`). `MutationObserver` sobre `lang` → `refresh()` (vuelve a escribir contador, título, subtítulo, fantasma y etiquetas de botones **sin** reiniciar ni mover el carrusel).
- `layout(i)`:
  1. `c` = actor del paso `i`; `prev` = actor del paso anterior (cíclico) cuyo actor ≠ `c`; `next` = idem hacia adelante. Si `prev === next`, `left` queda vacío y ese actor va a `right`.
  2. `group` = `[c, ...also]` si el paso trae `data-also`; entonces reciben `g1..gN` (N ≤ 4) y no hay `left/right`.
  3. `back` = primer actor del elenco que no sea `c`, `prev`, `next` ni del grupo. Los demás → `off`.
  4. Escribe `data-pos` en cada figura; `data-pose`/`data-obj` en `c` y, si hay `data-also`, en todo el grupo (los demás pierden ambos). Si `c` ya era `center`, quita y vuelve a poner `data-swap` (con una lectura de `offsetWidth` en medio para reiniciar el keyframe).
  5. `root.dataset.tone = c.dataset.tone`; `data-step = i`.
  6. Fantasma: texto = `ghosts[i]` si existe, si no `figcaption` de `c`; se inserta como `<span>` nuevo (`replaceChildren`) para reiniciar su animación de entrada; `data-len` por longitud (≤ 8 `s`, ≤ 12 `m`, ≤ 16 `l`, ≤ 20 `xl`, > 20 `xxl`); después de insertar, si `ghost.scrollWidth > ghost.clientWidth`, baja un escalón (una sola medición por paso).
  7. Contador `step + ' ' + i + '/' + N`; título `titles[i-1].textContent`; subtítulo `steps[i-1].el.textContent` (un `textContent=` por paso; `aria-live="polite"` solo cambia aquí).
- `go(i, dir)`: si `root.hasAttribute('data-anim')` y no es estático → ignora. Pone `data-anim`, `layout(i)`, `setTimeout(quitar data-anim, 650)`. Reprograma el autoplay si está corriendo: `setTimeout(() => go(i % N + 1), dur*1000 + 650)`.
- Flechas: `prev()`/`next()` → `userPaused = true`, `stop()`, `go(...)`, `ui()`. Teclado: `ArrowLeft/ArrowRight` cuando el foco está en `[data-prev]`/`[data-next]`.
- Botón `[data-play]`: igual que hoy (`userPaused`, `forced` como consentimiento en reduced motion). Reanudar = `play()` → programa el siguiente paso desde el actual sin volver a animar el actual.
- Pausas: `IntersectionObserver` sobre `root` (`threshold:[0,.45,.5]`, `inView = ratio ≥ .45`; el panel `hidden` reporta 0), `visibilitychange`, botón, flechas. `sync()` como hoy. Primer `isIntersecting` → `go(1)` si no es estático.
- Reduced motion: `matchMedia('(prefers-reduced-motion: reduce)')` → `data-static`, lista y encabezado visibles (`hidden=false`), `go(1)` inmediato (sin autoplay), botón dice Reproducir. Al pulsar Reproducir: quita `data-static`, oculta la lista, arranca autoplay (consentimiento).
- `[data-goto-tab]`: `root.closest('.win')?.querySelector('.win__tabs button[data-view="'+v+'"]')` → `.click()` y `.focus()`. Si no existe, el botón se oculta (`hidden`).
- Sprites: igual que hoy (3 líneas).
- Sin `setInterval`, sin `requestAnimationFrame`, sin escribir `style` (todo por atributos).

### 1.5 `carousel.css` (estructura, el detalle visual va en la sección 3)

Orden de bloques: tokens y tonos → `.scene` y `.scene__stage` → grano → fantasma → figuras y posiciones → robot (variantes, origenes, idle, poses, objetos) → overlays humanos/figuras-objeto → `.scene__ui` (info, controles, enlace, nota) → marca → lista estática → móvil → `@supports not (width:1cqw)` → reduced motion.

### 1.6 Qué queda en `<id>.css`

Solo reglas que dependen de `.scene--<id>` o de props propios:
- `bi-office.css`: estado "on" de las figuras-objeto (`[data-actor="build"][data-pose="work"] .bld__fill{transform:scaleX(1)}`, `[data-actor="screen"][data-pose="on"] .scr__on{opacity:1}`), luces de monitor en `work`. ≈ 1 KB.
- `harness-rpg.css`: HUD de guardrails (chips bajo la marca; activación por paso con `.scene--harness-rpg[data-step="N"] [data-g="…"]`, acumulativa como hoy), bandera y rebote del correo malicioso, informe que se despliega. ≈ 2–3 KB.
- `hotel-lobby.css`: campanilla (rotación ±8° ×2 en `work` del Clasificador), engrane/memoria junto a la figura en `work`. ≈ 1 KB.

Prohibido en estos archivos: redefinir posiciones, transiciones de figura, tonos, tipografía del fantasma o de los controles.

---

## 2. Paleta por actor (tonos) y verificación de contraste

Tonos derivados de los colores del sitio y de la familia del robot (`ROBOT.md` 1.1). Texto sobre el fondo: **siempre blanco** (`#FFFFFF`) para contador, título, subtítulo, enlace, flechas y fantasma; el fantasma va en `rgba(255,255,255,.6)` y no es texto informativo (está en `aria-hidden`). Relación de contraste WCAG calculada con luminancia relativa (blanco sobre fondo; AA normal ≥ 4.5, AA grande ≥ 3.0):

| Tono | `--bg` | `--panel` (banda inferior) | Blanco/bg | Lima/bg | Uso |
|---|---|---|---|---|---|
| `cobalt` | `#3B4FE0` (acento del sitio) | `#2D3DB0` | **6.21** | 4.16 | repartidores: Orquestador (bi-office, harness), Clasificador (hotel) |
| `night` | `#121C5C` (azul noche del hero) | `#0C1340` | **15.60** | 10.46 | Rodrigo (humano que decide; el acento lima de sus overlays se lee 10:1) |
| `sky` | `#2E6E9E` (Sky `#8FC3E9` oscurecido) | `#235578` | **5.47** | 3.67 | robots de carcasa Sky: Data engineer, Revisor, Triage, Pipelines, Disponibilidad |
| `lavender` | `#5D56B8` (Lavender `#B8B3EA` oscurecido) | `#48428F` | **6.02** | 4.04 | robots Lavender: UX/UI, Código, Facturación |
| `sand` | `#7E6A3F` (Cream `#EFE6D2` oscurecido) | `#5F5030` | **5.22** | 3.50 | robots Cream: Analista, Documentador, Modelo semántico, Lakehouse, Reservaciones |
| `moss` | `#4A6E33` (lima `#B8E08C` oscurecido) | `#3A5628` | **5.88** | 3.94 | Huésped (humano, no agente) |
| `graphite` | `#3A3B40` (Graphite) | `#2A2B30` | **11.17** | 7.49 | figuras-objeto: Generadores, Power BI, Correo o alerta, Solo lectura, Informe |

Descartados por no pasar AA con blanco: lima `#B8E08C` (1.49), Sky `#8FC3E9` (1.88), Lavender `#B8B3EA` (1.97), Cream `#EFE6D2` (1.24), `#3A7FB5` (4.30), `#9A7F4E` (3.80). Los robots conservan su carcasa clara (Cream/Sky/Lavender) **sobre** el fondo oscurecido del mismo matiz: la figura resalta y el fondo "pertenece" al actor. Contorno `#0E0F11` del robot sobre cualquier fondo ≥ 2.1 (es un trazo, no texto).

Botones circulares: borde blanco 2 px sobre `--bg` (≥ 5.2 en todos los tonos). Nota "Ilustración del flujo…" en `rgba(255,255,255,.75)`: sobre `--panel` sigue ≥ 4.5 en todos los tonos (el peor, `sand` `#5F5030`, da 6.9 con blanco al 100 % y ≈ 4.8 al 75 %).

CSS:

```css
.scene[data-tone="cobalt"]{--bg:#3B4FE0;--panel:#2D3DB0}
.scene[data-tone="night"]{--bg:#121C5C;--panel:#0C1340}
.scene[data-tone="sky"]{--bg:#2E6E9E;--panel:#235578}
.scene[data-tone="lavender"]{--bg:#5D56B8;--panel:#48428F}
.scene[data-tone="sand"]{--bg:#7E6A3F;--panel:#5F5030}
.scene[data-tone="moss"]{--bg:#4A6E33;--panel:#3A5628}
.scene[data-tone="graphite"],.scene{--bg:#3A3B40;--panel:#2A2B30}   /* graphite también es el valor inicial (paso 0) */
```

---

## 3. Especificación visual

Unidades: `cqw`/`cqh` relativas a `.scene__stage` (`container-type:size`). Escritorio = `.win__body` de `clamp(340px,30vw,420px)` de alto y ~480–640 px de ancho. Móvil (`max-width:760px`) = ancho 360 px.

### 3.1 Contenedor

```css
.win__panel[data-panel="scene"]{padding:0;overflow:hidden}          /* ya existe en styles.css */
.scene{position:relative;height:100%;max-width:100%;overflow:hidden;color:#fff;font-family:var(--sans)}
.scene__stage{position:absolute;inset:0;container-type:size;overflow:hidden;background:var(--bg);transition:background-color .65s cubic-bezier(.4,0,.2,1)}
```

Capas (z-index dentro de `.scene`): grano 1 · fantasma 2 · figuras 5–20 · banda/controles 30 · marca y HUD 31.

### 3.2 Grano

```css
.scene__grain{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.4;background-size:200px 200px;background-repeat:repeat;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")}
```

CSP: `img-src 'self' data:` ya cubre imágenes de fondo en `data:`. Es la **única** `url(` permitida en `carousel.css`; el grep de limpieza (5.6) la excluye por el literal `data:image/svg+xml`.

### 3.3 Texto fantasma

```css
.scene__ghost{position:absolute;left:0;right:0;top:18%;z-index:2;margin:0;padding:0 2cqw;text-align:center;white-space:nowrap;overflow:hidden;pointer-events:none;
  font-family:var(--sans);font-weight:900;font-stretch:62%;text-transform:uppercase;letter-spacing:-.02em;line-height:.9;color:rgba(255,255,255,.6)}
.scene__ghost[data-len="s"]{font-size:min(22cqw,150px)}
.scene__ghost[data-len="m"]{font-size:min(16cqw,120px)}
.scene__ghost[data-len="l"]{font-size:min(12.5cqw,96px)}
.scene__ghost[data-len="xl"]{font-size:min(10.5cqw,80px)}
.scene__ghost[data-len="xxl"]{font-size:min(8.8cqw,68px)}
.scene__ghost > span{display:inline-block;animation:cr-ghost .65s cubic-bezier(.4,0,.2,1) both}
@keyframes cr-ghost{from{opacity:0;transform:translateY(.12em)}to{opacity:1;transform:none}}
```

Cálculo: Archivo 62 % / 900 en mayúsculas mide ≈ 0.48 em por carácter; con `l` (16 chars × .48 × 12.5 cqw = 96 cqw) ya roza el borde, por eso el motor mide una vez y baja un escalón si desborda. Nunca se corta: `overflow:hidden` solo protege contra el scroll horizontal, y el escalón `xxl` cabe hasta 22 caracteres. Nombres más largos del elenco: "Facturación (CFDI)" (18) → `xl`; "Modelo semántico" (16) → `l`; "Analista de datos" (17) → `xl`; "Semantic model" (14) → `l`. Móvil: mismos `cqw` (el contenedor es más angosto, el texto escala solo); `top:12%`.

### 3.4 Marca y HUD

```css
.scene__brand{position:absolute;top:14px;left:16px;z-index:31;margin:0;font-family:var(--mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.85)}
```

HUD de harness (en `harness-rpg.css`): `ul.scene__hud{position:absolute;top:36px;left:16px;z-index:31;display:flex;flex-wrap:wrap;gap:4px;max-width:46cqw;list-style:none;margin:0;padding:0}` · `li{font-family:var(--mono);font-size:9px;letter-spacing:.06em;padding:2px 6px;border:1px solid rgba(255,255,255,.35);border-radius:999px;opacity:.4;transition:opacity .3s,border-color .3s}` · activo `opacity:1;border-color:var(--lime);color:var(--lime)`. En móvil `max-width:70cqw`.

### 3.5 Figuras y posiciones

```css
.actor{position:absolute;left:50%;bottom:30%;width:var(--aw,17cqw);margin:0;z-index:var(--fz,1);transform-origin:50% 100%;
  transform:translate(calc(-50% + var(--fx,0cqw)),var(--fy,0cqh)) scale(var(--fs,.5));filter:blur(var(--fblur,6px));opacity:var(--fo,0);
  transition:transform .65s cubic-bezier(.4,0,.2,1),filter .65s cubic-bezier(.4,0,.2,1),opacity .65s cubic-bezier(.4,0,.2,1)}
.actor--human{--aw:15cqw}
.actor[data-pos="center"]{--fx:0cqw;--fs:1.68;--fblur:0px;--fo:1;--fz:20}
.actor[data-pos="left"]{--fx:-31cqw;--fs:1;--fblur:2px;--fo:.85;--fz:10}
.actor[data-pos="right"]{--fx:31cqw;--fs:1;--fblur:2px;--fo:.85;--fz:10}
.actor[data-pos="back"]{--fx:-13cqw;--fy:-7cqh;--fs:.78;--fblur:4px;--fo:.6;--fz:5}
.actor[data-pos="g1"]{--fx:-30cqw;--fs:1.15;--fblur:0px;--fo:1;--fz:20}
.actor[data-pos="g2"]{--fx:-10cqw;--fs:1.15;--fblur:0px;--fo:1;--fz:19}
.actor[data-pos="g3"]{--fx:10cqw;--fs:1.15;--fblur:0px;--fo:1;--fz:18}
.actor[data-pos="g4"]{--fx:30cqw;--fs:1.15;--fblur:0px;--fo:1;--fz:17}
/* data-pos="off" o sin data-pos = valores por defecto: centro, pequeño, invisible → la entrada "emerge" desde atrás */
.actor[data-swap]{animation:cr-bump .4s cubic-bezier(.16,1,.3,1)}
@keyframes cr-bump{0%{transform:translate(-50%,0) scale(1.68)}40%{transform:translate(-50%,-1.5cqh) scale(1.74)}100%{transform:translate(-50%,0) scale(1.68)}}
.actor__fig,.actor>img[data-sprite]{display:block;width:100%;height:auto;overflow:visible}
.actor>img[data-sprite][hidden],.actor__fig[hidden]{display:none}
.actor__ov{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.actor__tag{position:absolute;top:100%;left:50%;margin-top:6px;transform:translateX(-50%);width:max-content;max-width:22cqw;text-align:center;
  font-family:var(--mono);font-size:clamp(9px,1.7cqw,11px);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.8);opacity:0;transition:opacity .3s}
.actor[data-pos="center"] .actor__tag,.actor[data-pos^="g"] .actor__tag{opacity:1}   /* la etiqueta solo se lee en los actores nítidos */
```

Medidas resultantes (escritorio, estage 600 × 420): centro 28.6 cqw ≈ 172 px de ancho × 258 px de alto, pies al 30 % (126 px) → cabeza a ~36 px del borde superior, solapando el fantasma (deseado); laterales 17 cqw ≈ 102 px, a ±31 cqw. Con `--fx` en `cqw` y `scale` en `transform`, solo cambia `transform`: nada de `left/top`.

Humanos: Rodrigo (`wave.webp` 900×1319, `about.webp` 800×1102) mide `--aw:15cqw` para igualar altura visual con el robot (120×180). El Huésped es el humano dibujado de hoy (48×72) envuelto en `<svg viewBox="0 0 120 180"><g transform="scale(2.5)">…</g></svg>`.

### 3.6 Banda inferior, controles y enlace

```css
.scene__ui{position:absolute;left:0;right:0;bottom:0;z-index:30;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"info more" "ctl more" "note note";
  gap:6px 16px;align-items:end;padding:56px 16px 14px}
.scene__ui::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--panel);transition:background-color .65s cubic-bezier(.4,0,.2,1);
  -webkit-mask-image:linear-gradient(to top,#000 58%,transparent);mask-image:linear-gradient(to top,#000 58%,transparent)}
.scene__info{grid-area:info;display:grid;gap:4px;min-width:0}
.scene__count{font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;opacity:.8}
.scene__title{font-weight:700;font-stretch:80%;font-size:clamp(12px,2.4cqw,15px);letter-spacing:.14em;text-transform:uppercase;line-height:1.2}
.scene__cap{margin:0;font-size:clamp(14px,2.6cqw,16px);line-height:1.3;max-width:34em;min-height:2.6em}
.scene__ctl{grid-area:ctl;display:flex;gap:8px;align-items:center}
.scene__nav{width:40px;height:40px;border-radius:50%;border:2px solid #fff;background:transparent;color:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .15s,background-color .15s}
.scene__nav:hover{transform:scale(1.08);background:rgba(255,255,255,.12)}
.scene__play{min-height:36px;border-radius:999px;border:1px solid rgba(255,255,255,.55);background:transparent;color:#fff;font-family:var(--mono);font-size:11px;text-transform:uppercase;padding:0 12px;display:inline-flex;gap:8px;align-items:center;cursor:pointer;transition:background-color .15s}
.scene__play:hover{background:rgba(255,255,255,.12)}
.scene__play .i-play,.scene__play[aria-pressed="true"] .i-pause{display:none}
.scene__play[aria-pressed="true"] .i-play{display:block}
.scene__more{grid-area:more;align-self:end;background:none;border:0;color:#fff;cursor:pointer;text-align:right;
  font-family:var(--sans);font-weight:800;font-stretch:66%;text-transform:uppercase;font-size:clamp(18px,4.2cqw,28px);line-height:1;letter-spacing:-.01em}
.scene__more-arrow{display:inline-block;margin-left:.25em;transition:transform .2s cubic-bezier(.16,1,.3,1)}
.scene__more:hover .scene__more-arrow{transform:translateX(.2em)}
.scene__more:hover span:first-child{text-decoration:underline;text-underline-offset:.12em;text-decoration-thickness:2px}
.scene__note{grid-area:note;font-size:10px;letter-spacing:.04em;color:rgba(255,255,255,.75)}
.scene :is(.scene__nav,.scene__play,.scene__more):focus-visible{outline:2px solid var(--lime);outline-offset:3px}
```

Orden de foco: info (no enfocable) → ← → Pausar → "Ver …". El escenario está en `aria-hidden`.

### 3.7 Robot XL (viewBox `0 0 120 180`, = 2.5 × el de `ROBOT.md`, con más detalle)

Mismas proporciones y partes (pato bípedo, cabeza hundida, visor cobalto, ojos lima, antena con LED, pico que sujeta, alas-aleta, pies-paleta). Trazos: cuerpo/cabeza 3, patas/alas 2.5, visor/pico/emblema 2, detalles 1.5–2. Piezas en `<defs>` con prefijo `P` = `sb` | `sh` | `sl`:

```html
<g id="P-bot">
  <ellipse cx="60" cy="171" rx="33" ry="7" fill="#000" opacity=".3"/>
  <!-- cuerpo huevo -->
  <path d="M60 48.75C83.75 48.75 97.5 70 97.5 96.25C97.5 122.5 81.25 140 60 140C38.75 140 22.5 122.5 22.5 96.25C22.5 70 36.25 48.75 60 48.75Z" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="3" stroke-linejoin="round"/>
  <path d="M31 90Q60 82 89 90" fill="none" stroke="rgba(14,15,17,.16)" stroke-width="2"/>                 <!-- costura -->
  <path d="M27 104h6M27 110h6M87 104h6M87 110h6" stroke="rgba(14,15,17,.28)" stroke-width="2" stroke-linecap="round"/>  <!-- rejillas laterales -->
  <ellipse cx="60" cy="107.5" rx="23.75" ry="22.5" style="fill:var(--bot-belly,#F8F3E6)"/>
  <!-- cabeza -->
  <circle cx="60" cy="42.5" r="25" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="3"/>
  <circle cx="63.75" cy="18.75" r="3" fill="#3A3B40"/>
  <path d="M63.75 18.75c0-5 1.25-8.75 5-11.25" fill="none" stroke="#0E0F11" stroke-width="3" stroke-linecap="round"/>
  <circle class="bot__led-halo" cx="70" cy="6.25" r="8" fill="#B8E08C" opacity=".25"/>
  <circle cx="70" cy="6.25" r="4.5" fill="#B8E08C" stroke="#0E0F11" stroke-width="2"/>
  <!-- visor -->
  <rect x="36.25" y="31.25" width="47.5" height="13.75" rx="6.9" fill="#3B4FE0" stroke="#0E0F11" stroke-width="2"/>
  <path d="M41 34.5h17" stroke="rgba(255,255,255,.3)" stroke-width="2.5" stroke-linecap="round"/>
  <!-- pico superior -->
  <rect x="37.5" y="50" width="45" height="11.25" rx="5.6" style="fill:var(--bot-beak,#D9CFB6)" stroke="#0E0F11" stroke-width="2"/>
  <path d="M45 54h30" stroke="rgba(255,255,255,.35)" stroke-width="2" stroke-linecap="round"/>
</g>
<g id="P-bot-eyes"><circle cx="48.75" cy="38.1" r="6" fill="#B8E08C" opacity=".22"/><circle cx="71.25" cy="38.1" r="6" fill="#B8E08C" opacity=".22"/><circle cx="48.75" cy="38.1" r="3.5" fill="#B8E08C"/><circle cx="71.25" cy="38.1" r="3.5" fill="#B8E08C"/></g>
<g id="P-bot-leg-l"><rect x="41.25" y="130" width="12.5" height="25" rx="5" fill="#3A3B40" stroke="#0E0F11" stroke-width="2.5"/><circle cx="47.5" cy="145" r="3.75" fill="#5A5C64"/><rect x="30" y="152.5" width="30" height="13.75" rx="6.9" fill="#2A2B30" stroke="#0E0F11" stroke-width="2.5"/><path d="M36 156h18M38 160.5h14" stroke="rgba(237,237,237,.3)" stroke-width="1.5" stroke-linecap="round"/></g>
<g id="P-bot-leg-r"><rect x="66.25" y="130" width="12.5" height="25" rx="5" fill="#3A3B40" stroke="#0E0F11" stroke-width="2.5"/><circle cx="72.5" cy="145" r="3.75" fill="#5A5C64"/><rect x="60" y="152.5" width="30" height="13.75" rx="6.9" fill="#2A2B30" stroke="#0E0F11" stroke-width="2.5"/><path d="M66 156h18M68 160.5h14" stroke="rgba(237,237,237,.3)" stroke-width="1.5" stroke-linecap="round"/></g>
<g id="P-bot-wing-l"><path d="M27.5 73.75C15 78.75 11.25 96.25 17.5 106.25C21.25 111.25 28.75 107.5 30 98.75Z" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="2.5" stroke-linejoin="round"/></g>
<g id="P-bot-wing-r"><path d="M92.5 73.75C105 78.75 108.75 96.25 102.5 106.25C98.75 111.25 91.25 107.5 90 98.75Z" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="2.5" stroke-linejoin="round"/></g>
<g id="P-bot-beak"><rect x="41.25" y="60" width="37.5" height="7.5" rx="3.75" style="fill:var(--bot-beak2,#C4B898)" stroke="#0E0F11" stroke-width="2"/></g>
<g id="P-bot-collar"><path d="M36.25 61.25C42.5 73.75 77.5 73.75 83.75 61.25" fill="none" stroke="#3B4FE0" stroke-width="6" stroke-linecap="round"/></g>
<g id="P-ok"><circle r="11" fill="#B8E08C" stroke="#0E0F11" stroke-width="2"/><path d="M-5 .5l3.5 3.5 7-8" fill="none" stroke="#111214" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>
<g id="P-no"><circle r="11" fill="#FF7864" stroke="#0E0F11" stroke-width="2"/><path d="M-4.5 -4.5l9 9M4.5 -4.5l-9 9" stroke="#111214" stroke-width="2.5" stroke-linecap="round"/></g>
```

Los objetos del pico (`P-hold-card`, `P-hold-pkg`, `P-hold-mail`, `P-hold-mail-x`, `P-hold-chip`, `P-hold-scroll`, `P-hold-ticket`) se **copian tal cual** de `ROBOT.md` 1.3 (coordenadas 1×) y se colocan con `transform="translate(60 70) scale(2.5)"`. Los emblemas del pecho (`ROBOT.md` 1.5) también se reutilizan sin cambios dentro de `<g transform="translate(60 105)"><circle r="13" fill="#16171A" stroke="#0E0F11" stroke-width="2"/><g transform="scale(2.5)" fill="none" stroke="#B8E08C" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">ICONO</g></g>`.

Plantilla de figura (orden de dibujo obligatorio):

```html
<svg class="actor__fig bot bot--sky" viewBox="0 0 120 180" focusable="false">
  <g class="bot__rig">
    <use class="bot__leg bot__leg--l" href="#P-bot-leg-l"/>
    <use class="bot__leg bot__leg--r" href="#P-bot-leg-r"/>
    <use href="#P-bot"/>
    <use class="bot__eyes" href="#P-bot-eyes"/>
    <rect class="bot__scan" x="36.25" y="31.25" width="47.5" height="13.75" rx="6.9" fill="#fff" opacity="0"/>
    <!-- solo repartidores: <use href="#P-bot-collar"/> -->
    <use class="bot__wing bot__wing--l" href="#P-bot-wing-l"/>
    <use class="bot__wing bot__wing--r" href="#P-bot-wing-r"/>
    <g class="bot__badge" transform="translate(60 105)">…emblema…</g>
    <use class="bot__hold" data-obj="card" href="#P-hold-card" transform="translate(60 70) scale(2.5)"/>   <!-- uno por objeto que el actor llega a sujetar -->
    <use class="bot__beak-lo" href="#P-bot-beak"/>
    <g class="bot__mark bot__mark--ok" transform="translate(97 28)"><use href="#P-ok"/></g>
    <g class="bot__mark bot__mark--no" transform="translate(97 28)"><use href="#P-no"/></g>
  </g>
</svg>
```

Variantes y orígenes (en `carousel.css`, válidos para las tres escenas):

```css
.bot--cream{--bot-shell:#EFE6D2;--bot-belly:#F8F3E6;--bot-beak:#D9CFB6;--bot-beak2:#C4B898}
.bot--sky{--bot-shell:#8FC3E9;--bot-belly:#BCDDF4;--bot-beak:#6FA9D8;--bot-beak2:#5A93C4}
.bot--lavender{--bot-shell:#B8B3EA;--bot-belly:#D4D1F3;--bot-beak:#9A94DA;--bot-beak2:#857ECB}
.bot--graphite{--bot-shell:#3A3B40;--bot-belly:#EFE6D2;--bot-beak:#55575F;--bot-beak2:#45474E}
.bot__rig{transform-origin:60px 165px}
.bot__wing--l{transform-origin:27.5px 75px}.bot__wing--r{transform-origin:92.5px 75px}
.bot__beak-lo{transform-origin:60px 60px}
.bot__hold,.bot__mark{opacity:0;transition:opacity .25s}
.bot__mark{transform:scale(.6);transform-origin:97px 28px;transition:opacity .25s,transform .3s cubic-bezier(.16,1,.3,1)}
```

Poses (solo `transform`/`opacity`; todas pausan con `[data-paused]` y se anulan con `[data-static]`):

| `data-pose` | Qué hace | CSS |
|---|---|---|
| `idle` (por defecto en el centro) | respira y parpadea | `.actor[data-pos="center"] .bot__rig{animation:cr-breathe 3.4s ease-in-out infinite}` · `.actor[data-pos="center"] .bot__eyes{animation:cr-blink 5s steps(1,end) infinite}` · `@keyframes cr-breathe{50%{transform:scale(1.012,1.02)}}` · `@keyframes cr-blink{0%,92%,100%{opacity:1}93%,96%{opacity:0}}`. Solo el actor central anima (los laterales están quietos). |
| `hold` | sujeta el objeto de `data-obj` con el pico | `.actor[data-obj~="card"] .bot__hold[data-obj="card"]{opacity:1}` (una regla por token) + `.actor[data-pose="hold"] .bot__beak-lo{transform:translateY(1.5px)}`; al entrar, el pico se abre y cierra: `animation:cr-beak .6s linear` (`0%,20%{none}35%,50%{translateY(6px)}65%,100%{none}`) y el objeto aparece con `transition-delay:.35s`. |
| `work` | teclea con el ala derecha, el visor hace un barrido | `.bot__wing--r{animation:cr-type .3s ease-in-out .4s 3}` (`50%{transform:rotate(-24deg)}`) · `.bot__scan{animation:cr-scan 1.2s ease-in-out .3s 2}` (`50%{opacity:.35}`). Sujeta además el objeto de `data-obj` si lo hay. |
| `approve` | ala derecha arriba, marca ✓ junto a la cabeza | `.bot__wing--r{transform:rotate(-70deg)}` · `.bot__mark--ok{opacity:1;transform:scale(1)}` (retardo .35 s). |
| `reject` | igual con ✕ | `.bot__mark--no{opacity:1;transform:scale(1)}` y `.bot__rig{animation:cr-shake .4s ease-in-out .3s}` (`25%{rotate(-2deg)}75%{rotate(2deg)}`). |
| `on` | figura-objeto que "enciende" | la escena lo define (`<id>.css`): pantallas/aros con `opacity` 0→1 (`transition-delay:.3s`). |
| `alert` | figura-objeto con aviso | `.fig__ping{animation:cr-ping 1s cubic-bezier(.16,1,.3,1) .3s 2}` (`from{transform:scale(.8);opacity:1}to{transform:scale(1.6);opacity:0}`) sobre un `<circle>` lima. |
| `bounce` | el correo malicioso choca y rebota (harness 6) | `.fig__bad{animation:cr-bounce 1.2s cubic-bezier(.4,0,.2,1) .2s both}` (`0%{translate(-70px,20px);opacity:0}10%{opacity:1}55%{translate(-6px,0)}70%{translate(-26px,14px) rotate(-18deg)}100%{translate(-34px,34px) rotate(-30deg);opacity:1}`) + `.fig__flag{opacity:1;transition-delay:1.3s}`. |

Humanos y figuras-objeto usan los mismos `data-pose`/`data-obj`, pero sus elementos son `.actor__obj[data-obj]` (overlays en `svg.actor__ov` o dentro de su propio SVG): `.actor__obj{opacity:0;transform:translateY(6px);transition:opacity .28s var(--ease-out) .3s,transform .28s var(--ease-out) .3s}` · `.actor[data-obj~="plan"] .actor__obj[data-obj="plan"]{opacity:1;transform:none}`. Los overlays van arriba a la derecha de la figura (zona `translate(88 18)` del viewBox 120×180), tamaño ≈ 34×34, con el mismo estilo que los props de hoy (relleno `#EDEDED`, trazo `#0E0F11` 2, acentos cobalto/lima).

### 3.8 Móvil (`@media (max-width:760px)`) y 360 px

```css
@media (max-width:760px){
  .win__panel[data-panel="scene"] .scene{height:clamp(420px,120vw,500px)}
  .actor{--aw:32cqw;bottom:36%}
  .actor--human{--aw:28cqw}
  .actor[data-pos="center"]{--fs:1.25}
  .actor[data-pos="left"]{--fx:-36cqw;--fs:.5;--fo:.8}
  .actor[data-pos="right"]{--fx:36cqw;--fs:.5;--fo:.8}
  .actor[data-pos="back"]{--fo:0}
  .actor[data-pos="g1"]{--fx:-33cqw;--fs:.7}.actor[data-pos="g2"]{--fx:-11cqw;--fs:.7}.actor[data-pos="g3"]{--fx:11cqw;--fs:.7}.actor[data-pos="g4"]{--fx:33cqw;--fs:.7}
  @keyframes cr-bump{0%{transform:translate(-50%,0) scale(1.25)}40%{transform:translate(-50%,-1.5cqh) scale(1.3)}100%{transform:translate(-50%,0) scale(1.25)}}
  .scene__ghost{top:12%}
  .scene__ui{grid-template-columns:1fr;grid-template-areas:"info" "ctl" "more" "note";gap:8px;padding:40px 16px 12px;align-items:start}
  .scene__more{text-align:left;font-size:20px}
  .scene__ui::before{-webkit-mask-image:linear-gradient(to top,#000 70%,transparent);mask-image:linear-gradient(to top,#000 70%,transparent)}
}
@media (max-width:420px){.scene__note{display:none}}
```

Resultado a 360 × 460: centro 40 cqw = 144 px de ancho × 216 px de alto (≈ 47 % del alto; cabeza a ~80 px del borde), laterales 16 cqw ≈ 58 px (≈ 19 % del alto), sin `back`. **Sin scroll horizontal**: todo es `transform` dentro de `.scene__stage{overflow:hidden}`; `document.documentElement.scrollWidth === 360`.

`@supports not (width:1cqw)`: `.actor{--aw:17%}` y `--fx` en `%` (`±31%`) — la escena sigue legible.

### 3.9 Reduced motion

```css
@media (prefers-reduced-motion:reduce){
  .scene *{transition:none!important;animation:none!important}
  .scene[data-static] .scene__ghost>span,.scene[data-static] .actor[data-swap]{animation:none}
}
.scene[data-static] .scene__listhead,.scene[data-static] .scene__steps{display:block}
.scene[data-static]{display:grid;grid-template-rows:minmax(0,1fr) auto}      /* el escenario arriba, la lista debajo con scroll propio (max-height:40%) */
.scene[data-static] .scene__stage{position:relative}
.scene[data-static] .scene__steps{max-height:40%;overflow:auto;margin:0;padding:8px 16px 12px 36px;font-size:13px;line-height:1.35;background:var(--panel)}
.scene[data-static] .scene__listhead{margin:0;padding:10px 16px 0;font-size:10px;background:var(--panel)}
.scene[data-paused] .actor *,.scene[data-paused] .fig__ping,.scene[data-paused] .fig__bad{animation-play-state:paused}
```

(La regla global de `styles.css` `.01ms` sigue aplicando; aquí se anula del todo para que el carrusel salte de paso sin movimiento.)

---

## 4. Tablas por escena

Convenciones: "Centro" = `data-actor` del paso; Objeto/gesto = `data-pose` + `data-obj`; subtítulo = el `li` existente (no se toca); tono = `data-tone` de la figura. Títulos cortos: ≤ 4 palabras, derivados del subtítulo, nuevos (`*T#`).

### 4.1 `bi-office` (`#lab-bi-agents`, prefijo `sb`, `data-goto-tab="team"`) · 10 pasos

Marca: `sbBrand` "Equipo de agentes · Power BI" / "Agent team · Power BI". Enlace: `sbMore` "Ver el equipo" / "See the team".

Elenco (orden DOM): `rodrigo` night (`wave.webp`) · `orch` cobalt (graphite + collar, tablilla) · `analyst` sand (cream, barras) · `engineer` sky (sky, rejilla) · `ux` lavender (lavender, lápiz) · `doc` sand (cream, documento) · `build` graphite (figura-objeto: gabinete con dos pantallas, barras `.bld__fill`, rótulo `PBIR · TMDL`, salida con paquete `PBIP`) · `reviewer` sky (sky, sello; objetos `pkg`) · `screen` graphite (figura-objeto: pantalla grande con dashboard esquemático `.scr__on`, 3 tarjetas + barras + línea, sin números). Etiquetas nuevas: `sbA_build` "Generadores" / "Generators" (l.228), `sbA_screen` "Power BI" / "Power BI" (l.230).

| # | dur | Centro | Pose / objetos | Título ES (`sbT#`) | Título EN | Subtítulo (`sbS#`, existente) | Tono |
|---|---|---|---|---|---|---|---|
| 1 | 2.4 | rodrigo | `approve` · `plan` (overlay: documento con ✓ lima; `G0` en un chip) | Plan aprobado (G0) | Plan approved (G0) | El orquestador entrevista a Rodrigo, que revisa y aprueba el plan (G0) | night |
| 2 | 2 | orch | `hold` · `card` (tarjeta de trabajo en el pico) + overlay `kanban` (`G1`–`G2`) | Reparto por etapas | Work by stage | El orquestador reparte el trabajo por etapas | cobalt |
| 3 | 1.8 | analyst | `work` · `card` | Insights y KPIs | Insights and KPIs | Analista de datos: insights y KPIs | sand |
| 4 | 1.8 | engineer | `work` · `card` | Modelo, DAX y cuadre | Model, DAX, reconciliation | Data engineer: modelo, DAX y cuadre contra la fuente | sky |
| 5 | 1.8 | ux | `work` · `card` | Diseño y layout | Design and layout | UX/UI: diseño y layout revisados | lavender |
| 6 | 1.8 | doc | `work` · `card` | Manual y diccionario | Manual and dictionary | Documentador: manual y diccionario de datos | sand |
| 7 | 2.0 | build | `on` · `pkg` (las barras se llenan `scaleX`, sale el paquete `PBIP`) | Construcción PBIR · TMDL | Build PBIR · TMDL | Los generadores construyen el reporte (PBIR · TMDL) | graphite |
| 8 | 2.0 | reviewer | `reject` · `pkg` (paquete en el pico con ✕) | Entrega rechazada | Delivery rejected | El revisor rechaza la entrega y la devuelve | sky |
| 9 | 2.0 | reviewer | `approve` · `pkg` (✓; mismo actor: `data-swap`, cambia la marca) | QA y aceptación | QA and acceptance | Corrección, QA y el revisor acepta | sky |
| 10 | 2.4 | screen | `on` · — (el dashboard enciende; chip `G8`) | Publicado en Power BI | Published in Power BI | G8: etapa final, publicación en Power BI | graphite |

La columna `dur` muestra el `data-dur` que ya está en el HTML (no se cambia). Los chips `G0…G8` son el único kanban que queda: un overlay pequeño (9 cuadritos) junto al actor central en los pasos que citan una etapa (1: G0; 2: G1–G2; 3: G3; 4: G1–G2; 5: G4; 6: G7; 7: G5; 9: G6; 10: G8), como hoy. Si al constructor le cuesta el overlay, lo omite: no es un hecho adicional, es decoración.

### 4.2 `harness-rpg` (`#lab-harness`, prefijo `sh`, `data-goto-tab="arch"`) · 8 pasos

Marca: `shBrand` "Harness de incidentes de datos" / "Data-incident harness". Enlace: `shMore` "Ver arquitectura" / "See the architecture".

Elenco (orden DOM): `board` graphite (figura-objeto: tablero de misiones con gancho, sobre `mail`, triángulo de alerta `.fig__ping`; etiqueta reutiliza `shP_inbox` "Correo o alerta") · `triage` sky (sky, lente + escáner en el ala; objeto `mail-x`) · `orch` cobalt (graphite + collar, tablilla + bastón; objetos `mail`, `scroll`) · `h_model` sand (cream, cubo; `chip`) · `h_pipe` sky (sky, eslabón; `chip`) · `h_code` lavender (lavender, `</>`; `chip`) · `h_lake` sand (cream, gota; `chip`) · `shield` graphite (figura-objeto: arco cobalto con borde lima discontinuo, icono "lápiz tachado" `nowrite`, sobre rojo `.fig__bad` y banderita `.fig__flag`; etiqueta reutiliza `shP_shield` "Solo lectura") · `report` graphite (figura-objeto: mesa con pergamino que se despliega `scaleY`, tres renglones, flecha de reversa, ✓; etiqueta reutiliza `shP_report` "Informe") · `rodrigo` night (`wave.webp`; overlays `scroll` con ✓ y `wrench`). Las etiquetas `shA_human` (Rodrigo) y `shP_archive` quedan: la segunda ya no se usa en el fragmento, se conserva en `EN` sin daño. Fantasma del paso 4: `shA_squad` "Especialistas" / "Specialists" (l.207 "cuatro especialistas"). HUD `ul.scene__hud` con los seis códigos, acumulativo: 2 `budget`, 3 `scope`, 5 `read_only`, 6 `untrusted_input` + `no_send`, 7 `privacy`.

| # | dur | Centro | Pose / objetos | Título ES (`shT#`) | Título EN | Subtítulo (`shS#`) | Tono |
|---|---|---|---|---|---|---|---|
| 1 | 2.0 | board | `alert` · `mail` (el sobre baja al gancho, la alerta hace ping ×2) | Nueva misión | New mission | Llega un correo o alerta: nueva misión | graphite |
| 2 | 2.5 | triage | `work` · `mail-x` (el escáner barre; sobre gris en el pico; overlay `archive`: cofre) | Triage y archivo | Triage and archive | Triage clasifica el correo; lo no relacionado se archiva | sky |
| 3 | 2.0 | orch | `hold` · `mail` + overlay `plan` (mapa con 4 marcas en cascada) | Plan de investigación | Investigation plan | El orquestador arma el plan de investigación | cobalt |
| 4 | 2.5 | h_model (`data-also="h_pipe h_code h_lake"`) | `work` · `chip` en los cuatro (el motor aplica pose/obj a todo el grupo cuando hay `data-also`); iluminación en cascada 0/120/240/360 ms vía `--d` | Cuatro en paralelo | Four in parallel | Cuatro especialistas investigan en paralelo | sand |
| 5 | 2.0 | shield | `on` · `nowrite` (el escudo sube y se queda; icono lápiz tachado aparece y se desvanece) | Solo lectura | Read-only | Escudo de solo lectura: investigan, no ejecutan | graphite |
| 6 | 2.5 | shield | `bounce` · `bad flag` (mismo actor: `data-swap`; el sobre rojo choca y cae; bandera) | Correo malicioso rebota | Malicious email bounces | Un correo malicioso rebota: se reporta y no se obedece | graphite |
| 7 | 2.0 | report | `on` · `scroll` (el pergamino se despliega con tres renglones y la flecha de reversa) | Informe con reversa | Report with rollback | Informe: evidencia, causa raíz y plan con reversa | graphite |
| 8 | 2.5 | rodrigo | `approve` · `scroll wrench` (pergamino con ✓ y llave inglesa como overlays) | Revisión y corrección | Review and fix | Rodrigo revisa el informe y aplica la corrección | night |

Prohibido (igual que en `PLAN.md`): nombres de modelos, P1–P4, espacios de trabajo, tiempos, USD, porcentajes, "2 días".

### 4.3 `hotel-lobby` (`#lab-hotel`, prefijo `sl`, `data-goto-tab="arch"`) · 8 pasos

Marca: `slBrand` "Concierge del hotel" / "Hotel concierge". Enlace: `slMore` "Ver arquitectura" / "See the architecture".

Elenco (orden DOM): `guest` moss (humano dibujado de hoy ×2.5, gorra lima; overlays `b1` burbuja con cama y dos lunas, `b3` burbuja con factura) · `clf` cobalt (graphite + collar, campanilla `.bell` en el pecho o como overlay; overlays `route-avail`, `route-bill`: flecha cobalto hacia el icono de calendario / factura) · `avail` sky (sky, calendario; objeto `ticket`; overlays `sheets` tablet verde con hilo, `gear`, `mem` tres puntos, `b2` burbuja con cama + ✓) · `bill` lavender (lavender, factura; objeto `ticket`; overlays `src-hotel` carpeta con edificio, `mem`, `b4` formulario de 5 renglones vacíos) · `resv` sand (cream, llave; nunca al centro: aparece como `back`/lateral) · `rodrigo` night (`about.webp`; overlay `config` tablero con tres tarjetas y nueve puntos lima en cascada). Las herramientas Tavily y Wikipedia **no aparecen** (ningún paso las usa; antes eran decorado de la repisa). La etiqueta `slA_clf` sigue siendo "Clasificador".

| # | dur | Centro | Pose / objetos | Título ES (`slT#`) | Título EN | Subtítulo (`slS#`) | Tono |
|---|---|---|---|---|---|---|---|
| 1 | 2.5 | guest | `idle` · `b1` | Pregunta por una doble | Asks about a double | Un huésped pregunta por una habitación doble | moss |
| 2 | 2.0 | clf | `work` · `route-avail` (campanilla ±8° ×2) | Clasifica: disponibilidad | Classifies: availability | Recepción clasifica la intención: disponibilidad | cobalt |
| 3 | 2.5 | avail | `work` · `ticket sheets gear mem` | Consulta Google Sheets | Queries Google Sheets | Disponibilidad consulta Google Sheets con function calling | sky |
| 4 | 2.0 | avail | `approve` · `b2` (mismo actor: `data-swap`) | Habitación disponible | Room available | Responde con la habitación disponible | sky |
| 5 | 2.0 | guest | `idle` · `b3` | Pide factura | Asks for an invoice | El huésped pide factura de su estancia anterior | moss |
| 6 | 2.0 | clf | `work` · `route-bill` | Clasifica: facturación | Classifies: billing | Recepción clasifica: facturación (CFDI) | cobalt |
| 7 | 2.0 | bill | `work` · `ticket src-hotel mem b4` | Datos del CFDI | CFDI details | Facturación pide los datos del CFDI | lavender |
| 8 | 2.0 | rodrigo | `on` · `config` (el tablero enciende con los nueve puntos en cascada; Rodrigo **no aprueba conversaciones**: nada de marca ✓) | Diseño de cada agente | Each agent's design | Rodrigo diseña y configura cada agente: persona, reglas y herramientas | night |

Prohibido: nombres de personas de la recreación, fechas, tarifas, nombre del hotel dentro del fragmento, modelo de IA, cualquier "aprobar" de Rodrigo.

---

## 5. Instrucciones por rol

### 5.1 Constructor del motor + `bi-office` (primero; los otros dos arrancan cuando entregue el motor)

1. Escribe `assets/site/scenes/carousel.css` (sección 1.5, 2, 3) y `carousel.js` (1.4). Verifica tamaños (< 16 KB / < 12 KB).
2. Reescribe `tools/scenes/bi-office.html` según 1.2 y 4.1: `<defs>` con prefijo `sb-` (robot XL 3.7, objetos de `ROBOT.md` 1.3 a 1×, `sb-ok`, `sb-no`), 9 figuras en el orden del elenco, controles, lista de pasos con los atributos nuevos, `scene__titles`. Conserva los 10 `li` de hoy (texto, `data-dur`, `data-i18n`).
3. Reescribe `assets/site/scenes/bi-office.css` (solo lo de 1.6) y `tools/scenes/bi-office.en.json` (claves de hoy + `sbBrand`, `sbMore`, `sbA_build`, `sbA_screen`, `sbT1…sbT10`).
4. Actualiza `tools/scenes/preview-bi-office.html`: `<link>` a `carousel.css` y `bi-office.css`; el `<script>` dinámico carga `carousel.js` (y nada más). Mantén los botones ES/EN y 360 px.
5. Verifica (5.6) con un servidor temporal y Playwright; mira las capturas. Entrega: lista de archivos, capturas y desviaciones.

### 5.2 Constructores en paralelo (`harness-rpg`, `hotel-lobby`)

Solo escriben: `tools/scenes/<id>.html`, `assets/site/scenes/<id>.css`, `tools/scenes/<id>.en.json`, `tools/scenes/preview-<id>.html`. No tocan el motor; si el motor no cubre algo, lo resuelven en su `<id>.css` dentro del límite de 4 KB y lo anotan en la entrega (el integrador decide si lo sube al motor).

1. Fragmento según 1.2 y la tabla 4.2 / 4.3: `<defs>` con prefijo `sh-` / `sl-` (los `id` no pueden chocar entre escenas porque las tres viven en `index.html`), figuras en el orden del elenco, controles idénticos a los del contrato (copiar de `bi-office.html` cuando exista), lista con atributos, `scene__titles` (y `scene__ghosts` en harness).
2. Figuras-objeto (harness: `board`, `shield`, `report`): mismo contrato de figura; dibujo en viewBox 120×180 con la base en y≈165 y el mismo lenguaje de los props de hoy (`#2A2B30`/`#34353B`, contornos `rgba(237,237,237,.22)`, acentos cobalto/lima, error `#FF7864`).
3. Huésped: el SVG humano de hoy envuelto en `<g transform="scale(2.5)">` dentro de un viewBox 120×180; overlays como `.actor__obj` dentro del mismo SVG.
4. `<id>.en.json`: todas las claves del fragmento (las de hoy + `*Brand`, `*More`, `*T1…*TN`, `shA_squad`). Validar con `python -I -c "import json,sys;json.load(open(sys.argv[1],encoding='utf-8'))" archivo`.
5. Preview: igual que 5.1 paso 4. Verificación 5.6 con su propio puerto (harness 8011, hotel 8012) para no chocar; cerrar el servidor al terminar.

### 5.3 Integrador

1. Pegar los tres fragmentos en `index.html` con el script de reemplazo (5.4). Comprobar `grep -c 'data-panel="scene"' index.html` = 3.
2. `<head>`: sustituir los tres `<link>` de escenas por `carousel.css?v=20261026` + los `<id>.css?v=20261026` que existan (en ese orden). Scripts: quitar `bi-office.js`, `harness-rpg.js`, `hotel-lobby.js`; añadir `<script src="assets/site/scenes/carousel.js?v=20261026" defer></script>` después de `main.js`. Subir `main.js?v=20261026` (hoy `20261024`) porque cambia `EN`. `styles.css` solo cambia si hace falta (hoy `.win__panel[data-panel="scene"]{padding:0;overflow:hidden}` ya existe en los dos bloques).
3. Borrar `assets/site/scenes/bi-office.js`, `harness-rpg.js`, `hotel-lobby.js` y cualquier `<id>.css` vacío.
4. `main.js`: pegar las claves nuevas de los tres `.en.json` dentro de `EN` (no duplicar las existentes; comprobar `Object.keys(EN)` sin duplicados con el script del scratchpad). El diálogo "Saber más" no cambia (sigue clonando `.scene__steps` y `.scene__listhead`).
5. `CLAUDE.md`: tabla (`assets/site/scenes/`: motor `carousel.js/css` + `<id>.css`; `tools/scenes/`: `CAROUSEL.md` manda sobre `PLAN.md`/`ROBOT.md` en escenario y coreografía) y estado del día. Añadir en `PLAN.md` y `ROBOT.md` una línea al inicio: "Superseded en escenario/coreografía por `CAROUSEL.md` (2026-10-26); los hechos y el diseño del robot siguen vigentes".
6. Verificación completa (5.6) sobre `index.html`, no solo previews. **Sin commit.**

### 5.4 Script de reemplazo (correr con `python -I` desde la raíz del repo)

```python
import re,io
src=io.open('index.html',encoding='utf-8').read()
for sid in ('bi-office','harness-rpg','hotel-lobby'):
    frag=io.open(f'tools/scenes/{sid}.html',encoding='utf-8').read().rstrip('\n')
    pat=re.compile(r'<div class="win__panel" data-panel="scene">\n  <div class="scene scene--'+re.escape(sid)+r'".*?\n</div>',re.S)
    src,n=pat.subn(lambda m:frag,src,count=1); assert n==1,sid
io.open('index.html','w',encoding='utf-8',newline='\n').write(src)
```

### 5.5 Preview (`tools/scenes/preview-<id>.html`)

Mismo archivo de hoy con tres cambios: `<link rel="stylesheet" href="assets/site/scenes/carousel.css">` + `<link … href="assets/site/scenes/<id>.css">` (si existe); el script dinámico apunta a `assets/site/scenes/carousel.js`; `EN.tScene='In action'` se mantiene. El preview carga el fragmento con `fetch`, así que necesita servidor: `python tools/serve.py 8010` (o `python -m http.server 8010` desde la raíz) y cerrarlo al terminar (`taskkill` del PID o Ctrl+C). El servidor del sitio no está corriendo.

### 5.6 Verificación con Playwright

Guardar en `C:\Users\RMCORTES\AppData\Local\Temp\claude\carrusel\shots-<id>.js`; capturas en `C:\Users\RMCORTES\AppData\Local\Temp\claude\carrusel\<id>-<desk|m360>-p<N>.png` (una por paso, tomada 900 ms después de entrar al paso, usando las flechas para avanzar: así cada captura muestra el estado asentado) + `<id>-static.png` (reduced motion) + `<id>-en-p1.png`. **Mirar las capturas**, no solo generarlas: fondo del tono correcto, fantasma completo (sin corte), centro nítido y laterales desenfocados, controles legibles, nada tapado.

```js
const { chromium } = require('C:/Users/RMCORTES/AppData/Roaming/npm/node_modules/@microsoft/powerbi-report-authoring-cli/node_modules/playwright');
const ID = 'bi-office', PORT = 8010, OUT = 'C:/Users/RMCORTES/AppData/Local/Temp/claude/carrusel/';
const URL = `http://127.0.0.1:${PORT}/tools/scenes/preview-${ID}.html`;   // integrador: http://127.0.0.1:PORT/index.html y scroll a #lab-…
(async () => {
  const b = await chromium.launch({ channel: 'msedge' });
  for (const [w, h, tag] of [[1200, 800, 'desk'], [360, 760, 'm360']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    const errors = []; p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await p.goto(URL); if (tag === 'm360') await p.click('#pv-w');
    await p.waitForFunction(() => document.querySelector('.scene')?.getAttribute('data-step') !== '0');
    const N = await p.evaluate(() => document.querySelectorAll('.scene__steps li').length);
    await p.click('.scene [data-play]');                                  // pausa: avanzamos a mano
    for (let i = 1; i <= N; i++) {
      await p.waitForTimeout(900);
      await p.locator('.win').screenshot({ path: `${OUT}${ID}-${tag}-p${i}.png` });
      const info = await p.evaluate(() => { const s = document.querySelector('.scene'), g = s.querySelector('.scene__ghost'); return { step: s.dataset.step, tone: s.dataset.tone, ghost: g.textContent, fits: g.scrollWidth <= g.clientWidth, center: s.querySelector('[data-pos="center"],[data-pos="g1"]')?.dataset.actor }; });
      console.log(tag, info);
      if (i < N) await p.click('.scene [data-next]');
    }
    console.log(tag, 'scrollWidth', await p.evaluate(() => document.documentElement.scrollWidth), 'errors', errors);
    await p.close();
  }
  const ctx = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1200, height: 800 } });
  const p = await ctx.newPage(); await p.goto(URL); await p.waitForTimeout(800);
  console.log('static', await p.evaluate(() => { const s = document.querySelector('.scene'); return [s.hasAttribute('data-static'), s.dataset.step, !s.querySelector('.scene__steps').hidden]; }));
  await p.locator('.win').screenshot({ path: `${OUT}${ID}-static.png` });
  await p.click('.scene [data-next]'); await p.waitForTimeout(200);
  console.log('static next →', await p.evaluate(() => document.querySelector('.scene').dataset.step));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
```

Greps de limpieza (desde la raíz):
- `grep -nE "<script|<style|onclick|@import|https?://" tools/scenes/*.html assets/site/scenes/*.css` → solo la `url("data:image/svg+xml…xmlns='http://www.w3.org/2000/svg'…")` del grano en `carousel.css`.
- `grep -nE "url\(" assets/site/scenes/*.css` → solo esa misma línea.
- `grep -niE "duck|hugging|pollen|nvidia|toonhub|USD|haiku|sonnet|gpt|cimmyt|workspace|laura|lorena" tools/scenes/*.html tools/scenes/*.json assets/site/scenes/*` → sin resultados.
- `grep -nE "will-change|animation[^;]*(left|top|width|height)" assets/site/scenes/*.css` → sin resultados.
- `grep -n "data-more" tools/scenes/*.html` → sin resultados (el atributo es de "Saber más").

### 5.7 Criterios de aceptación

1. **Propósito y honestidad:** los N subtítulos, su orden, `data-dur` y `data-i18n` son idénticos a los de hoy (diff de los `li` = solo atributos nuevos). Títulos, marca y etiquetas nuevas derivan de hechos ya citados en `PLAN.md`. Sin cifras, nombres de organización, modelos, personas, workspaces ni el nombre del robot de referencia. La nota "Ilustración del flujo · sin datos reales" está visible (o en la lista estática).
2. **Carrusel:** en cada paso el actor de la tabla está al centro (escala 1.68 / 1.25, sin blur, z 20), el anterior a la izquierda y el siguiente a la derecha (blur 2 px, .85), un cuarto detrás (blur 4 px); el fondo es el tono del actor con transición de 650 ms; el fantasma dice el rol (o `scene__ghosts`) completo, sin corte; "Paso n/N", título y subtítulo coinciden; en pasos consecutivos del mismo actor el centro no se mueve y cambia el objeto/gesto.
3. **Controles:** ← → cambian de paso, pausan el autoplay y respetan el bloqueo de 650 ms; Pausar/Reproducir funciona y es coherente con `aria-pressed`; "Ver …" activa la pestaña correcta de la misma ventana (`aria-selected="true"` en el botón de pestaña y panel visible) y mueve el foco a ella; teclado: Tab llega a ←, →, Pausar, Ver; flechas del teclado en los botones de navegación.
4. **Autoplay y pausas:** arranca al 45 % visible; espera `data-dur + 0.65 s` por paso; se pausa fuera de viewport, con pestaña del navegador oculta y con otra pestaña de la ventana; al volver reanuda desde el paso actual; `aria-live` solo cambia por paso.
5. **Reduced motion:** sin autoplay ni transiciones; paso 1; lista completa visible; flechas y Reproducir funcionan.
6. **360 px:** `scrollWidth === 360`; centro ≈ 45–60 % del alto, laterales ≈ 15–20 %; subtítulo ≥ 14 px; título ≥ 12 px; controles ≥ 40 px; enlace visible; nada se corta.
7. **i18n:** ES ⇄ EN cambia marca, fantasma, título, subtítulo, etiquetas, enlace, botones, contador y pestaña sin reiniciar ni mover el carrusel; `Object.keys(EN)` sin duplicados; cada `data-i18n` del fragmento existe en `EN`.
8. **CSP y limpieza:** consola sin errores; greps de 5.6 limpios; cero `<script>`/`<style>` inline, cero hosts externos; `carousel.js` < 12 KB, `carousel.css` < 16 KB, `<id>.css` < 4 KB, fragmentos < 32 KB.
9. **Rendimiento:** DevTools Performance (móvil emulado, CPU ×4): cambio de paso sin *layout* recurrente (solo la medición única del fantasma); animaciones solo `transform`/`opacity`/`filter`/`background-color`; sin `will-change`; idle solo en el actor central; nada anima con `data-paused`.
10. **Sprite-ready:** cada figura conserva `data-actor` e `<img data-sprite hidden>`; con un `src` de prueba la imagen sustituye al SVG y la figura sigue viajando (el motor mueve el `figure`).
11. **Integración:** `index.html` con 3 paneles `data-panel="scene"`, un solo `carousel.js`, sin enlaces a JS borrados, versiones `?v=20261026` en `carousel.*`, `<id>.css` y `main.js`; "Saber más" sigue mostrando la lista de pasos; anclas del CV (`ai-lab, capacidades, lab-hotel, lab-mcp, lab-rag, lab-fabric, lab-auto, lab-langgraph, tsp, dashboards`) intactas; `CLAUDE.md` al día.
