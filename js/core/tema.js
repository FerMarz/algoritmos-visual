// ==========================================================================
// tema.js — Gestion del tema Claro / Oscuro persistido en localStorage
// ==========================================================================

const CLAVE_TEMA = "daa_visual_tema";
const botonesRegistrados = new Set();

const ICONO_SOL = `
<svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="4"></circle>
  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
</svg>`;

const ICONO_LUNA = `
<svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
</svg>`;

function leerTemaGuardado() {
  try {
    const guardado = window.localStorage.getItem(CLAVE_TEMA);
    if (guardado === "light" || guardado === "dark") {
      return guardado;
    }
  } catch (_error) {
    // Si localStorage esta restringido, continuamos con preferencia del sistema
  }
  return null;
}

function detectarPreferenciaSistema() {
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

export function obtenerTemaActual() {
  const atributo = document.documentElement.getAttribute("data-theme");
  if (atributo === "light" || atributo === "dark") {
    return atributo;
  }
  return leerTemaGuardado() || detectarPreferenciaSistema();
}

function actualizarBotonTema(boton, temaActual) {
  if (!boton) return;
  const esOscuro = temaActual === "dark";
  const textoAccion = esOscuro ? "Claro" : "Oscuro";
  const titulo = esOscuro
    ? "Cambiar a tema claro"
    : "Cambiar a tema oscuro";

  boton.innerHTML = `${esOscuro ? ICONO_SOL : ICONO_LUNA}<span>${textoAccion}</span>`;
  boton.setAttribute("title", titulo);
  boton.setAttribute("aria-label", titulo);
  boton.setAttribute("data-tema-activo", temaActual);
}

export function aplicarTema(tema, persistir = false) {
  const temaValido = tema === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", temaValido);

  if (persistir) {
    try {
      window.localStorage.setItem(CLAVE_TEMA, temaValido);
    } catch (_error) {
      // Ignorar fallo de escritura en modos privados estrictos
    }
  }

  botonesRegistrados.forEach((boton) => {
    if (!boton.isConnected) {
      botonesRegistrados.delete(boton);
      return;
    }
    actualizarBotonTema(boton, temaValido);
  });

  return temaValido;
}

export function alternarTema() {
  const siguiente = obtenerTemaActual() === "dark" ? "light" : "dark";
  return aplicarTema(siguiente, true);
}

export function conectarBotonTema(boton) {
  if (!boton) return;
  botonesRegistrados.add(boton);
  actualizarBotonTema(boton, obtenerTemaActual());
  boton.addEventListener("click", () => {
    alternarTema();
  });
}

export function inicializarTema() {
  const inicial = leerTemaGuardado() || detectarPreferenciaSistema();
  aplicarTema(inicial, false);
}

// Aplicar de inmediato al importar el modulo para evitar parpadeos de color
inicializarTema();

if (window.matchMedia) {
  const consultaMedia = window.matchMedia("(prefers-color-scheme: dark)");
  const oyenteCambio = (evento) => {
    if (!leerTemaGuardado()) {
      aplicarTema(evento.matches ? "dark" : "light", false);
    }
  };
  if (typeof consultaMedia.addEventListener === "function") {
    consultaMedia.addEventListener("change", oyenteCambio);
  }
}
