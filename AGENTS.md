# AGENTS.md

## Estado actual del proyecto

`landing-soporte-mac` es un sitio estático en español para **pearmacservices**. No tiene build, dependencias ni framework: se abre directamente el HTML en el navegador o se sirve con cualquier servidor estático.

Estética tipo Apple (Inter vía Google Fonts, colores neutros, `backdrop-filter`, tarjetas redondeadas, mucho espacio en blanco). Contenido en español y precios en MXN donde aplica.

## Estructura

- `index.html`: portada. Hero, menú con los tres servicios disponibles (reactivación de MacBooks descontinuadas, configuración de dispositivos inteligentes y nivelación académica en tecnología), sección de proceso y formulario de consulta general.
- `pear-os.html`: destino para volver a usar MacBooks descontinuadas mediante Pear OS (antes `index.html`). Conserva carrusel, beneficios, compatibilidad, proceso, precio, FAQ y contacto. El mensaje se enfoca en reactivar equipos que ya no reciben actualizaciones de macOS.
- `dispositivos-inteligentes.html`: destino de instalación y configuración de dispositivos inteligentes del hogar (altavoces, pantallas, luces, enchufes y sensores con Alexa o Google Home); incluye precio desde $250 MXN por hora con cotización final a confirmar. Antes se llamaba `alexa.html`.
- `nivelacion.html`: destino de apoyo de nivelación académica en tecnología (computación, ofimática, programación, bases de datos, redes y materias tecnológicas). Precio desde $250 MXN por hora. Antes se llamaba `programacion.html`; no incluye nivel escolar ni preparatoria.
- `styles.css`: estilos compartidos por las cuatro páginas; variables CSS en `:root`, media queries a 1024px, 860px y 560px.
- `script.js`: JavaScript vanilla compartido; menú móvil, formulario `mailto:`, carrusel y navegación entre secciones.
- `macbook-air.jpg`: foto principal del carrusel en `pear-os.html` (`width="1600" height="2400"`).
- `assets/pear-desktop.webp`, `assets/pear-welcome.webp`, `assets/pear-appstore.webp`: capturas de Pear OS usadas en el carrusel.
- `styles.tmp`: resto de edición con reglas del carrusel ya incorporadas en `styles.css`; no está referenciado.

## Navegación entre páginas

- El `.brand` de las cuatro páginas apunta a `index.html`.
- El `.nav-menu` incluye siempre `Servicios` → `index.html` y enlaces a las secciones de la página actual.
- El `.footer-nav` enlaza a los tres destinos (`pear-os.html`, `dispositivos-inteligentes.html`, `nivelacion.html`) desde todas las páginas.

## Comportamiento existente

- **Menú móvil:** `.nav-toggle` alterna la clase `open` en `#nav-menu` y actualiza `aria-expanded`/`aria-label`. Se cierra al hacer clic en un enlace o fuera del menú. Solo se muestra por debajo de 860px.
- **Carrusel (solo `pear-os.html`):** cuatro slides con autoplay cada 3500 ms, puntos clicables con `aria-pressed`, transición de opacidad y cambio de `#hero-caption`. Se pausa con `mouseenter` y se reanuda con `mouseleave`.
- **Formulario de contacto:** validación nativa HTML5. `script.js` arma el cuerpo del correo con los campos visibles del formulario (usa el texto del `<label>` como etiqueta), toma el asunto de `data-subject` y el mensaje de confirmación de `data-success`. Abre el cliente de correo y limpia el formulario. Dirección actual: `soporte@pearmacservices.com` (confirmar que es la real).
- **Navegación de secciones:** botones flotantes prev/next calculan la sección visible con `offsetTop` y desplazamiento suave, desactivándose al inicio y al final. Incluye `main section` y `.site-footer`.

## Convenciones y notas para editar

- Mantener HTML, CSS y JS en los mismos tres archivos compartidos; no hay módulos, bundler ni tests.
- Usar las variables CSS de `:root` para colores, radios y contenedor antes que valores sueltos.
- El JavaScript consulta elementos por clase/ID concretos; si se renombran `.carousel-slide`, `.carousel-dot`, `.nav-toggle`, `#nav-menu`, `#contact-form`, `#form-status`, `#hero-caption`, `#section-nav-prev` o `#section-nav-next`, actualizar también `script.js`.
- En `pear-os.html`, el número de slides, puntos y textos debe permanecer sincronizado: cuatro `img.carousel-slide`, cuatro `.carousel-dot` y cuatro entradas en `heroCaptions`.
- Los slides `assets/pear-*.webp` se muestran con `object-fit: contain` y fondo gris; la foto `macbook-air.jpg` usa `object-fit: cover`.
- Cada formulario puede cambiar campos libremente mientras mantenga `id="contact-form"`, `id="form-status"` y, si quiere otro asunto/texto, los atributos `data-subject` y `data-success`.
- `object-fit`, `backdrop-filter`, `clamp()`, `svh` y `text-wrap: balance` dependen de navegadores modernos; no hay polyfills.
- La única dependencia externa es Google Fonts; sin conexión se usa el stack del sistema.
- No hay lint, typecheck ni tests; para verificar cambios, abrir cada página y revisar consola del navegador y responsive en los breakpoints indicados.

## Pendientes / mejoras detectadas

- Confirmar la dirección real de soporte usada en `script.js`.
- Eliminar `styles.tmp` si no se necesita, para evitar duplicidad con `styles.css`.
- Mejorar la accesibilidad del carrusel: control de pausa/reanudación y `aria-live` en el caption si se decide que debe anunciarse.
- Comprobar la navegación flotante en pantallas muy bajas o con el header sticky, porque usa una altura fija de 52px.
