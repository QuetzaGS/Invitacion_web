# Invitación cowgirl (ejemplo)

Página de invitación de cumpleaños hecha con HTML, CSS y JavaScript puro. No usa frameworks ni dependencias: se abre directamente en el navegador.

## Qué incluye
- Cuenta regresiva hasta la fecha del evento.
- Botón para agendar en Google Calendar.
- Reproductor de audio con play/pausa y barra de progreso.
- Botón de ubicación y confirmación de asistencia por WhatsApp.
- Globo que "explota" al hacer clic.
- Diseño responsive (se ve bien en celular).

## Cómo correrlo
1. Clona el repositorio o descarga los archivos.
2. Abre `index.html` en tu navegador.

No necesitas instalar nada.

## Cómo personalizarlo
Toda la configuración está al inicio de `script.js`, en el bloque `CONFIG`:

- `festejada`: nombre de la persona.
- `edad`: número que aparece en el globo.
- `fechaEvento`: fecha y hora con zona horaria (formato `AAAA-MM-DDTHH:MM:SS-06:00`).
- `lugarNombre` y `urlUbicacion`: lugar y enlace de Google Maps.
- `whatsapp`: número con código de país, solo dígitos.
- `rutaAudio`: archivo de música junto a `index.html` (por ejemplo `cancion.mp3`). Si no existe, la página sigue funcionando y muestra un aviso.

También cambia el `iframe` del mapa en `index.html` por el que te dé Google Maps.

## Publicarlo en Vercel
1. Sube el repositorio a GitHub.
2. En vercel.com, crea un proyecto e importa el repositorio.
3. No necesita configuración de build: Vercel lo publica como sitio estático.

## Qué aprendí / decisiones
- Separé la configuración del código para editar sin tocar la lógica.
- Si el archivo de audio falla, el botón se desactiva en lugar de romper la página.
- Respeto `prefers-reduced-motion` para quien tiene desactivadas las animaciones.
