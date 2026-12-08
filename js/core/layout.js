// ==========================================================================
// layout.js — Renderizado dinamico del cascaron comun de cada ejercicio
//             (barra superior, columnas responsivas y drawer de informacion)
// ==========================================================================

import {
  NIVELES_DIFICULTAD,
  obtenerEjercicioPorId,
  obtenerCategoriaPorId,
  obtenerVecinosEjercicio
} from "../data/ejercicios.js";
import { SOLUCIONES_HTML } from "../data/soluciones.js";
import { SIMPLIFICADOS_HTML } from "../data/simplificados.js";
import { estaEstudiado, alternarEstudiado } from "./estudio.js";
import { conectarBotonTema } from "./tema.js";

const ICONO_CASITA = `
<svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3 10.5L12 3l9 7.5"></path>
  <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"></path>
</svg>`;

const ICONO_INFO = `
<svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="10"></circle>
  <line x1="12" y1="16" x2="12" y2="12"></line>
  <line x1="12" y1="8" x2="12.01" y2="8"></line>
</svg>`;

const ICONO_SIMPLIFICADO = `
<svg class="icono-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M9 11l3 3L22 4"></path>
  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
</svg>`;

function crearBadgeDificultadHtml(claveDificultad) {
  const info = NIVELES_DIFICULTAD[claveDificultad] || NIVELES_DIFICULTAD.normal;
  return `<span class="badge-dificultad badge-dificultad--${info.clave}">★ ${info.nombre}</span>`;
}

function construirBotonVecinoHtml(vecino, direccion) {
  const esAnterior = direccion === "anterior";
  if (!vecino) {
    const etiqueta = esAnterior ? "← Anterior" : "Siguiente →";
    return `<button type="button" class="boton" disabled aria-disabled="true">${etiqueta}</button>`;
  }

  const texto = esAnterior
    ? `← <span class="etiqueta-vecino-id">${vecino.id}</span>`
    : `<span class="etiqueta-vecino-id">${vecino.id}</span> →`;

  const tooltip = `${esAnterior ? "Anterior" : "Siguiente"}: ${vecino.id} — ${vecino.titulo}`;

  return `<a class="boton" href="./${vecino.id}.html" title="${tooltip.replace(/"/g, "&quot;")}">${texto}</a>`;
}

/**
 * Monta la interfaz completa de una pagina de ejercicio y devuelve las
 * referencias DOM necesarias para el visualizador especifico.
 *
 * @param {string} idEjercicio Identificador unico (ej. "T5-E8")
 * @returns {{
 *   lienzo: HTMLElement,
 *   controles: HTMLElement,
 *   explicacion: HTMLElement,
 *   pseudocodigo: HTMLElement,
 *   metaEjercicio: Object
 * }}
 */
export function montarPaginaEjercicio(idEjercicio) {
  const metaEjercicio = obtenerEjercicioPorId(idEjercicio);
  if (!metaEjercicio) {
    throw new Error(`No se encontro el ejercicio con ID "${idEjercicio}".`);
  }

  const categoria = obtenerCategoriaPorId(metaEjercicio.categoriaId);
  const { indice, anterior, siguiente } = obtenerVecinosEjercicio(idEjercicio);

  document.title = `${metaEjercicio.id} — ${metaEjercicio.titulo} | Visualizador`;
  document.body.setAttribute("data-drawer-abierto", "false");

  const contenedorRaiz = document.getElementById("app-ejercicio") || document.body;

  const bloqueRepetidosDrawer =
    metaEjercicio.repetidos && metaEjercicio.repetidos.length > 0
      ? `
        <div class="item-metadato">
          <span class="item-metadato__etiqueta">Ejercicios repetidos equivalentes</span>
          <div class="item-metadato__valor">
            ${metaEjercicio.repetidos.map((repId) => `<code>${repId}</code>`).join(", ")}
          </div>
        </div>`
      : "";

  contenedorRaiz.innerHTML = `
    <header class="barra-superior-ejercicio">
      <div class="barra-superior-ejercicio__interior">
        <div class="barra-ejercicio__izquierda">
          <a class="boton" href="../index.html" title="Volver al índice principal">
            ${ICONO_CASITA}
            <span>Inicio</span>
          </a>
          <div class="identidad-ejercicio">
            <span class="identidad-ejercicio__id">${metaEjercicio.id}</span>
            ${crearBadgeDificultadHtml(metaEjercicio.dificultad)}
            <h1 class="identidad-ejercicio__titulo">${metaEjercicio.titulo}</h1>
          </div>
        </div>

        <div class="barra-ejercicio__derecha">
          <nav class="grupo-vecinos" aria-label="Navegación por orden de dificultad">
            ${construirBotonVecinoHtml(anterior, "anterior")}
            ${construirBotonVecinoHtml(siguiente, "siguiente")}
          </nav>

          <button
            type="button"
            class="boton"
            id="boton-abrir-info"
            aria-expanded="false"
            aria-controls="drawer-info"
            title="Ver enunciado completo, idea clave y solución formal"
          >
            ${ICONO_INFO}
            <span>Info</span>
          </button>

          <button
            type="button"
            class="boton"
            id="boton-abrir-simplificado"
            aria-expanded="false"
            aria-controls="drawer-simplificado"
            title="Ver respuesta mínima en palabras para recordar fácil"
          >
            ${ICONO_SIMPLIFICADO}
            <span>Simplificado</span>
          </button>

          <button
            type="button"
            class="boton-estudio boton-estudio--barra"
            id="boton-estudio-ejercicio"
            aria-pressed="false"
            title="Marcar o desmarcar como estudiado"
          ></button>

          <button type="button" class="boton" id="boton-tema-ejercicio"></button>
        </div>
      </div>
    </header>

    <main class="layout-ejercicio">
      <section class="columna-principal" aria-label="Área visual interactiva">
        <div id="lienzo-visual" class="panel panel-lienzo"></div>
        <div id="controles-stepper" class="panel barra-stepper"></div>
      </section>

      <aside class="columna-lateral" aria-label="Explicación y pseudocódigo">
        <div id="explicacion-paso" class="panel"></div>
        <div id="panel-pseudocodigo" class="panel"></div>
      </aside>
    </main>

    <div id="fondo-drawer" class="fondo-drawer" aria-hidden="true"></div>

    <aside
      id="drawer-info"
      class="drawer-info"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-drawer-info"
      aria-hidden="true"
    >
      <div class="drawer-info__cabecera">
        <h2 id="titulo-drawer-info" class="drawer-info__titulo">
          <span>${metaEjercicio.id}</span>
          ${crearBadgeDificultadHtml(metaEjercicio.dificultad)}
        </h2>
        <button
          type="button"
          class="boton-cerrar-drawer"
          id="boton-cerrar-info"
          aria-label="Cerrar panel de información"
          title="Cerrar (Esc)"
        >×</button>
      </div>

      <div class="drawer-info__cuerpo">
        <div class="metadatos-drawer">
          <div class="item-metadato">
            <span class="item-metadato__etiqueta">Ejercicio (#${indice + 1} de 26 en orden de dificultad)</span>
            <div class="item-metadato__valor">${metaEjercicio.titulo}</div>
          </div>
          <div class="item-metadato">
            <span class="item-metadato__etiqueta">Categoría algorítmica</span>
            <div class="item-metadato__valor">${categoria ? `${categoria.id}. ${categoria.nombre}` : "General"}</div>
          </div>
          <div class="item-metadato">
            <span class="item-metadato__etiqueta">Complejidad temporal / Cota</span>
            <div class="item-metadato__valor">${metaEjercicio.complejidad}</div>
          </div>
          ${bloqueRepetidosDrawer}
        </div>

        <section class="caja-drawer caja-drawer--enunciado">
          <div class="caja-drawer__cabecera">Planteamiento del problema</div>
          <div class="caja-drawer__contenido">${metaEjercicio.enunciadoHtml}</div>
        </section>

        <section class="caja-drawer caja-drawer--idea">
          <div class="caja-drawer__cabecera">Idea clave e intuición</div>
          <div class="caja-drawer__contenido">${metaEjercicio.ideaClaveHtml}</div>
        </section>

        ${
          SOLUCIONES_HTML[metaEjercicio.id]
            ? `
        <section class="caja-drawer caja-drawer--solucion">
          <div class="caja-drawer__cabecera">Solución</div>
          <div class="caja-drawer__contenido">${SOLUCIONES_HTML[metaEjercicio.id]}</div>
        </section>`
            : ""
        }
      </div>
    </aside>

    <aside
      id="drawer-simplificado"
      class="drawer-info"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-drawer-simplificado"
      aria-hidden="true"
    >
      <div class="drawer-info__cabecera">
        <h2 id="titulo-drawer-simplificado" class="drawer-info__titulo">
          <span>${metaEjercicio.id} — Simplificado</span>
          ${crearBadgeDificultadHtml(metaEjercicio.dificultad)}
        </h2>
        <button
          type="button"
          class="boton-cerrar-drawer"
          id="boton-cerrar-simplificado"
          aria-label="Cerrar panel simplificado"
          title="Cerrar (Esc)"
        >×</button>
      </div>

      <div class="drawer-info__cuerpo">
        <div class="item-metadato">
          <span class="item-metadato__etiqueta">Respuesta mínima para recordar</span>
          <div class="item-metadato__valor">${metaEjercicio.titulo}</div>
        </div>

        <section class="caja-drawer caja-drawer--simplificado">
          <div class="caja-drawer__cabecera">En palabras (lo mínimo necesario)</div>
          <div class="caja-drawer__contenido">${SIMPLIFICADOS_HTML[metaEjercicio.id] || ""}</div>
        </section>
      </div>
    </aside>
  `;

  // Conectar selector de tema
  const botonTema = document.getElementById("boton-tema-ejercicio");
  conectarBotonTema(botonTema);

  // Conectar boton toggle de estudio (clic / desclic)
  const botonEstudio = document.getElementById("boton-estudio-ejercicio");
  function pintarBotonEstudio(marcado) {
    botonEstudio.classList.toggle("activo", marcado);
    botonEstudio.setAttribute("aria-pressed", marcado ? "true" : "false");
    botonEstudio.textContent = marcado ? "✓ Estudiado" : "○ Estudiar";
  }
  pintarBotonEstudio(estaEstudiado(metaEjercicio.id));
  botonEstudio.addEventListener("click", () => {
    const nuevoEstado = alternarEstudiado(metaEjercicio.id);
    pintarBotonEstudio(nuevoEstado);
  });

  // Logica compartida de apertura y cierre de ambos drawers laterales
  const botonInfo = document.getElementById("boton-abrir-info");
  const botonCerrarInfo = document.getElementById("boton-cerrar-info");
  const drawerInfo = document.getElementById("drawer-info");

  const botonSimp = document.getElementById("boton-abrir-simplificado");
  const botonCerrarSimp = document.getElementById("boton-cerrar-simplificado");
  const drawerSimp = document.getElementById("drawer-simplificado");

  const fondoDrawer = document.getElementById("fondo-drawer");

  const paneles = {
    info: { drawer: drawerInfo, botonAbrir: botonInfo, botonCerrar: botonCerrarInfo },
    simplificado: { drawer: drawerSimp, botonAbrir: botonSimp, botonCerrar: botonCerrarSimp }
  };

  let panelActivo = null;

  function abrirPanel(clave) {
    Object.entries(paneles).forEach(([nombre, p]) => {
      const activo = nombre === clave;
      p.drawer.classList.toggle("abierto", activo);
      p.drawer.setAttribute("aria-hidden", activo ? "false" : "true");
      p.botonAbrir.classList.toggle("boton-info-activo", activo);
      p.botonAbrir.setAttribute("aria-expanded", activo ? "true" : "false");
    });

    const hayAlguno = clave !== null;
    fondoDrawer.classList.toggle("abierto", hayAlguno);
    document.body.setAttribute("data-drawer-abierto", hayAlguno ? "true" : "false");

    const previo = panelActivo;
    panelActivo = clave;

    if (hayAlguno) {
      paneles[clave].botonCerrar.focus();
    } else if (previo && paneles[previo]) {
      paneles[previo].botonAbrir.focus();
    }
  }

  botonInfo.addEventListener("click", () => {
    abrirPanel(panelActivo === "info" ? null : "info");
  });

  botonSimp.addEventListener("click", () => {
    abrirPanel(panelActivo === "simplificado" ? null : "simplificado");
  });

  botonCerrarInfo.addEventListener("click", () => abrirPanel(null));
  botonCerrarSimp.addEventListener("click", () => abrirPanel(null));
  fondoDrawer.addEventListener("click", () => abrirPanel(null));

  window.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && panelActivo !== null) {
      evento.preventDefault();
      abrirPanel(null);
    }
  });

  return {
    lienzo: document.getElementById("lienzo-visual"),
    controles: document.getElementById("controles-stepper"),
    explicacion: document.getElementById("explicacion-paso"),
    pseudocodigo: document.getElementById("panel-pseudocodigo"),
    metaEjercicio
  };
}
