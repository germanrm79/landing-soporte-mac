# AGENTS.md

## Para continuar otro día

Resumen de la última sesión:

- La marca es **pearmacservices** (en minúsculas) en todas las páginas.
- Se integró `automatizacion-ia.html` (portado del proyecto React `automatizacion-ia-landing`, sin build) como cuarto servicio, con los estilos y la tipografía del sitio; se añadió a la portada, al selector del formulario y al footer de todas las páginas.
- La portada ofrece cuatro servicios y cada uno tiene su destino propio.
- Se reenfocaron los textos: Pear OS se presenta como **volver a usar una MacBook descontinuada**; Alexa se amplió a **dispositivos inteligentes**.
- Se eliminó el servicio de clases de programación / nivelación académica (`nivelacion.html`) por petición del usuario; no quedan enlaces a esa página.
- Se probaron varias paletas (teal, violeta, terracota, mostaza, fondos cálidos) y se volvió a la **paleta original** (`#0071e3` + neutros). No reintroducir cambios de color salvo que el usuario lo pida.
- Archivo renombrado: `alexa.html` → `dispositivos-inteligentes.html`. No quedan enlaces al nombre anterior.
- Hay repositorio Git con commit inicial `753a414`. **No se hizo commit en esta sesión**; al terminar, hay cambios sin confirmar en `AGENTS.md`, `styles.css` y `styles.tmp`. Confirmar con el usuario antes de commitear.

## Cómo verificar

- No hay build, dependencias ni framework; se abre el HTML directamente o se sirve la carpeta con cualquier servidor estático.
- En este entorno Python no está disponible y Node v24 sí. El servidor usado fue `node C:\Users\admin\AppData\Local\Temp\opencode\serve-landing.js` con directorio de trabajo `J:\German\ReactN\landing-soporte-mac` → `http://localhost:3000`. Si ya no está activo, reiniciarlo o usar `npx serve .`.
- Comprobaciones rápidas: `node --check script.js`, HTTP 200 en todas las páginas y revisión visual en breakpoints 1024px, 860px y 560px y consola del navegador.
- No hay lint, typecheck ni tests configurados.

## Estado actual del proyecto

Sitio estático en español para **pearmacservices**, con estética tipo Apple: Inter vía Google Fonts, neutros claros, `backdrop-filter`, tarjetas redondeadas y mucho espacio en blanco. Precios en MXN.

## Estructura

- `index.html`: portada. Hero, menú con los cuatro servicios, sección de proceso y formulario de consulta general (`data-subject="Consulta general pearmacservices"`).
- `pear-os.html`: destino para volver a usar MacBooks descontinuadas mediante Pear OS (antes `index.html`). Carrusel, beneficios, compatibilidad, proceso, precio, FAQ y contacto. Asunto del formulario: `Reactivación de MacBook descontinuada con Pear OS`.
- `dispositivos-inteligentes.html`: destino de configuración de altavoces, pantallas, luces, enchufes y sensores con Alexa o Google Home (antes `alexa.html`). Incluye la configuración inicial de Alexa (cuenta, altavoz y app) y precio desde $250 MXN/hora. Asunto: `Configuración de dispositivos inteligentes`.
- `automatizacion-ia.html`: destino de agentes de IA para consultorios de salud (portado desde el proyecto React `automatizacion-ia-landing`, sin build). Hero, casos de uso, beneficios, proceso, 3 paquetes de instalación, mantenimiento por evento, límites clínicos, FAQ y contacto. Asunto: `Automatización con agentes de IA para consultorios`.
- `styles.css`: estilos compartidos por todas las páginas; variables CSS en `:root`, media queries a 1024px, 860px y 560px.
- `script.js`: JavaScript vanilla compartido; menú móvil, formularios que abren WhatsApp con mensaje formateado, carrusel y navegación entre secciones.
- `macbook-air.jpg`: foto principal del carrusel en `pear-os.html` (`width="1600" height="2400"`).
- `assets/pear-desktop.webp`, `assets/pear-welcome.webp`, `assets/pear-appstore.webp`: capturas de Pear OS usadas en el carrusel.
- `styles.tmp`: resto de edición con reglas del carrusel ya incorporadas en `styles.css`; no está referenciado por el HTML.
- `branding/`: propuesta de uniforme. `polo-pearmacservices.html` y su `.png` (2000x1400) muestran frente y espalda de un polo grafito con logo mostaza; editable y exportable con Chrome headless.
- `social/`: piezas promocionales para redes sin precios. Cada servicio tiene versiones cuadrada (`*-square.html`, 1080x1080) e historia/reel (`*-story.html`, 1080x1920), editables, con su `.png` exportado con Chrome headless (`--headless=new --window-size=W,H --force-device-scale-factor=1 --screenshot=...`). La landing conserva los precios.

## Precios

- `pear-os.html`: desde $1,000 MXN; precio sujeto a evaluación y el costo final se confirma tras el diagnóstico.
- `dispositivos-inteligentes.html`: desde $250 MXN por hora; cotización final según dispositivos y visita a domicilio.
- `automatizacion-ia.html`: instalación desde $2,900 MXN (pago único; paquetes Cita+ $2,900 / Consulta+ $7,900 / Consultorio+ $14,900). Mantenimiento por evento: ajuste simple $290, incidencia o cambio $590 por evento, fuera de alcance $590 por hora. Sin mensualidad; importes antes de impuestos y con IVA desglosado en la cotización.
- `index.html`: sin cifra; formulario de consulta general con selector de servicio.

## Navegación entre páginas

- El `.brand` de todas las páginas apunta a `index.html`.
- El `.nav-menu` incluye siempre `Servicios` → `index.html` y enlaces a las secciones de la página actual.
- El `.footer-nav` enlaza a los cuatro destinos (`pear-os.html`, `dispositivos-inteligentes.html`, `soporte-preventivo.html`, `automatizacion-ia.html`) desde todas las páginas.

## Comportamiento existente

- **Modo oscuro:** botón `.theme-toggle` (luna/sol) visible en el header de las seis páginas. El tema se aplica con `data-theme="dark"` en `<html>`. Sin preferencia guardada se usa `prefers-color-scheme`; la elección manual se guarda en `localStorage` con la clave `pearmac-theme` y se respeta en todas las páginas. El script inline del `<head>` aplica el tema antes del primer pintado para evitar parpadeo. Actualiza `meta[name="theme-color"]`, `aria-pressed` y `aria-label`. En oscuro el acento pasa a `#2997ff`; el resto de la paleta usa variables.
- **Menú móvil:** `.nav-toggle` alterna la clase `open` en `#nav-menu` y actualiza `aria-expanded`/`aria-label`. Se cierra al hacer clic en un enlace o fuera del menú. Solo se muestra por debajo de 860px.
- **Carrusel (solo `pear-os.html`):** cuatro slides con autoplay cada 3500 ms, puntos clicables con `aria-pressed`, transición de opacidad y cambio de `#hero-caption`. Se pausa con `mouseenter` y se reanuda con `mouseleave`.
- **Formulario de contacto:** validación nativa HTML5. `script.js` arma un mensaje con el asunto (`data-subject`) y los campos visibles del formulario (usa el texto del `<label>` como etiqueta), abre WhatsApp (`wa.me`) al número configurado con el texto prellenado y limpia el formulario. Mensaje de confirmación: `data-success`.
- **Navegación de secciones:** botones flotantes prev/next calculan la sección visible con `offsetTop` y desplazamiento suave, desactivándose al inicio y al final. Incluye `main section` y `.site-footer`.

## Convenciones y notas para editar

- Mantener HTML, CSS y JS en los mismos tres archivos compartidos; no hay módulos, bundler ni tests.
- Usar las variables CSS de `:root` para colores, radios y contenedor antes que valores sueltos. La paleta es neutros claros + acento azul (`#0071e3`), alineada con las piezas de `social/`: fondo con degradado y glows azules, paneles blancos con sombra (`--shadow-card` / `--shadow-panel`), iconos en tiles (`--tile`), botones primarios mostaza (`--mustard`) con texto grafito, etiquetas tipo pill azul translúcido y el icono de marca en amarillo mostaza (`--mustard: #f2b931`) con la pera en grafito. El modo oscuro redefine esas mismas variables en `:root[data-theme="dark"]`; usa `--surface-2`, `--text-strong`, `--on-mustard`, `--panel-border`, `--hairline`, `--glass*`, `--accent-soft`, `--accent-ring`, `--error`, `--dot` y `--page-bg` en reglas nuevas para que ambos temas sigan funcionando. El texto sobre mostaza debe usar `--on-mustard`.
- El JavaScript consulta elementos por clase/ID concretos; si se renombran `.carousel-slide`, `.carousel-dot`, `.nav-toggle`, `#nav-menu`, `#contact-form`, `#form-status`, `#hero-caption`, `#section-nav-prev` o `#section-nav-next`, actualizar también `script.js`.
- En `pear-os.html`, el número de slides, puntos y textos debe permanecer sincronizado: cuatro `img.carousel-slide`, cuatro `.carousel-dot` y cuatro entradas en `heroCaptions`.
- Los slides `assets/pear-*.webp` se muestran con `object-fit: contain` y fondo gris; la foto `macbook-air.jpg` usa `object-fit: cover`.
- Cada formulario puede cambiar campos libremente mientras mantenga `id="contact-form"`, `id="form-status"` y, si quiere otro asunto/texto, los atributos `data-subject` y `data-success`.
- `automatizacion-ia.html` usa `.cards-grid-3` para las tres tarjetas de precios, `.card.featured` para el paquete destacado y `.events-panel` para las tarifas por evento. La portada muestra los cuatro servicios con `.services-grid` en 2×2.
- `object-fit`, `backdrop-filter`, `clamp()`, `svh` y `text-wrap: balance` dependen de navegadores modernos; no hay polyfills.
- La única dependencia externa es Google Fonts; sin conexión se usa el stack del sistema.

## Publicación (GitHub Pages)

- Despliegue automático con GitHub Actions: `.github/workflows/pages.yml` publica el sitio en cada push a `main` y admite ejecución manual (`workflow_dispatch`).
- En el repositorio hay que configurar **Settings → Pages → Source: GitHub Actions**.
- `.nojekyll` desactiva Jekyll; el sitio se sirve desde la raíz del repo (no hay build).
- `404.html` es la página de error que GitHub Pages muestra en rutas inexistentes.
- `README.md` documenta estructura, vista local y pasos de publicación.
- La rama local se renombró de `master` a `main` para coincidir con el workflow.

## Pendientes / mejoras detectadas

- Confirmar el número de WhatsApp usado en `script.js` (`WHATSAPP_NUMBER`).
- Revisar con el usuario si los precios mostrados (MXN) son los definitivos.
- Confirmar los precios de automatización con IA (instalación y tarifas por evento) y su desglose de IVA.
- Eliminar `styles.tmp` si no se necesita, para evitar duplicidad con `styles.css`.
- Mejorar la accesibilidad del carrusel: control de pausa/reanudación y `aria-live` en el caption si se decide que debe anunciarse.
- Comprobar la navegación flotante en pantallas muy bajas o con el header sticky, porque usa una altura fija de 52px.
- Commit pendiente de los cambios actuales; hacerlo solo si el usuario lo solicita.
