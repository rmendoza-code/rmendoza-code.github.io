> Superseded en escenario/coreografía por `CAROUSEL.md` (2026-10-26); los hechos y el diseño del robot siguen vigentes.

# ROBOT — Agentes como robots-pato y coreografía "van por su orden y regresan a trabajar"

Complemento de `PLAN.md` para las tres escenas de la pestaña "En acción" (`bi-office`, `harness-rpg`, `hotel-lobby`). Lo escribió el planificador; lo ejecutan **tres constructores en paralelo** (uno por escena) y el orquestador integra al final (sección 4). Todo lo que no se menciona aquí sigue valiendo como está en `PLAN.md`.

**Qué cambia**
1. Los **agentes de IA** (todos los `data-actor` salvo `rodrigo` y `guest`) dejan de ser personas con visor y pasan a ser **robots bípedos tipo pato**: diseño vectorial propio (sección 1).
2. Los robots **caminan con balanceo (waddle)** a recoger su orden de trabajo (tarjeta, sobre, ficha, paquete, ticket), la **sujetan con el pico** y **regresan a su puesto** a trabajar (secciones 2 y 3).

**Qué no cambia (reglas duras)**
- Hechos, pasos, roles, etiquetas de rol, subtítulos ES/EN, duraciones de los pasos (`data-dur`), prefijos i18n, claves `*.en.json`. Ningún subtítulo necesita cambiar con esta coreografía; si un constructor cree que sí, lo deja igual y lo anota en su entrega.
- Rodrigo (`wave.webp` / `about.webp`) y el Huésped (humano dibujado, sin visor) siguen idénticos.
- Contrato de actor: `<figure class="actor" data-actor="…" style="--x;--y">` con `<img data-sprite hidden alt="" width="48" height="72">` y `.actor__fig` (viewBox `0 0 48 72`); etiqueta `.actor__tag` con `data-i18n`.
- Solo `transform`/`opacity` animan. `data-paused` detiene todo; reduced-motion muestra el estado final estático; 360 px sin scroll horizontal; CSP sin `<script>`/`<style>` inline ni hosts externos. El JS **no cambia** (sigue escribiendo solo `data-step`).
- Nada de nombres de organización, cifras, modelos ni datos reales. Tampoco el nombre del robot que inspira este diseño ni el de sus fabricantes en `index.html`, CSS, JS o fragmentos: solo aparece en este documento como referencia.

Referencia de inspiración (solo lo que dice el pedido, no se afirma nada más): robot bípedo de escritorio (~25 cm) con forma de pato redondeada y amigable, pico articulado que sujeta objetos, andar balanceado, colores Cream, Graphite, Lavender y Sky, presentado en el keynote de NVIDIA GTC Berlin (2026-10-21) por Hugging Face / Pollen Robotics. **No se duplica**: ni su silueta, ni sus proporciones, ni su imagen, ni su marca (sección 1.6).

---

## 1. Diseño del robot-agente

### 1.1 Paleta (derivada de los 4 colores, armonizada con los tokens del sitio)

| Token CSS | Valor | Uso |
|---|---|---|
| `--bot-shell` Cream | `#EFE6D2` | carcasa (cuerpo, cabeza, alas) del especialista por defecto |
| `--bot-shell` Sky | `#8FC3E9` | carcasa alternativa |
| `--bot-shell` Lavender | `#B8B3EA` | carcasa alternativa (desaturado del cobalto `#3B4FE0`, por eso armoniza) |
| `--bot-shell` Graphite | `#3A3B40` | carcasa de los **repartidores** (Orquestadores, Clasificador); es el mismo gris del pantalón de los humanos de las escenas |
| `--bot-belly` | tinte claro de la carcasa: Cream `#F8F3E6`, Sky `#BCDDF4`, Lavender `#D4D1F3`; para Graphite el vientre es Cream `#EFE6D2` (uniforme) | panel del vientre |
| `--bot-beak` / `--bot-beak2` | tinte oscuro de la carcasa: Cream `#D9CFB6`/`#C4B898`, Sky `#6FA9D8`/`#5A93C4`, Lavender `#9A94DA`/`#857ECB`, Graphite `#55575F`/`#45474E` | pico superior / inferior (monocromo: se lee como producto, no como máscara) |
| Visor | `#3B4FE0` (cobalto del sitio) | banda de visor: la marca de "agente de IA" que ya usa el sitio |
| Ojos, LED de antena, íconos del pecho | `#B8E08C` (lima del sitio) | |
| Patas, pies, articulaciones | `#3A3B40`, `#2A2B30`, rodilla `#5A5C64` | igual que muebles/pantalón de las escenas |
| Fondo del emblema del pecho | `#16171A` | mismo fondo de escena |
| Collar de repartidor | `#3B4FE0` | solo Orquestadores y Clasificador (los que llevan halo cobalto) |
| Contorno | `#0E0F11`, 1.5 en cuerpo/cabeza, 1.25 en patas/alas, 1 en visor/pico/emblema | igual que los humanos |

Contraste sobre `#16171A`/`#1F2024`: Cream, Sky y Lavender se leen de inmediato; Graphite se lee por el vientre Cream, el collar cobalto y el contorno.

CSS de variantes (una vez por escena, `X` = `bi-office` | `harness-rpg` | `hotel-lobby`):

```css
.scene--X .bot--cream{--bot-shell:#EFE6D2;--bot-belly:#F8F3E6;--bot-beak:#D9CFB6;--bot-beak2:#C4B898}
.scene--X .bot--sky{--bot-shell:#8FC3E9;--bot-belly:#BCDDF4;--bot-beak:#6FA9D8;--bot-beak2:#5A93C4}
.scene--X .bot--lavender{--bot-shell:#B8B3EA;--bot-belly:#D4D1F3;--bot-beak:#9A94DA;--bot-beak2:#857ECB}
.scene--X .bot--graphite{--bot-shell:#3A3B40;--bot-belly:#EFE6D2;--bot-beak:#55575F;--bot-beak2:#45474E}
```

### 1.2 Anatomía (viewBox `0 0 48 72`, mismo contenedor que los humanos)

El robot mide **~58 unidades** (del LED de la antena, y≈1, a los pies, y≈66.5): más bajo que los humanos (72), con lo que se lee como robot de escritorio sin cambiar `--x/--y` ni `--aw`. El punto entre los pies sigue en (24, 66–69) y la sombra en (24, 69).

```
sombra        <ellipse cx=24 cy=69 rx=13 ry=3 fill=#000 opacity=.35>
patas         2 × rect 5×10 rx=2 en x=16.5 | 26.5, y=52 (la parte alta queda bajo el cuerpo)  fill #3A3B40
rodillas      2 × circle r=1.5 en (19,58) | (29,58)  fill #5A5C64   ← articulación visible
pies          2 × rect 12×5.5 rx=2.75 en x=12 | 24, y=61  fill #2A2B30 (+ línea clara arriba)   ← "paleta" redondeada, no palmeado
cuerpo        huevo: M24 19.5 C33.5 19.5 39 28 39 38.5 C39 49 32.5 56 24 56 C15.5 56 9 49 9 38.5 C9 28 14.5 19.5 24 19.5 Z   (30 ancho × 36.5 alto)
vientre       <ellipse cx=24 cy=43 rx=9.5 ry=9>  fill var(--bot-belly)
emblema       círculo r=5.2 en (24,42) fill #16171A + ícono de rol (trazo lima 1.1, caja de 8×8)
alas          2 lágrimas pequeñas pegadas al cuerpo (sección 1.3); la derecha es la que "actúa" (teclea, escanea): gira desde (37,30)
cabeza        <circle cx=24 cy=17 r=10>  hundida en el cuerpo (sin cuello): silueta redonda de pato
antena        arco M25.5 7.5 c0-2 .5-3.5 2-4.5 + LED <circle cx=28 cy=2.5 r=1.8 fill=#B8E08C>
visor         <rect x=14.5 y=12.5 w=19 h=5.5 rx=2.75 fill=#3B4FE0>  + 2 ojos lima r=1.4 en (19.5,15.25) y (28.5,15.25)
pico superior <rect x=15 y=20 w=18 h=4.5 rx=2.25 fill var(--bot-beak)> + brillo M18 21.6h12 rgba(255,255,255,.35)
pico inferior <rect x=16.5 y=24 w=15 h=3 rx=1.5 fill var(--bot-beak2)>   ← parte móvil: cerrado = en su sitio; abierto = translateY(2.5px)
objeto en el pico   <use class="bot__hold"> centrado en (24,28): aparece entre el pico superior y el inferior (el inferior se dibuja encima → se ve "sujetado")
collar (solo repartidores)  M14.5 24.5 C17 29.5 31 29.5 33.5 24.5  stroke #3B4FE0 2.5
```

Orígenes de transformación (en unidades del viewBox; `transform-box` por defecto `view-box`):

```css
.scene--X .bot__rig{transform-origin:24px 66px}        /* balanceo del cuerpo entero sobre los pies */
.scene--X .bot__leg--l{transform-origin:19px 53px}      /* cadera izquierda */
.scene--X .bot__leg--r{transform-origin:29px 53px}
.scene--X .bot__wing--l{transform-origin:11px 30px}
.scene--X .bot__wing--r{transform-origin:37px 30px}
.scene--X .bot__beak-lo{transform-origin:24px 24px}
.scene--X .bot__hold{opacity:0}
```

### 1.3 Piezas reutilizables (van en los `<defs>` de cada escena, con prefijo `P` = `sb` | `sh` | `sl` para que no choquen los `id` en `index.html`)

Todas son `<g id>` en coordenadas del viewBox 48×72 (se referencian con `<use href="#P-…">`, que acepta cualquier elemento). Las partes que se animan por instancia (patas, alas, pico inferior, objeto) van como `<use>` **en el SVG de cada actor**, no dentro de `#P-bot`: el CSS no puede alcanzar el interior de un `<use>`, pero sí animar el `<use>` mismo. Los colores entran como `style="fill:var(--bot-shell)"` (los custom properties sí se heredan hacia adentro del `<use>`).

```html
<g id="sb-bot">
  <ellipse cx="24" cy="69" rx="13" ry="3" fill="#000" opacity=".35"/>
  <path d="M24 19.5C33.5 19.5 39 28 39 38.5C39 49 32.5 56 24 56C15.5 56 9 49 9 38.5C9 28 14.5 19.5 24 19.5Z" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="1.5" stroke-linejoin="round"/>
  <ellipse cx="24" cy="43" rx="9.5" ry="9" style="fill:var(--bot-belly,#F8F3E6)"/>
  <circle cx="24" cy="17" r="10" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="1.5"/>
  <path d="M25.5 7.5c0-2 .5-3.5 2-4.5" fill="none" stroke="#0E0F11" stroke-width="1.5" stroke-linecap="round"/>
  <circle cx="28" cy="2.5" r="1.8" fill="#B8E08C" stroke="#0E0F11" stroke-width="1"/>
  <rect x="14.5" y="12.5" width="19" height="5.5" rx="2.75" fill="#3B4FE0" stroke="#0E0F11" stroke-width="1"/>
  <circle cx="19.5" cy="15.25" r="1.4" fill="#B8E08C"/><circle cx="28.5" cy="15.25" r="1.4" fill="#B8E08C"/>
  <rect x="15" y="20" width="18" height="4.5" rx="2.25" style="fill:var(--bot-beak,#D9CFB6)" stroke="#0E0F11" stroke-width="1"/>
  <path d="M18 21.6h12" stroke="rgba(255,255,255,.35)" stroke-width="1" stroke-linecap="round"/>
</g>
<g id="sb-bot-leg-l"><rect x="16.5" y="52" width="5" height="10" rx="2" fill="#3A3B40" stroke="#0E0F11" stroke-width="1.25"/><circle cx="19" cy="58" r="1.5" fill="#5A5C64"/><rect x="12" y="61" width="12" height="5.5" rx="2.75" fill="#2A2B30" stroke="#0E0F11" stroke-width="1.25"/><path d="M14.5 62.3h7" stroke="rgba(237,237,237,.3)" stroke-width="1" stroke-linecap="round"/></g>
<g id="sb-bot-leg-r"><rect x="26.5" y="52" width="5" height="10" rx="2" fill="#3A3B40" stroke="#0E0F11" stroke-width="1.25"/><circle cx="29" cy="58" r="1.5" fill="#5A5C64"/><rect x="24" y="61" width="12" height="5.5" rx="2.75" fill="#2A2B30" stroke="#0E0F11" stroke-width="1.25"/><path d="M26.5 62.3h7" stroke="rgba(237,237,237,.3)" stroke-width="1" stroke-linecap="round"/></g>
<g id="sb-bot-wing-l"><path d="M11 29.5C6 31.5 4.5 38.5 7 42.5C8.5 44.5 11.5 43 12 39.5Z" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="1.25" stroke-linejoin="round"/></g>
<g id="sb-bot-wing-r"><path d="M37 29.5C42 31.5 43.5 38.5 41 42.5C39.5 44.5 36.5 43 36 39.5Z" style="fill:var(--bot-shell,#EFE6D2)" stroke="#0E0F11" stroke-width="1.25" stroke-linejoin="round"/></g>
<g id="sb-bot-beak"><rect x="16.5" y="24" width="15" height="3" rx="1.5" style="fill:var(--bot-beak2,#C4B898)" stroke="#0E0F11" stroke-width="1"/></g>
<g id="sb-bot-collar"><path d="M14.5 24.5C17 29.5 31 29.5 33.5 24.5" fill="none" stroke="#3B4FE0" stroke-width="2.5" stroke-linecap="round"/></g>
```

Objetos que se sujetan con el pico (centrados en 0,0; se colocan con `<use x="24" y="28">`). Cada escena define solo los que usa:

```html
<g id="sb-hold-card"><rect x="-6" y="-3" width="12" height="8" rx="1.5" fill="#B8E08C" stroke="#0E0F11" stroke-width="1"/><path d="M-3.5 -.5h7M-3.5 2h4" stroke="#111214" stroke-width="1" stroke-linecap="round"/></g>
<g id="sb-hold-pkg"><rect x="-6" y="-3.5" width="12" height="9" rx="1.5" fill="#3B4FE0" stroke="#0E0F11" stroke-width="1"/><path d="M-6 -.5h12M0 -3.5v3" stroke="rgba(237,237,237,.6)" stroke-width="1"/></g>
<g id="sh-hold-mail"><rect x="-6.5" y="-3.5" width="13" height="8.5" rx="1" fill="#EDEDED" stroke="#0E0F11" stroke-width="1"/><path d="M-6.5 -3L0 2L6.5 -3" fill="none" stroke="#0E0F11" stroke-width="1" stroke-linejoin="round"/></g>
<g id="sh-hold-mail-x"><rect x="-6.5" y="-3.5" width="13" height="8.5" rx="1" fill="#7B7D83" stroke="#0E0F11" stroke-width="1"/><path d="M-6.5 -3L0 2L6.5 -3" fill="none" stroke="#0E0F11" stroke-width="1" stroke-linejoin="round"/></g>
<g id="sh-hold-chip"><circle r="4" fill="#3B4FE0" stroke="#B8E08C" stroke-width="1.25"/></g>
<g id="sh-hold-scroll"><rect x="-6.5" y="-2.5" width="13" height="5" rx="2.5" fill="#EDEDED" stroke="#0E0F11" stroke-width="1"/><path d="M-4 0h8" stroke="#3B4FE0" stroke-width="1.5" stroke-linecap="round"/></g>
<g id="sl-hold-ticket"><rect x="-6.5" y="-3.5" width="13" height="8.5" rx="1.5" fill="#EDEDED" stroke="#0E0F11" stroke-width="1"/><path d="M-4 -.5h8M-4 2h5" stroke="#3B4FE0" stroke-width="1.2" stroke-linecap="round"/></g>
```

### 1.4 Plantilla del actor (lo que va dentro de cada `<figure data-actor>` en lugar del SVG humano)

```html
<svg class="actor__fig bot bot--cream" viewBox="0 0 48 72" aria-hidden="true" focusable="false">
  <g class="bot__rig">
    <use class="bot__leg bot__leg--l" href="#sb-bot-leg-l"/>
    <use class="bot__leg bot__leg--r" href="#sb-bot-leg-r"/>
    <use href="#sb-bot"/>
    <!-- solo repartidores: <use href="#sb-bot-collar"/> -->
    <use class="bot__wing bot__wing--l" href="#sb-bot-wing-l"/>
    <use class="bot__wing bot__wing--r" href="#sb-bot-wing-r"/>
    <g class="bot__badge" transform="translate(24 42)"><circle r="5.2" fill="#16171A" stroke="#0E0F11" stroke-width="1"/><g fill="none" stroke="#B8E08C" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">ICONO</g></g>
    <use class="bot__hold" href="#sb-hold-card" x="24" y="28"/>
    <use class="bot__beak-lo" href="#sb-bot-beak"/>
  </g>
</svg>
```

Orden de dibujo obligatorio: patas → cuerpo (`#P-bot`) → collar → alas → emblema → objeto → pico inferior (así el pico "muerde" el objeto). Lo demás del `<figure>` (halo, `img[data-sprite]`, `figcaption`) no cambia. En `bi-office` el SVG va dentro de `.actor__box` como hoy; en `harness-rpg` y `hotel-lobby` directo en el `<figure>` como hoy.

### 1.5 Íconos del emblema (caja 8×8 centrada en 0,0; trazo lima 1.1, sin relleno)

| Rol | Ícono | Paths |
|---|---|---|
| Orquestador (bi-office, harness) | tablilla | `<rect x="-2.5" y="-3" width="5" height="6.5" rx=".8"/><path d="M-1 -3v-1h2v1"/>` |
| Analista de datos | 3 barras | `<path d="M-2.5 2.5v-2M0 2.5v-5M2.5 2.5v-3.5"/>` |
| Data engineer | rejilla de tabla | `<rect x="-3" y="-3" width="6" height="6" rx=".6"/><path d="M-3 0h6M0 -3v6"/>` |
| UX/UI | lápiz | `<path d="M-2.5 2.5l.6-2.3L1.6 -3.3l1.7 1.7L-.2 1.9z"/>` |
| Documentador | documento | `<path d="M-2.5 -3h3.5l1.5 1.5v4.5h-5zM-1.5 -.5h3M-1.5 1.5h3"/>` |
| Revisor | sello | `<path d="M-1 -3h2v3h-2zM-3 0h6v2h-6z"/>` |
| Triage | lente/escáner | `<circle r="2.4"/><path d="M1.8 1.8l1.6 1.6"/>` |
| Modelo semántico | cubo | `<path d="M0 -3.2l3 1.6v3.2l-3 1.6-3-1.6v-3.2zM0 0v3.2M-3 -1.6l3 1.6 3-1.6"/>` |
| Pipelines | eslabón | `<path d="M-1 -1.2a1.8 1.8 0 0 0-2.5 0l-.8.8a1.8 1.8 0 0 0 2.5 2.5M1 1.2a1.8 1.8 0 0 0 2.5 0l.8-.8a1.8 1.8 0 0 0-2.5-2.5M-1 1l2-2"/>` |
| Código | `</>` | `<path d="M-1.5 -2.5l-2.5 2.5 2.5 2.5M1.5 -2.5l2.5 2.5-2.5 2.5"/>` |
| Lakehouse | gota | `<path d="M0 -3.3c1.8 2.2 3 3.6 3 5a3 3 0 0 1-6 0c0-1.4 1.2-2.8 3-5z"/>` |
| Clasificador (recepción) | campanilla | `<path d="M-3 1.5a3 3 0 0 1 6 0zM-3.5 1.5h7M0 -2.5v-1"/>` |
| Reservaciones | llave | `<circle cx="-1.5" cy="-1.5" r="1.8"/><path d="M-.2 -.2l3.2 3.2M1.8 1.8l-1 1M2.8 2.8l-1 1"/>` |
| Facturación (CFDI) | factura | `<path d="M-2.5 -3.3h5v6.6l-1.25-.9-1.25.9-1.25-.9-1.25.9zM-1.2 -1h2.4M-1.2 .8h2.4"/>` |
| Disponibilidad | calendario | `<rect x="-3" y="-2.5" width="6" height="5.5" rx=".7"/><path d="M-3 -.7h6M-1.5 -3.3v1.5M1.5 -3.3v1.5"/>` |

Regla: cada rol se distingue por **carcasa + emblema + etiqueta**; el color nunca es el único distintivo (dos roles pueden compartir carcasa). Accesorios adicionales que se conservan: bastón del Orquestador de harness (`<path d="M43 52V6" stroke="#9FA1A6" stroke-width="2" stroke-linecap="round"/><circle cx="43" cy="5" r="3.6" fill="#B8E08C" stroke="#0E0F11" stroke-width="1.2"/>`, después de las alas) y escáner del Triage, que va **dentro** de un `<g class="bot__wing bot__wing--r">` propio en lugar del `<use>` del ala derecha: `<use href="#sh-bot-wing-r"/><rect x="40" y="36" width="7" height="5" rx="1.5" fill="#3B4FE0" stroke="#0E0F11" stroke-width="1"/><circle cx="43.5" cy="38.5" r="1.2" fill="#B8E08C"/>`. Se eliminan los accesorios de mano de los humanos (tablilla, lápiz, libreta, calculadora, calendario, llave): ahora son emblemas.

### 1.6 Reparto de variantes por escena

| Escena | data-actor | Carcasa | Collar | Emblema | Objeto que carga (`bot__hold`) |
|---|---|---|---|---|---|
| bi-office | `orch` | Graphite | sí | tablilla | — |
| | `analyst` | Cream | | barras | `sb-hold-card` |
| | `engineer` | Sky | | rejilla | `sb-hold-card` |
| | `ux` | Lavender | | lápiz | `sb-hold-card` |
| | `doc` | Cream | | documento | `sb-hold-card` |
| | `reviewer` | Sky | | sello | `sb-hold-pkg` |
| harness-rpg | `triage` | Sky | | lente + escáner en el ala | `sh-hold-mail-x` |
| | `orch` | Graphite | sí | tablilla + bastón | `sh-hold-mail` y `sh-hold-scroll` (dos `<use>`, cada uno con su clase: `bot__hold bot__hold--mail`, `bot__hold bot__hold--scroll`) |
| | `h_model` | Cream | | cubo | `sh-hold-chip` |
| | `h_pipe` | Sky | | eslabón | `sh-hold-chip` |
| | `h_code` | Lavender | | `</>` | `sh-hold-chip` |
| | `h_lake` | Cream | | gota | `sh-hold-chip` |
| hotel-lobby | `clf` | Graphite | sí | campanilla | — |
| | `resv` | Cream | | llave | — |
| | `bill` | Lavender | | factura | `sl-hold-ticket` |
| | `avail` | Sky | | calendario | `sl-hold-ticket` |

### 1.7 Por qué no duplica el diseño original

Lo compartido es el **concepto** del pedido (bípedo pequeño, pato redondeado, pico que sujeta, waddle, familia de colores). Lo propio: (1) ilustración plana 2.5D con contorno, el estilo de las escenas, no un render de producto; (2) banda de visor cobalto con dos ojos lima, en vez de ojos-cámara; (3) emblema de rol en el pecho y panel de vientre; (4) antena con LED; (5) collar cobalto en los repartidores; (6) pies tipo paleta rectangular redondeada, patas con rodilla visible; (7) alas-aleta pequeñas que "teclean"; (8) proporciones propias (cabeza r10 hundida en un cuerpo-huevo 30×36.5, sin cuello); (9) colores derivados y mezclados con los tokens del sitio (cobalto, lima), no la paleta original tal cual; (10) sin nombre, logo ni imagen de terceros. El prototipo renderizado para validar estas coordenadas está en `C:\Users\RMCORTES\AppData\Local\Temp\claude\robots\proto.html` y `proto.png` (fuera del repo).

---

## 2. Motor de movimiento (CSS; el JS no cambia)

### 2.1 Unidades y contenedores

- Posición de reposo = `--x/--y` del `figure` (sin cambios). El desplazamiento se expresa con `--tx` y `--ty` **en `cqw`** (ancho del escenario; el escenario es 16:10, así que 1 cqh = 0.625 cqw y por eso también la vertical va en cqw). Siempre con unidad (`0cqw`, nunca `0`).
- Para que `cqw` sea el ancho del escenario y no del panel: `harness-rpg` ya tiene `.scene__stage{container-type:size}`; `hotel-lobby` ya tiene `.scene__world{container-type:inline-size}`; **`bi-office` añade `.scene--bi-office .scene__stage{container-type:inline-size}`**.
- Duración del paso: cada escena define `--dur` en la raíz por paso, igual al `data-dur` del `li`: p. ej. `.scene--bi-office[data-step="3"]{--dur:1.8s}`. Todo lo demás se calcula a partir de `--dur`.
- Fallback sin container queries: `@supports not (width:1cqw){.scene--X .actor{--tx:0px;--ty:0px}}` → los robots no caminan pero el pico, el objeto y las luces siguen (la escena sigue legible, como manda `PLAN.md` 1.5).

### 2.2 Keyframes comunes (copiar en cada CSS con su prefijo `P` = `bo` | `sh` | `sl`)

```css
/* viaje de ida y vuelta: ida 0–33 %, recoger 33–44 %, vuelta 44–78 %, trabajar 78–100 % */
@keyframes P-trip{0%{transform:translate(-50%,-100%);animation-timing-function:ease-in-out}33%,44%{transform:translate(calc(-50% + var(--tx)),calc(-100% + var(--ty)));animation-timing-function:ease-in-out}78%,100%{transform:translate(-50%,-100%)}}
/* viaje con espera inicial (15 %): espera, ida 15–45 %, recoger 45–55 %, vuelta 55–85 %, trabajar 85–100 % */
@keyframes P-trip2{0%,15%{transform:translate(-50%,-100%);animation-timing-function:ease-in-out}45%,55%{transform:translate(calc(-50% + var(--tx)),calc(-100% + var(--ty)));animation-timing-function:ease-in-out}85%,100%{transform:translate(-50%,-100%)}}
/* solo ida (0–35 %) y solo vuelta (0–35 %); el destino se mantiene hasta que otro paso lo cambie */
@keyframes P-go{0%{transform:translate(-50%,-100%);animation-timing-function:ease-in-out}35%,100%{transform:translate(calc(-50% + var(--tx)),calc(-100% + var(--ty)))}}
@keyframes P-back{0%{transform:translate(calc(-50% + var(--tx)),calc(-100% + var(--ty)));animation-timing-function:ease-in-out}35%,100%{transform:translate(-50%,-100%)}}
/* waddle: cuerpo que se mece sobre los pies + patas alternadas (un ciclo = un paso con cada pata) */
@keyframes P-waddle{0%,50%,100%{transform:rotate(0) translateY(0)}25%{transform:rotate(4deg) translateY(-1px)}75%{transform:rotate(-4deg) translateY(-1px)}}
@keyframes P-step-l{0%,50%,100%{transform:none}25%{transform:translateY(-2.5px) rotate(-12deg)}}
@keyframes P-step-r{0%,50%,100%{transform:none}75%{transform:translateY(-2.5px) rotate(12deg)}}
/* pico: se abre al llegar (34–44 % del paso) y se cierra sobre el objeto */
@keyframes P-beak{0%,34%{transform:none}37%,41%{transform:translateY(2.5px)}44%,100%{transform:none}}
/* objeto en el pico: visible durante la vuelta */
@keyframes P-hold{0%,38%{opacity:0}41%,75%{opacity:1}78%,100%{opacity:0}}
/* la orden en su origen desaparece al recogerla; en el destino aparece al dejarla */
@keyframes P-take{0%,38%{opacity:1}41%,100%{opacity:0}}
@keyframes P-drop{0%,76%{opacity:0}80%,100%{opacity:1}}
/* trabajar: el ala derecha teclea (2 veces, 300 ms) */
@keyframes P-type{0%,100%{transform:rotate(0)}50%{transform:rotate(-24deg)}}
```

Versiones para `P-trip2`: `P-beak2{0%,45%{none}48%,52%{translateY(2.5px)}55%,100%{none}}`, `P-hold2{0%,49%{0}52%,82%{1}85%,100%{0}}`, `P-take2{0%,49%{1}52%,100%{0}}`, `P-drop2{0%,83%{0}87%,100%{1}}`.

### 2.3 Cómo se aplica un viaje (patrón; `N` = paso, `A` = actor)

```css
.scene--X[data-step="N"] [data-actor="A"]{--tx:21.5cqw;--ty:-13.4cqw;--n:2;animation:P-trip var(--dur) linear both}
.scene--X[data-step="N"] [data-actor="A"] .bot__rig{animation:P-waddle var(--cyc) ease-in-out var(--n),P-waddle var(--cyc) ease-in-out calc(var(--dur)*.44) var(--n)}
.scene--X[data-step="N"] [data-actor="A"] .bot__leg--l{animation:P-step-l var(--cyc) ease-in-out var(--n),P-step-l var(--cyc) ease-in-out calc(var(--dur)*.44) var(--n)}
.scene--X[data-step="N"] [data-actor="A"] .bot__leg--r{animation:P-step-r var(--cyc) ease-in-out var(--n),P-step-r var(--cyc) ease-in-out calc(var(--dur)*.44) var(--n)}
.scene--X[data-step="N"] [data-actor="A"] .bot__beak-lo{animation:P-beak var(--dur) linear both}
.scene--X[data-step="N"] [data-actor="A"] .bot__hold{animation:P-hold var(--dur) linear both}
.scene--X[data-step="N"] [data-actor="A"] .bot__wing--r{animation:P-type .3s ease-in-out calc(var(--dur)*.8) 2 both}
.scene--X[data-step="N"] [data-prop="ORDEN-ORIGEN"]{animation:P-take var(--dur) linear both}
.scene--X[data-step="N"] [data-prop="ORDEN-DESTINO"]{animation:P-drop var(--dur) linear both}
```

con, una sola vez por escena: `.scene--X .actor{--cyc:calc(var(--dur) * .33 / var(--n,2))}` (ciclo de waddle = fase de ida ÷ número de pasos). `--n:2` para trayectos ≤ 25 cqw, `--n:3` para más largos (pasos más cortos y rápidos: el robot "trota"). Las dos instancias de waddle/patas cubren ida (retardo 0) y vuelta (retardo 44 % de `--dur`) y llevan `animation-fill-mode` por defecto (`none`): es indispensable para que la segunda instancia no pise a la primera antes de empezar. Para `P-trip2` los retardos son 15 % y 55 %; para `P-go`/`P-back` una sola instancia con `--cyc:calc(var(--dur)*.35/var(--n))`.

Las luces/pantallas del puesto encienden al volver: `transition:opacity .28s var(--in) calc(var(--dur)*.8)` (o `.85` con `P-trip2`). El keyframe final siempre deja al actor en reposo, así que al cambiar de paso no hay salto. Donde un actor termina **fuera** de su puesto (`P-go`), el paso siguiente arranca con `P-back` (su 0 % coincide con el destino) y los pasos posteriores no lo tocan (reposo).

### 2.4 Pausa, reduced-motion, cierre del bucle

- `[data-paused] *{animation-play-state:paused}` ya existe en las tres hojas; cubre los viajes. Al reanudar, el JS vuelve a escribir el mismo `data-step` y las animaciones continúan donde quedaron.
- `prefers-reduced-motion`: la regla global de `styles.css` (`animation-duration:.01ms`) hace que todo viaje termine al instante en su último keyframe (= reposo) y que los objetos queden en su destino: el estado estático del último paso es correcto sin reglas extra. Los `@media (prefers-reduced-motion:reduce)` locales que ya ponen `animation:none` a brazos/sellos se extienden a `.bot__rig,.bot__leg,.bot__wing,.bot__beak-lo` y **no** al `.actor` (su viaje debe terminar en reposo, no cancelarse a medias).
- Cierre del bucle: nada nuevo; todos los actores están en reposo al final del último paso de cada escena.
- Prohibido: `will-change`, `left/top` animados, keyframes infinitos, más de 3 ciclos de waddle por trayecto, `innerHTML`/JS nuevo.

---

## 3. Coreografía por escena

Convenciones: `t` en segundos desde el inicio del paso; posiciones `(x%, y%)` = punto entre los pies; `--tx/--ty` en cqw (vertical ya convertida ×0.625); SVG px = coordenadas del `viewBox 640×400`. Las duraciones no cambian. Lo que no se menciona de un paso queda como está.

### 3.1 bi-office (`#lab-bi-agents`, prefijo CSS `bo`, ids `sb-*`) · 20.0 s · 10 pasos

`--dur` por paso: 2.4, 2.0, 1.8, 1.8, 1.8, 1.8, 2.0, 2.0, 2.0, 2.4.

Prop nuevo: **bandeja del orquestador** `data-prop="tray"` (mesita donde deja las órdenes), en SVG: `<path class="sb-t" d="M258 150h28l4 8h-36z"/><rect class="sb-o" x="254" y="158" width="36" height="8" rx="2"/><path d="M258 166v10M286 166v10" stroke="rgba(237,237,237,.22)" stroke-width="3" stroke-linecap="round"/>`, dibujada antes de las tarjetas. Punto de recogida `P = (49%, 46%)`. Punto de la estación de build `R = (86%, 44%)`. Lugar del orquestador en la sala de juntas `O1 = (24%, 44%)`.

Tarjetas: su base sigue en `translate(256 128)` (tablilla). Posiciones en bandeja (`.mv`): analyst `translate(2px,12px)`, engineer `(7px,13px)`, ux `(12px,14px)`, doc `(17px,15px)` (abanico). Posiciones en escritorio: las de hoy (`-48,60` · `48,60` · `144,60` · `240,60`).

| # | dur | Actor activo | Coreografía (t en s) | Reglas CSS nuevas / cambiadas |
|---|---|---|---|---|
| 1 | 2.4 | rodrigo (orch en opacity 1 sin halo) | El orquestador **camina** a la sala de juntas: `P-go`, llega a `O1` en 0.84 s (`--tx:-14cqw;--ty:4.4cqw;--n:2`), se queda junto a la mesa. `plan-ok` ✓ aparece en 1.4 s y `board-ok1` en 1.6 s (hoy ambos en 0.1 s: `transition-delay:1.4s`/`1.6s`). Kanban G0 igual. | `[data-step="1"] [data-actor="orch"]{opacity:1;--tx;--ty;animation:bo-go var(--dur) linear both}` + waddle 1 instancia |
| 2 | 2.0 | orch | **Regresa** a su puesto: `bo-back` 0–0.7 s. Al llegar, las 4 tarjetas salen de la tablilla a la **bandeja** (0.8 s, escalonadas 100 ms: `.mv` a sus posiciones de bandeja, `transition:transform var(--mv) .8s/.9s/1s/1.1s`; opacidad igual). Kanban G1–G2 igual. | las reglas `:is([data-step="2"]…[data-step="10"]) [data-prop="card-*"] .mv` de hoy (destino escritorio) se parten: paso 2 → bandeja; pasos ≥ N+1 → escritorio (N = paso del dueño) |
| 3 | 1.8 | analyst | `P-trip` a `P` (`--tx:21.5cqw;--ty:-13.4cqw;--n:2`): sale 0–0.6, pico abre y toma `card-analyst` 0.6–0.8 (`bo-take` en la tarjeta; `bo-hold` en el pico), vuelve 0.8–1.4, deja la tarjeta en el escritorio (`.mv` salta a `-48,60` mientras está oculta: `transition:transform 0s linear calc(var(--dur)*.5)`; `bo-drop` la muestra en 1.4), monitor enciende en 1.44 (`transition-delay:calc(var(--dur)*.8)`), ala derecha teclea ×2 desde 1.44. Kanban G3 igual. | reemplaza `bo-type` del brazo por `.bot__wing--r` |
| 4 | 1.8 | engineer | Igual que 3 con `--tx:6.5cqw;--ty:-13.4cqw`; `card-engineer` → `48,60`; monitor engineer + ✓ cuadre en 1.44. | |
| 5 | 1.8 | ux | Igual con `--tx:-8.5cqw;--ty:-13.4cqw`; `card-ux` → `144,60`; monitor ux; el gesto `bo-sketch` (×3) pasa al ala derecha desde 1.44. | |
| 6 | 1.8 | doc | Igual con `--tx:-23.5cqw;--ty:-13.4cqw;--n:3`; `card-doc` → `240,60`; monitor doc; el ala sube (`translateY(-4px)`) en 1.44 en vez del brazo. | |
| 7 | 2.0 | build (prop) | Igual que hoy (halo cobalto, progreso 0.4 s, `pkg` aparece en 0.35 s en la salida de la estación) **pero `pkg` ya no viaja solo**: se queda en `translate(560 124)` (quitar el `translateY(90px)` del paso 7). | |
| 8 | 2.0 | reviewer | `P-trip` a `R` (`--tx:2.25cqw;--ty:-14.7cqw;--n:2`): sale 0–0.67, toma `pkg` 0.67–0.89 (`bo-take` en `pkg`, `bo-hold` con `sb-hold-pkg`), vuelve 0.89–1.56, deja `pkg` en su escritorio (`.mv` con keyframe `bo-pkg8{0%,49%{transform:none}50%,100%{transform:translateY(90px)}}`, `bo-drop` lo muestra en 1.52), sello baja en 1.6 (`bo-stamp8` con `animation-delay:calc(var(--dur)*.8)`), `pkg__no` ✕ en 1.75, `stp__no` igual. | el `pkg .mv{transform:none;transition … 1.1s}` del paso 8 de hoy se elimina (la devolución ocurre al inicio del 9) |
| 9 | 2.0 | reviewer | 0–0.3: `pkg` con ✕ regresa solo a la estación (`.mv` keyframe `bo-pkg9{0%{transform:translateY(90px)}15%,64%{transform:none}65%,100%{transform:translateY(90px)}}`, `pkg__no` se desvanece en 0.2 s) y la estación rellena su barra (`bo-fill2` .3 s). Luego `P-trip2` a `R`: sale 0.3–0.9, toma 0.9–1.1 (`bo-take2`/`bo-hold2`), vuelve 1.1–1.7, deja (`bo-drop2`), sello ✓ en 1.7 (`bo-stamp9` con `animation-delay:calc(var(--dur)*.85)`), `pkg__yes` y `stp__yes` en 1.85. Kanban G6 igual. | `bo-beak2` en el pico |
| 10 | 2.4 | screen (prop) | Sin cambios (todos los robots en su puesto con monitor encendido; pantalla grande y G8 igual). | |

Estado estático = paso 10 (robots en reposo, tarjetas en escritorios, `pkg` con ✓ en el escritorio del revisor).

### 3.2 harness-rpg (`#lab-harness`, prefijo CSS `sh`, ids `sh-*`) · 18.0 s · 8 pasos

`--dur` por paso: 2.0, 2.5, 2.0, 2.5, 2.0, 2.5, 2.0, 2.5.

Puntos: bajo el tablero de misiones `T1 = (13%, 36%)`; junto al cofre `C = (15%, 72%)`; fila frente a la mesa de mando `Q1 = (40%, 60%)`, `Q2 = (48%, 61%)`, `Q3 = (56%, 62%)`, `Q4 = (64%, 63%)`; mesa de informe `RT = (80%, 64%)`.

| # | dur | Activo | Coreografía | Reglas CSS nuevas / cambiadas |
|---|---|---|---|---|
| 1 | 2.0 | board | Sin cambios (sobre baja al gancho, alerta una vez). | |
| 2 | 2.5 | triage | Keyframe propio `sh-triage` en el actor: 0 % reposo → 24 % (0.6 s) en `T1` (`translate(calc(-50% - 4cqw),calc(-100% - 8.75cqw))`) → se queda hasta 40 % → 68 % (1.7 s) en `C` (`calc(-50% - 2cqw),calc(-100% + 13.75cqw)`) → se queda hasta 76 % → 100 % reposo. Mientras está en `T1`: el escáner barre el sobre (`shScan` en `.bot__wing--r`, 0.6 s, con `animation-delay:.6s`), pico abre 0.9–1.0 (keyframe propio: `36%,40%` abierto) y el sobre gris aparece en el pico (`bot__hold` 40–72 %). En `C` lo suelta: el objeto se desvanece 72–76 % (al cofre). `junk` (prop SVG) deja de animarse: se elimina su `shJunk` y queda oculto. HUD `budget` igual. | waddle en 3 instancias: retardos 0 s, 1.0 s, 1.9 s; ciclos .3 s ×2, .35 s ×2, .3 s ×2 |
| 3 | 2.0 | orch | `P-trip` a `T1'=(14%,38%)` (`--tx:-13cqw;--ty:-15cqw;--n:2`): sale 0–0.67, pico toma el sobre del gancho 0.67–0.89 (`mail` con keyframe `sh-mail3{0%,38%{opacity:1;transform:none}41%,76%{opacity:0;transform:none}77%{opacity:0;transform:translate(142px,114px)}80%,100%{opacity:1;transform:translate(142px,114px)}}`; `bot__hold--mail` 41–75 %), vuelve 0.89–1.56 y deja el sobre en la mesa de mando. Las 4 marcas del plan aparecen 1.6–1.9 (`transition-delay:calc(var(--i)*100ms + 1600ms)` solo en el paso 3; en 4–8 siguen visibles sin retardo). HUD `scope` igual. | sustituye el `mail{transform:translate(142px,114px);transition:transform .4s}` de hoy |
| 4 | 2.5 | h_model + h_pipe + h_code + h_lake (grupo) | Cada héroe hace `P-trip` con `--dur:2.1s` (puesto en `[data-step="4"] [data-actor^="h_"]`, para absorber el escalonado) y `animation-delay:var(--d)` (0/120/240/360 ms, ya existe): van a la fila frente a la mesa, toman su parte del plan (ficha cobalto `sh-hold-chip` en el pico 41–75 %; las marcas del mapa **no** desaparecen: son el plan) y vuelven a su estación. Destinos: h_model→`Q1` (`--tx:-12cqw;--ty:14.4cqw`), h_pipe→`Q2` (`-21cqw;15cqw;--n:3`), h_code→`Q3` (`-5.5cqw;-2.5cqw`), h_lake→`Q4` (`-14.5cqw;-1.9cqw`). Al llegar (1.64 s + `--d`): pantalla y aro de su estación (`.scr`, `.stn__lit` con `transition-delay:calc(1.65s + var(--d))`), haces del bastón (`beam`, mismo retardo) y ala derecha teclea ×2. Opacidad/halo en cascada igual que hoy. | `.stn` y `beam` ya tienen `--d` inline |
| 5 | 2.0 | shield | Sin cambios (robots en sus estaciones). | |
| 6 | 2.5 | shield | Sin cambios. | |
| 7 | 2.0 | report (orch en opacity 1) | El orquestador **lleva el informe**: keyframe propio `sh-orch-go{0%{reposo;ease-in-out}60%,100%{translate(calc(-50% + 53cqw),calc(-100% + 1.25cqw))}}` (1.2 s de camino, `--n:3`, ciclo .4 s), con el rollo `sh-hold-scroll` en el pico 0–60 % (keyframe `0%,2%{0}5%,58%{1}62%,100%{0}`). Al llegar: `[data-hl="report"]` y el pergamino se despliegan en 1.2 s (`transition-delay:1.2s`). HUD `privacy` igual. | |
| 8 | 2.5 | rodrigo | Igual que hoy (pergamino a manos de Rodrigo, ✓, llave inglesa) y además el orquestador **regresa** a la mesa de mando: `sh-orch-back{0%,20%{en RT}68%,100%{reposo}}` (camina 0.5–1.7 s, `--n:3`, waddle con `animation-delay:.5s`). | |

Estado estático = paso 8 (orch en reposo, seis guardrails activos, pergamino en Rodrigo).

### 3.3 hotel-lobby (`#lab-hotel`, prefijo CSS `sl`, ids `sl-*`) · 17.0 s · 8 pasos

`--dur` por paso: 2.5, 2.0, 2.5, 2.0, 2.0, 2.0, 2.0, 2.0.

Punto de recogida en el mostrador (detrás, a la derecha del Clasificador) `K = (50%, 58%)`. Props nuevos en el SVG, sobre el mostrador: `data-prop="tk1"` (ticket con el ícono de cama) y `data-prop="tk2"` (ticket con el ícono de factura), ambos en `translate(292 246)`: `<rect width="16" height="11" rx="2" fill="#EDEDED" stroke="#0E0F11" stroke-width="1"/>` + ícono de 8 px en trazo `#3B4FE0` (cama: `M3 7.5V3.5M3 6.5h10v1.5` + `rect 4.5,4.5,4,2.5`; factura: `M5 2.5h6v6.5l-1.5-1-1.5 1-1.5-1-1.5 1z`). Se dibujan después del mostrador (quedan delante de los pies del robot que llega).

| # | dur | Activo | Coreografía | Reglas CSS nuevas / cambiadas |
|---|---|---|---|---|
| 1 | 2.5 | guest | Sin cambios (humano). | |
| 2 | 2.0 | clf | Campanilla igual; el Clasificador **recibe** la solicitud: `tk1` aparece sobre el mostrador en 0.4 s (`opacity` con `transition-delay:.4s`) y el pico se abre una vez (keyframe `sl-beak-once{0%,20%{none}30%,45%{translateY(2.5px)}55%,100%{none}}` .6 s). Flecha `route-avail` igual. | `tk1` visible en pasos 2 y 3 (en 3 lo toma el robot) |
| 3 | 2.5 | avail | `P-trip` a `K` (`--tx:-37.5cqw;--ty:8.75cqw;--n:3`): sale 0–0.83, toma `tk1` 0.83–1.1 (`sl-take` en `tk1`, `sl-hold` con `sl-hold-ticket`), vuelve 1.1–1.95 a su ventanilla y **resuelve**: `win-avail` (aro), `sheets` + su `glow`, `thr-sheets`, `gear`, `mem-avail` aparecen en 2.0 s (`transition-delay:calc(var(--dur)*.8)`), ala derecha teclea ×2 desde 2.0. | sustituye el `sl-arm` del brazo por `.bot__wing--r` |
| 4 | 2.0 | avail | Sin cambios (`b2`, `ret`; `win-avail` sigue). | |
| 5 | 2.0 | guest | Sin cambios. | |
| 6 | 2.0 | clf | Igual que 2 con `tk2` y `route-bill`. | `tk2` visible en 6 y 7 |
| 7 | 2.0 | bill | `P-trip` a `K` (`--tx:-19cqw;--ty:8.75cqw;--n:2`): sale 0–0.67, toma `tk2` 0.67–0.89, vuelve 0.89–1.56 y resuelve: `win-bill`, `src-hotel` + `glow`, `thr-hotel`, `mem-bill`, `b4` en 1.6 s (`transition-delay:calc(var(--dur)*.8)`), ala teclea ×2. `b4` sigue en el paso 8 como hoy. | |
| 8 | 2.0 | rodrigo | Sin cambios. | |

`resv` (Reservaciones) no actúa en ningún paso: queda en su ventanilla, en reposo. Estado estático = paso 8 (robots en reposo, `b4` visible, `config` encendido). En esta hoja los gestos con keyframes van bajo `.scene--hotel-lobby[data-run]…` (el JS pone `data-run` al reproducir): los viajes y el pico siguen esa misma convención.

---

## 4. Instrucciones por archivo y criterios de aceptación

### 4.1 Reparto

| Constructor | Escena | Archivos que edita (solo estos) |
|---|---|---|
| A | bi-office | `tools/scenes/bi-office.html`, `assets/site/scenes/bi-office.css` |
| B | harness-rpg | `tools/scenes/harness-rpg.html`, `assets/site/scenes/harness-rpg.css` |
| C | hotel-lobby | `tools/scenes/hotel-lobby.html`, `assets/site/scenes/hotel-lobby.css` |

Nadie toca `index.html`, `main.js`, `styles.css`, `*.js` de escenas, `*.en.json`, `PLAN.md` ni `CLAUDE.md`. Nadie hace commit. Los previews `tools/scenes/preview-<id>.html` cargan el fragmento con `fetch`, así que no hay que editarlos.

### 4.2 Pasos por constructor

1. **Fragmento HTML** (`tools/scenes/<id>.html`):
   - En los `<defs>` existentes de la escena, agregar `#P-bot`, `#P-bot-leg-l/r`, `#P-bot-wing-l/r`, `#P-bot-beak`, `#P-bot-collar` (si hay repartidor) y los `#P-hold-*` que use la escena (1.3). Quitar los símbolos humanos que queden sin uso (`sb-base` en bi-office; `shBody`/`shVisor` en harness; `sl-visor`, `sl-hair-long` en hotel). Conservar `sl-body`, `sl-arm`, `sl-hair` para el Huésped.
   - Sustituir el `<svg class="actor__fig">` de cada agente por la plantilla 1.4 con su variante, emblema y objeto (1.5–1.6). No tocar `figure`, `data-actor`, `style="--x;--y"`, `img[data-sprite]`, `figcaption`, `data-i18n`.
   - Agregar los props nuevos del SVG (bi-office: `tray`; hotel: `tk1`, `tk2`). bi-office: quitar nada más; harness: dejar `junk` sin animación o eliminarlo.
   - Sin `<script>`, `<style>`, `onclick`, URLs externas. Tamaño < 32 KB (con `<use>` el robot pesa menos que el humano con accesorios).
2. **CSS** (`assets/site/scenes/<id>.css`, todo bajo `.scene--<id>`):
   - Variantes de color (1.1), orígenes (1.2), `--cyc` (2.3), `--dur` por paso (3.x), keyframes 2.2 con el prefijo de la escena, fallback `@supports not (width:1cqw)`, extensión del `@media (prefers-reduced-motion)` local (2.4). bi-office añade `container-type:inline-size` a `.scene__stage`.
   - Reglas por paso según la tabla 3.x. Reemplazar las reglas que animaban `.arm`/`.arm--r` por `.bot__wing--r`. Mantener todo lo demás (halos, HUD, kanban, burbujas, pizarrón, pantalla).
   - Comprobar que sigue < 20 KB y que no aparece `will-change`, `left:`, `top:`, `width:` ni `height:` dentro de ninguna regla de paso.
3. **Verificación local** con el servidor que ya corre (`http://127.0.0.1:8000/tools/scenes/preview-<id>.html`) y Playwright (4.4). Mirar las capturas, no solo generarlas.
4. **Entrega**: lista de reglas cambiadas, capturas revisadas y cualquier desviación respecto a este documento (con motivo). Si un subtítulo hubiera tenido que cambiar, no cambiarlo: anotarlo.

### 4.3 Criterios de aceptación (por escena)

1. **Robots**: todos los `data-actor` de agentes muestran el robot (carcasa + emblema + etiqueta); Rodrigo y el Huésped intactos; ningún agente conserva visor humano, piel ni cabello. Ningún texto nuevo en el SVG.
2. **Coreografía**: en cada paso con viaje, el robot sale de su puesto, llega al punto de recogida con waddle visible (cuerpo que se mece, patas alternadas), abre el pico, la orden desaparece de su origen y aparece en el pico, regresa con ella, la deja y el puesto "enciende" (monitor / estación / ventanilla) con el gesto del ala. Al terminar el paso, el robot está exactamente en `--x/--y` (sin saltos al cambiar de paso ni al reiniciar el bucle).
3. **Tiempos**: ningún `data-dur` cambió; el bucle completo dura lo mismo (20.0 / 18.0 / 17.0 s); ningún viaje se corta por el cambio de paso (la animación termina ≤ `--dur`, contando `animation-delay`).
4. **Solo transform/opacity**: en DevTools → Performance (móvil emulado, CPU ×4) no hay *layout* durante los pasos; `grep -nE "will-change|animation.*(left|top|width|height)" assets/site/scenes/<id>.css` sin resultados.
5. **Pausa**: con el botón, los robots se congelan a medio camino y al reanudar continúan; con pestaña oculta/fuera de viewport también.
6. **Reduced motion** (`context({reducedMotion:'reduce'})`): no hay bucle; estado del último paso con todos los robots en reposo y las órdenes en su destino; lista de pasos visible; botón "Reproducir".
7. **360 px**: `document.documentElement.scrollWidth === 360`; etiquetas de rol legibles; los robots caminan dentro del escenario (ningún `--tx/--ty` saca al robot del `.scene__stage`).
8. **i18n**: `.en.json` sin cambios y todas las claves `data-i18n` del fragmento siguen existiendo (ninguna nueva).
9. **CSP/limpieza**: `grep -nE "<script|<style|http|onclick|@import|url\(" tools/scenes/<id>.html assets/site/scenes/<id>.css` solo devuelve rutas propias ya existentes; `grep -niE "duck|hugging|pollen|nvidia|USD|haiku|sonnet|gpt|cimmyt|workspace" tools/scenes/<id>.html assets/site/scenes/<id>.css` sin resultados.
10. **Sprite-ready**: poner `src` de prueba a un `img[data-sprite]` en el preview oculta el robot y muestra la imagen sin tocar JS (el viaje sigue funcionando porque anima el `figure`).

### 4.4 Verificación con Playwright (guardar en `C:\Users\RMCORTES\AppData\Local\Temp\claude\robots\shots-<id>.js`)

```js
// node shots-<id>.js  → capturas en C:\Users\RMCORTES\AppData\Local\Temp\claude\robots\<id>-pN-tT.png
const { chromium } = require('C:/Users/RMCORTES/AppData/Roaming/npm/node_modules/@microsoft/powerbi-report-authoring-cli/node_modules/playwright');
const ID = 'bi-office';                       // harness-rpg | hotel-lobby
const STEPS = { 3: [0.3, 0.7, 1.2, 1.6] };    // paso → instantes (s) a capturar: ida, recogida, vuelta, trabajo
const OUT = 'C:/Users/RMCORTES/AppData/Local/Temp/claude/robots/';
(async () => {
  const b = await chromium.launch({ channel: 'msedge' });
  for (const [w, h, tag] of [[900, 700, 'desk'], [360, 760, 'm360']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await p.goto(`http://127.0.0.1:8000/tools/scenes/preview-${ID}.html`);
    if (tag === 'm360') await p.click('#pv-w');
    await p.waitForSelector('.scene[data-step]');
    for (const [step, times] of Object.entries(STEPS)) {
      await p.waitForFunction(s => document.querySelector('.scene').getAttribute('data-step') === s, step, { timeout: 30000 });
      const t0 = Date.now();
      for (const t of times) {
        const wait = t0 + t * 1000 - Date.now(); if (wait > 0) await p.waitForTimeout(wait);
        await p.locator('.win').screenshot({ path: `${OUT}${ID}-${tag}-p${step}-t${t}.png` });
      }
    }
    console.log(tag, 'scrollWidth', await p.evaluate(() => document.documentElement.scrollWidth));
    await p.close();
  }
  const ctx = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 900, height: 700 } });
  const p = await ctx.newPage();
  await p.goto(`http://127.0.0.1:8000/tools/scenes/preview-${ID}.html`);
  await p.waitForTimeout(800);
  console.log('static', await p.evaluate(() => { const s = document.querySelector('.scene'); return [s.hasAttribute('data-static'), s.getAttribute('data-step')]; }));
  await p.locator('.win').screenshot({ path: `${OUT}${ID}-static.png` });
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
```

Comprobado hoy: ese `require` y `channel:'msedge'` funcionan contra el servidor local (`smoke-bi-office.png` en la misma carpeta).

### 4.5 Integración (orquestador, después de los tres)

1. Volver a pegar cada fragmento en `index.html` (los tres están pegados tal cual, en columna 0, y cierran con la primera línea exacta `</div>` después de `<div class="scene scene--<id>"`). Script de reemplazo (correr con `python -I` desde la raíz del repo):

```python
import re,sys,io
src=io.open('index.html',encoding='utf-8').read()
for sid in ('bi-office','harness-rpg','hotel-lobby'):
    frag=io.open(f'tools/scenes/{sid}.html',encoding='utf-8').read().rstrip('\n')
    pat=re.compile(r'<div class="win__panel" data-panel="scene">\n  <div class="scene scene--'+re.escape(sid)+r'".*?\n</div>',re.S)
    src,n=pat.subn(lambda m:frag,src,count=1); assert n==1,sid
io.open('index.html','w',encoding='utf-8',newline='\n').write(src)
```

2. Subir `?v=` de los tres CSS en `index.html` (hoy `20261024`). `main.js` no cambia salvo que un constructor reporte una clave nueva (no debería).
3. Pasar los criterios 4.3 sobre `index.html` (no solo previews), ES y EN, escritorio y 360 px, consola sin errores de CSP.
4. Actualizar `CLAUDE.md` (estado y tabla: robots-pato en las escenas, `tools/scenes/ROBOT.md`). Commit solo con la aprobación de Rodrigo.
