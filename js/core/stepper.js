// ==========================================================================
// stepper.js — Motor reutilizable de reproduccion paso a paso basado en
//              snapshots inmutables (pasos[])
// ==========================================================================

const INTERVALO_BASE_MS = 1200;
const VELOCIDADES_DISPONIBLES = [0.5, 1, 1.5, 2];

const ICONOS_STEPPER = {
  reiniciar: `
    <svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="1 4 1 10 7 10"></polyline>
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
    </svg>`,
  anterior: `
    <svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>`,
  siguiente: `
    <svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>`,
  play: `
    <svg class="icono-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="6 4 20 12 6 20 6 4"></polygon>
    </svg>`,
  pausa: `
    <svg class="icono-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1"></rect>
      <rect x="14" y="4" width="4" height="16" rx="1"></rect>
    </svg>`
};

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizarConjuntoLineas(linea) {
  if (Array.isArray(linea)) {
    return new Set(linea.filter((num) => Number.isInteger(num) && num >= 1));
  }
  if (Number.isInteger(linea) && linea >= 1) {
    return new Set([linea]);
  }
  return new Set();
}

function focoEnCampoEditable(objetivo) {
  if (!objetivo || !(objetivo instanceof HTMLElement)) return false;
  const etiqueta = objetivo.tagName;
  if (etiqueta === "INPUT" || etiqueta === "TEXTAREA" || etiqueta === "SELECT") {
    return true;
  }
  return Boolean(objetivo.isContentEditable);
}

/**
 * Construye y conecta un reproductor paso a paso determinista.
 *
 * @param {Object} opciones
 * @param {HTMLElement} opciones.contenedorControles
 * @param {HTMLElement} opciones.contenedorExplicacion
 * @param {HTMLElement} opciones.contenedorPseudocodigo
 * @param {string[]} opciones.lineasPseudocodigo
 * @param {Array<{titulo: string, explicacionHtml: string, linea?: number|number[]|null, estado: any}>} opciones.pasos
 * @param {(estado: any, paso: Object, indice: number) => void} opciones.alRenderizarEstado
 */
export function crearStepper({
  contenedorControles,
  contenedorExplicacion,
  contenedorPseudocodigo,
  lineasPseudocodigo = [],
  pasos = [],
  alRenderizarEstado
}) {
  if (!contenedorControles) {
    throw new Error("crearStepper requiere contenedorControles.");
  }

  // Si ya habia un stepper montado en este contenedor, limpiamos sus timers y listeners
  if (typeof contenedorControles._destruirStepperPrevio === "function") {
    contenedorControles._destruirStepperPrevio();
  }

  let listaPasos = Object.freeze(
    (Array.isArray(pasos) ? pasos : []).map((paso) => Object.freeze({ ...paso }))
  );
  let listaLineas = Array.isArray(lineasPseudocodigo) ? [...lineasPseudocodigo] : [];
  let indiceActual = 0;
  let velocidad = 1;
  let temporizador = null;
  let elementosLinea = [];

  // Renderizado de la estructura de controles
  contenedorControles.innerHTML = `
    <div class="stepper-fila-controles">
      <div class="stepper-botones">
        <button type="button" class="boton" data-accion="reiniciar" title="Reiniciar al primer paso (Tecla R)">
          ${ICONOS_STEPPER.reiniciar}
          <span>Reiniciar</span>
        </button>
        <button type="button" class="boton" data-accion="anterior" title="Paso anterior (Flecha izquierda)">
          ${ICONOS_STEPPER.anterior}
          <span>Anterior</span>
        </button>
        <button type="button" class="boton boton-ambar" data-accion="play" title="Reproducir / Pausar (Espacio)">
          ${ICONOS_STEPPER.play}
          <span>Play</span>
        </button>
        <button type="button" class="boton" data-accion="siguiente" title="Paso siguiente (Flecha derecha)">
          <span>Siguiente</span>
          ${ICONOS_STEPPER.siguiente}
        </button>
      </div>
      <label class="stepper-velocidad">
        <span>Velocidad:</span>
        <select data-accion="velocidad" aria-label="Velocidad de reproduccion">
          ${VELOCIDADES_DISPONIBLES.map(
            (vel) => `<option value="${vel}"${vel === 1 ? " selected" : ""}>${vel}x</option>`
          ).join("")}
        </select>
      </label>
    </div>
    <div class="stepper-fila-progreso">
      <input
        type="range"
        class="stepper-slider"
        data-accion="slider"
        min="0"
        max="${Math.max(0, listaPasos.length - 1)}"
        step="1"
        value="0"
        aria-label="Progreso de pasos"
      />
      <span class="stepper-contador" data-rol="contador">Paso 0 / 0</span>
    </div>
    <div class="stepper-atajos" aria-hidden="true">
      <span>Atajos:</span>
      <span><kbd class="tecla-kbd">←</kbd> / <kbd class="tecla-kbd">→</kbd> navegar</span>
      <span><kbd class="tecla-kbd">Espacio</kbd> play/pausa</span>
      <span><kbd class="tecla-kbd">R</kbd> reiniciar</span>
    </div>
  `;

  const botonReiniciar = contenedorControles.querySelector('[data-accion="reiniciar"]');
  const botonAnterior = contenedorControles.querySelector('[data-accion="anterior"]');
  const botonPlay = contenedorControles.querySelector('[data-accion="play"]');
  const botonSiguiente = contenedorControles.querySelector('[data-accion="siguiente"]');
  const selectorVelocidad = contenedorControles.querySelector('[data-accion="velocidad"]');
  const sliderProgreso = contenedorControles.querySelector('[data-accion="slider"]');
  const etiquetaContador = contenedorControles.querySelector('[data-rol="contador"]');

  function pintarBloquePseudocodigo() {
    if (!contenedorPseudocodigo) return;

    const itemsHtml = listaLineas.length > 0
      ? listaLineas
          .map(
            (textoLinea, idx) => `
              <li class="linea-codigo" data-linea="${idx + 1}">
                <span class="linea-codigo__numero">${idx + 1}</span>
                <span class="linea-codigo__texto">${escaparHtml(textoLinea)}</span>
              </li>`
          )
          .join("")
      : `<li class="linea-codigo"><span class="linea-codigo__numero">–</span><span class="linea-codigo__texto">Sin pseudocódigo cargado.</span></li>`;

    contenedorPseudocodigo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Pseudocódigo / Recurrencia</h2>
      </div>
      <ol class="pseudocodigo-lista">${itemsHtml}</ol>
    `;

    elementosLinea = Array.from(contenedorPseudocodigo.querySelectorAll(".linea-codigo[data-linea]"));
  }

  function actualizarBotonPlay() {
    const reproduciendo = temporizador !== null;
    botonPlay.innerHTML = reproduciendo
      ? `${ICONOS_STEPPER.pausa}<span>Pausa</span>`
      : `${ICONOS_STEPPER.play}<span>Play</span>`;
    botonPlay.setAttribute("aria-pressed", reproduciendo ? "true" : "false");
  }

  function detenerAutoplay() {
    if (temporizador !== null) {
      window.clearInterval(temporizador);
      temporizador = null;
      actualizarBotonPlay();
    }
  }

  function renderizarPasoActual() {
    const total = listaPasos.length;

    if (total === 0) {
      etiquetaContador.textContent = "Paso 0 / 0";
      sliderProgreso.max = "0";
      sliderProgreso.value = "0";
      sliderProgreso.disabled = true;
      botonReiniciar.disabled = true;
      botonAnterior.disabled = true;
      botonPlay.disabled = true;
      botonSiguiente.disabled = true;

      if (contenedorExplicacion) {
        contenedorExplicacion.innerHTML = `
          <div class="panel__cabecera">
            <h2 class="panel__titulo">Explicación del paso</h2>
          </div>
          <div class="explicacion-cuerpo">
            <p class="explicacion-paso__contenido">No hay pasos disponibles.</p>
          </div>
        `;
      }
      return;
    }

    const paso = listaPasos[indiceActual];
    const numeroPaso = indiceActual + 1;

    sliderProgreso.disabled = total <= 1;
    sliderProgreso.max = String(total - 1);
    sliderProgreso.value = String(indiceActual);
    etiquetaContador.textContent = `Paso ${numeroPaso} / ${total}`;

    botonReiniciar.disabled = indiceActual === 0 && temporizador === null;
    botonAnterior.disabled = indiceActual === 0;
    botonSiguiente.disabled = indiceActual >= total - 1;
    botonPlay.disabled = total <= 1;

    // Actualizar panel de explicacion
    if (contenedorExplicacion) {
      contenedorExplicacion.innerHTML = `
        <div class="panel__cabecera">
          <h2 class="panel__titulo">Explicación del paso</h2>
          <span class="explicacion-paso__etiqueta">${numeroPaso} de ${total}</span>
        </div>
        <div class="explicacion-cuerpo">
          <div class="explicacion-paso__encabezado">
            <h3 class="explicacion-paso__titulo">${paso.titulo || `Paso ${numeroPaso}`}</h3>
          </div>
          <div class="explicacion-paso__contenido">${paso.explicacionHtml || ""}</div>
        </div>
      `;
    }

    // Resaltar lineas activas en el pseudocodigo
    const lineasActivas = normalizarConjuntoLineas(paso.linea);
    let primeraActiva = null;

    elementosLinea.forEach((elemento) => {
      const numLinea = Number(elemento.getAttribute("data-linea"));
      const esActiva = lineasActivas.has(numLinea);
      elemento.classList.toggle("activa", esActiva);
      if (esActiva && !primeraActiva) {
        primeraActiva = elemento;
      }
    });

    if (primeraActiva) {
      primeraActiva.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    // Notificar al renderizador visual del ejercicio
    if (typeof alRenderizarEstado === "function") {
      alRenderizarEstado(paso.estado, paso, indiceActual);
    }
  }

  function irAPaso(nuevoIndice, detener = true) {
    if (detener) {
      detenerAutoplay();
    }
    if (listaPasos.length === 0) return;

    const acotado = Math.max(0, Math.min(listaPasos.length - 1, Number(nuevoIndice) || 0));
    indiceActual = acotado;
    renderizarPasoActual();
  }

  function siguiente(esAutomatico = false) {
    if (indiceActual < listaPasos.length - 1) {
      irAPaso(indiceActual + 1, !esAutomatico);
      if (esAutomatico && indiceActual >= listaPasos.length - 1) {
        detenerAutoplay();
      }
    } else if (esAutomatico) {
      detenerAutoplay();
    }
  }

  function anterior() {
    if (indiceActual > 0) {
      irAPaso(indiceActual - 1, true);
    }
  }

  function reiniciar() {
    irAPaso(0, true);
  }

  function programarIntervalo() {
    if (temporizador !== null) {
      window.clearInterval(temporizador);
    }
    const demora = Math.round(INTERVALO_BASE_MS / velocidad);
    temporizador = window.setInterval(() => {
      siguiente(true);
    }, demora);
    actualizarBotonPlay();
    renderizarPasoActual();
  }

  function reproducir() {
    if (listaPasos.length <= 1) return;
    if (indiceActual >= listaPasos.length - 1) {
      indiceActual = 0;
      renderizarPasoActual();
    }
    programarIntervalo();
  }

  function pausar() {
    detenerAutoplay();
    renderizarPasoActual();
  }

  function alternarReproduccion() {
    if (temporizador !== null) {
      pausar();
    } else {
      reproducir();
    }
  }

  function actualizarPasos(nuevosPasos, nuevasLineas = null) {
    detenerAutoplay();
    listaPasos = Object.freeze(
      (Array.isArray(nuevosPasos) ? nuevosPasos : []).map((paso) => Object.freeze({ ...paso }))
    );
    if (Array.isArray(nuevasLineas)) {
      listaLineas = [...nuevasLineas];
      pintarBloquePseudocodigo();
    }
    indiceActual = 0;
    renderizarPasoActual();
  }

  // Eventos de UI
  botonReiniciar.addEventListener("click", () => reiniciar());
  botonAnterior.addEventListener("click", () => anterior());
  botonPlay.addEventListener("click", () => alternarReproduccion());
  botonSiguiente.addEventListener("click", () => siguiente(false));

  sliderProgreso.addEventListener("input", () => {
    irAPaso(Number(sliderProgreso.value), true);
  });

  selectorVelocidad.addEventListener("change", () => {
    const nuevaVelocidad = Number(selectorVelocidad.value);
    if (VELOCIDADES_DISPONIBLES.includes(nuevaVelocidad)) {
      velocidad = nuevaVelocidad;
      if (temporizador !== null) {
        programarIntervalo();
      }
    }
  });

  // Atajos de teclado globales
  function manejarTeclado(evento) {
    if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
    if (document.body.getAttribute("data-drawer-abierto") === "true") return;
    if (focoEnCampoEditable(evento.target) || focoEnCampoEditable(document.activeElement)) return;

    if (evento.code === "ArrowRight") {
      evento.preventDefault();
      siguiente(false);
    } else if (evento.code === "ArrowLeft") {
      evento.preventDefault();
      anterior();
    } else if (evento.code === "Space") {
      // Si el foco esta en un boton ajeno al stepper (ej. boton Info o Tema), respetar comportamiento nativo
      const activo = document.activeElement;
      if (activo instanceof HTMLButtonElement && !contenedorControles.contains(activo)) {
        return;
      }
      evento.preventDefault();
      alternarReproduccion();
    } else if (evento.code === "KeyR") {
      evento.preventDefault();
      reiniciar();
    }
  }

  window.addEventListener("keydown", manejarTeclado);

  function destruir() {
    detenerAutoplay();
    window.removeEventListener("keydown", manejarTeclado);
    delete contenedorControles._destruirStepperPrevio;
  }

  contenedorControles._destruirStepperPrevio = destruir;

  // Render inicial
  pintarBloquePseudocodigo();
  actualizarBotonPlay();
  renderizarPasoActual();

  return {
    irAPaso,
    siguiente: () => siguiente(false),
    anterior,
    reiniciar,
    reproducir,
    pausar,
    alternarReproduccion,
    actualizarPasos,
    obtenerIndiceActual: () => indiceActual,
    destruir
  };
}
