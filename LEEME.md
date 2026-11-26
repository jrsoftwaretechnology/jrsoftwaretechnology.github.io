# Página web · JR Software Technology

Sitio estático (HTML, CSS y JavaScript, sin compilación). Se puede publicar en cualquier hosting:
cPanel, Netlify, Vercel, GitHub Pages o Cloudflare Pages.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Página principal: servicios, Zenda, cómo trabajamos, por qué elegirnos y contacto. |
| `zenda.html` | Página del producto Zenda: video comercial, funciones, módulos y preguntas frecuentes. |
| `js/config.js` | **Datos de contacto** (WhatsApp, teléfono, correo, ubicación, horario y mensajes). Edite aquí. |
| `js/main.js` | Menú móvil, animaciones, pestañas de pantallas, visor de imágenes y formulario → WhatsApp. |
| `css/styles.css` | Estilos. Los colores del logo están al inicio en `:root`. |
| `assets/img/logo/` | Logo de JR Software Technology (SVG y PNG). |
| `assets/img/zenda/` | Capturas de Zenda (generadas con `flutter test tool/promo/shots_test.dart` en el proyecto Zenda). |
| `assets/media/` | Video comercial comprimido para la web (horizontal y vertical, ~8 MB cada uno) y sus portadas. |

## Ver la página en la computadora

Abra `index.html` con doble clic, o para probarla como en un servidor:

```bash
npx serve .
```

## Cambiar datos

- **WhatsApp, correo, horario:** `js/config.js`. Lo que quede vacío se oculta.
- **Textos y servicios:** directamente en `index.html` / `zenda.html`.
- **Capturas de Zenda:** reemplace los PNG en `assets/img/zenda/` con el mismo nombre.
- **Video:** reemplace `assets/media/zenda-comercial.mp4` (horizontal, se muestra en PC) y
  `zenda-comercial-vertical.mp4` (se muestra en celulares).

## Formulario de contacto

No necesita servidor: arma el mensaje con los datos que escribe el cliente y abre WhatsApp
con el texto listo para enviar al número de `config.js`. No se guarda ningún dato.

## Antes de publicar

- Agregue correo, horario y redes sociales en `config.js` si los tiene.
- En `zenda.html`, el aviso sobre el envío de e-CF a la DGII dice que está "en desarrollo".
  Cámbielo cuando Zenda ya envíe los comprobantes por medio del proveedor autorizado.
- Cuando tenga dominio, cambie las rutas de `og:image` por la dirección completa
  (ej. `https://jrsoftware.do/assets/...`) para que la vista previa salga al compartir el enlace.
