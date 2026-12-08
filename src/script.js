/* =========================================================
   CONFIGURACIÓN — edita solo esta sección
   ========================================================= */
const CONFIG = Object.freeze({
  festejada: "Nombre",
  edad: 23,

  // Fecha y hora del evento (con zona horaria de CDMX: UTC-6).
  // Formato: AAAA-MM-DDTHH:MM:SS-06:00
  fechaEvento: "2027-06-15T18:00:00-06:00",
  zonaHoraria: "America/Mexico_City",
  duracionHoras: 4, // duración del evento en Google Calendar

  // Ubicación
  lugarNombre: "Salón de eventos",
  urlUbicacion: "https://maps.google.com/",

  // WhatsApp: solo dígitos, con código de país (+52 1 55 5555 5555)
  whatsapp: "5215555555555",

  // Canción: coloca el archivo junto a index.html
  rutaAudio: "cancion.mp3",

  // Opcional: nombres que aparecen como sugerencia al escribir
  // Ej. ["Ana López", "Carlos Ruiz"]
  invitados: [],
});
/* ========================================================= */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const fechaEvento = new Date(CONFIG.fechaEvento);

const textoFecha = new Intl.DateTimeFormat("es-MX", {
  timeZone: CONFIG.zonaHoraria, day: "2-digit", month: "2-digit", year: "numeric",
}).format(fechaEvento);

const textoHora = new Intl.DateTimeFormat("es-MX", {
  timeZone: CONFIG.zonaHoraria, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
}).format(fechaEvento);

/* ---------- Datos de la portada ---------- */
function pintarDatos() {
  $$("[data-nombre]").forEach((el) => (el.textContent = CONFIG.festejada));
  $$("[data-edad]").forEach((el) => (el.textContent = CONFIG.edad));
  $$("[data-fecha]").forEach((el) => (el.textContent = textoFecha));
  $$("[data-hora]").forEach((el) => (el.textContent = textoHora));
  $$("[data-lugar]").forEach((el) => (el.textContent = CONFIG.lugarNombre));
  $$("[data-ubicacion]").forEach((a) => (a.href = CONFIG.urlUbicacion));
  document.title = `Cowgirl ${CONFIG.edad} · Invitación de cumpleaños de ${CONFIG.festejada}`;

  // Enlace "Agendar en Google Calendar" (fechas en UTC: AAAAMMDDTHHMMSSZ)
  const formatoGoogle = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const fin = new Date(fechaEvento.getTime() + CONFIG.duracionHoras * 3600 * 1000);
  const q = encodeURIComponent;
  const urlCalendario =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${q(`Fiesta cowgirl · Cumpleaños de ${CONFIG.festejada}`)}` +
    `&dates=${formatoGoogle(fechaEvento)}/${formatoGoogle(fin)}` +
    `&details=${q(`Dress code: vaquero / vaquera.\nUbicación: ${CONFIG.urlUbicacion}`)}` +
    `&location=${q(CONFIG.lugarNombre)}` +
    `&ctz=${q(CONFIG.zonaHoraria)}`;
  $$("[data-agendar]").forEach((a) => (a.href = urlCalendario));
}

/* ---------- Cuenta regresiva ---------- */
function iniciarCuenta() {
  const partes = { dias: $("#dias"), horas: $("#horas"), minutos: $("#minutos"), segundos: $("#segundos") };
  const pad = (n) => String(n).padStart(2, "0");

  function tick() {
    const falta = fechaEvento - Date.now();
    if (falta <= 0) {
      $("#reloj").hidden = true;
      $("#fin").hidden = false;
      $("#agendar").hidden = true;
      clearInterval(timer);
      return;
    }
    const s = Math.floor(falta / 1000);
    partes.dias.textContent = pad(Math.floor(s / 86400));
    partes.horas.textContent = pad(Math.floor((s % 86400) / 3600));
    partes.minutos.textContent = pad(Math.floor((s % 3600) / 60));
    partes.segundos.textContent = pad(s % 60);
  }

  const timer = setInterval(tick, 1000);
  tick();
}

/* ---------- Confirmación por WhatsApp ---------- */
function iniciarRSVP() {
  const input = $("#nombre-invitado");
  const lista = $("#lista-invitados");

  CONFIG.invitados.forEach((nombre) => {
    const op = document.createElement("option");
    op.value = nombre;
    lista.appendChild(op);
  });

  // Enlace personalizado opcional: index.html?nombre=Ana
  const deUrl = new URLSearchParams(location.search).get("nombre");
  if (deUrl) input.value = deUrl.trim().slice(0, 60);

  function mensaje(nombre) {
    const quien = nombre ? `Soy ${nombre}. ` : "";
    return `¡Hola! 🤠💖 ${quien}Confirmo mi asistencia a la fiesta cowgirl de cumpleaños de ${CONFIG.festejada} el ${textoFecha} a las ${textoHora} hrs. ¡Ahí estaré con mi mejor outfit vaquero/a! 🌸`;
  }

  function actualizarEnlaces() {
    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje(input.value.trim()))}`;
    $$("[data-rsvp]").forEach((a) => (a.href = url));
  }

  input.addEventListener("input", actualizarEnlaces);
  actualizarEnlaces();
}

/* ---------- Reproductor de audio ---------- */
function iniciarAudio() {
  const audio = $("#audio");
  const boton = $("#btn-audio");
  const estado = $("#estado-audio");
  const barra = $("#progreso");
  const tarjeta = $("#musica");
  const textoInicial = estado.textContent;

  audio.src = CONFIG.rutaAudio;

  function marcar(reproduciendo) {
    boton.setAttribute("aria-pressed", String(reproduciendo));
    boton.setAttribute("aria-label", reproduciendo ? "Pausar canción" : "Reproducir canción");
    tarjeta.classList.toggle("is-playing", reproduciendo);
    estado.textContent = reproduciendo ? "Sonando…" : textoInicial;
  }

  function noDisponible() {
    marcar(false);
    boton.disabled = true;
    barra.disabled = true;
    estado.textContent = "La canción aún no está disponible.";
    console.warn(`No se pudo cargar "${CONFIG.rutaAudio}". Verifica que el archivo exista junto a index.html.`);
  }

  boton.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(noDisponible);
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", () => { marcar(true); barra.disabled = false; });
  audio.addEventListener("pause", () => marcar(false));
  audio.addEventListener("ended", () => { audio.currentTime = 0; barra.value = 0; marcar(false); });
  audio.addEventListener("error", noDisponible);
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) barra.value = (audio.currentTime / audio.duration) * 100;
  });
  barra.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (barra.value / 100) * audio.duration;
  });
}

/* ---------- Globo que explota ---------- */
function iniciarGlobo() {
  const globo = $("#globo");
  const caja = $("#globo-caja");
  const colores = ["#f8b7d1", "#c93577", "#8f1238", "#c9cad6", "#ffffff"];
  let explotando = false;

  globo.setAttribute("aria-label", `Globo con el número ${CONFIG.edad}. Tócalo para explotarlo`);

  function lanzarConfeti() {
    for (let i = 0; i < 28; i++) {
      const pieza = document.createElement("span");
      const angulo = Math.random() * Math.PI * 2;
      const distancia = 90 + Math.random() * 130;
      pieza.className = "confeti";
      pieza.style.setProperty("--dx", `${Math.cos(angulo) * distancia}px`);
      pieza.style.setProperty("--dy", `${Math.sin(angulo) * distancia}px`);
      pieza.style.setProperty("--giro", `${Math.random() * 720 - 360}deg`);
      pieza.style.background = colores[i % colores.length];
      caja.appendChild(pieza);
      setTimeout(() => pieza.remove(), 1100);
    }
  }

  globo.addEventListener("click", () => {
    if (explotando) return;
    explotando = true;
    globo.classList.add("explota");
    lanzarConfeti();
    // El globo se vuelve a inflar para que el número siga visible
    setTimeout(() => {
      globo.classList.remove("explota");
      explotando = false;
    }, 2200);
  });
}

/* ---------- Arranque ---------- */
pintarDatos();
iniciarGlobo();
iniciarCuenta();
iniciarRSVP();
iniciarAudio();
