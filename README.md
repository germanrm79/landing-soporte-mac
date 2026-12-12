# pearmacservices

Sitio estático en español para **pearmacservices**: reactivación de MacBooks descontinuadas con Pear OS, configuración de dispositivos inteligentes, soporte técnico preventivo y automatización con agentes de IA para consultorios.

No hay build, framework ni dependencias. Todo se sirve tal cual desde la raíz del repositorio.

## Estructura

```
.
├── index.html                     # Portada y formulario de consulta general
├── pear-os.html                   # Servicio: MacBooks descontinuadas con Pear OS
├── dispositivos-inteligentes.html # Servicio: dispositivos inteligentes
├── soporte-preventivo.html        # Servicio: soporte técnico preventivo
├── automatizacion-ia.html         # Servicio: agentes de IA para consultorios
├── 404.html                       # Página de error para GitHub Pages
├── styles.css                     # Estilos compartidos
├── script.js                      # Menú móvil, carrusel y formularios WhatsApp
├── macbook-air.jpg                # Foto del carrusel
├── assets/                        # Capturas de Pear OS (webp)
├── .nojekyll                      # Desactiva el procesamiento de Jekyll
└── .github/workflows/pages.yml    # Despliegue automático a GitHub Pages
```

## Ver en local

Abre `index.html` directamente o sirve la carpeta con cualquier servidor estático:

```bash
npx serve .
```

## Publicar en GitHub Pages

El despliegue usa **GitHub Actions** (`pages.yml`). Cada push a `main` publica el sitio automáticamente.

1. Crea el repositorio en GitHub y sube el proyecto a la rama `main`:

   ```bash
   git remote add origin https://github.com/<usuario>/<repositorio>.git
   git push -u origin main
   ```

2. En el repositorio entra a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **GitHub Actions**.
4. El workflow se ejecuta solo. La URL queda como:

   ```
   https://<usuario>.github.io/<repositorio>/
   ```

También puedes lanzarlo manualmente desde **Actions → Deploy to GitHub Pages → Run workflow**.

### Dominio propio (opcional)

Si usas un dominio personalizado, agrégalo en **Settings → Pages → Custom domain**. GitHub creará un archivo `CNAME`; no lo borres.

## Notas

- El sitio incluye modo claro y oscuro. Por defecto sigue el tema del sistema y la elección manual se guarda en `localStorage` (`pearmac-theme`).
- El formulario abre WhatsApp (`wa.me`) con el mensaje prellenado; no envía datos a un servidor.
- La única dependencia externa es Google Fonts.
- Los precios están en MXN.
