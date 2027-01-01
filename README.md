# Plantilla HTML de Ankawasi

Sitio web estático de restaurante hecho con HTML, CSS y JavaScript. No requiere PHP ni servicios de correo.

## Archivos principales

- `index.html`: página y contenido de la plantilla.
- `assets/css/`: estilos.
- `assets/js/`: interacciones visuales y navegación.
- `assets/images/`: imágenes del sitio.

## Uso

Abre `index.html` en un navegador o publica la carpeta completa en un hosting estático. Para personalizar el sitio, edita el HTML y los recursos de `assets/`.

El formulario de reservas prepara un mensaje y abre WhatsApp; no necesita backend.

## Analítica

La página carga el contenedor `GTM-T7JHJM88` de Google Tag Manager y envía estos eventos a `dataLayer`:

- `reservation_whatsapp_click`: envío válido del formulario de reserva.
- `menu_pdf_open`: apertura de la carta en PDF.
- `directions_click`: clic en el enlace de Google Maps.

Para verlos en Google Analytics 4, configura en el contenedor de Tag Manager la etiqueta de Google/GA4 y activadores de evento personalizado para esos nombres. Los eventos no incluyen los datos personales del formulario.