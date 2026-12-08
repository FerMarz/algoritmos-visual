// ==========================================================================
// _stub.js — Modulo temporal para ejercicios pendientes de implementar
//            Demuestra el funcionamiento del stepper y el cascaron comun
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { obtenerCategoriaPorId } from "../data/ejercicios.js";

const ICONO_CONSTRUCCION = `
<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
  <polyline points="2 17 12 22 22 17"></polyline>
  <polyline points="2 12 12 17 22 12"></polyline>
</svg>`;

/**
 * Inicializa la vista temporal ("Pendiente de implementar") usando crearStepper.
 *
 * @param {Object} contexto Objeto retornado por montarPaginaEjercicio(id)
 */
export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo,
  metaEjercicio
}) {
  const categoria = obtenerCategoriaPorId(metaEjercicio.categoriaId);

  const lineasPseudocodigo = [
    `// Módulo interactivo pendiente para ${metaEjercicio.id}`,
    `Cargar instancia del micro-ejemplo (${metaEjercicio.id})`,
    `Generar snapshots inmutables pasos[]`,
    `Renderizar visualización SVG / tabla interactiva`
  ];

  const pasos = [
    {
      titulo: `${metaEjercicio.id} — Pendiente de implementar`,
      explicacionHtml: `
        <p>El cascarón base de <strong>${metaEjercicio.id}</strong> (${metaEjercicio.titulo}) ya está conectado al motor de pasos y a los metadatos del compilado.</p>
        <p>Pulsa el botón <strong>Info</strong> en la barra superior para consultar desde ahora el enunciado completo, la idea clave y su complejidad.</p>
      `,
      linea: [1, 2],
      estado: {
        etapa: "Pendiente de implementar",
        subtitulo: "Arquitectura Fase 0 verificada y lista para recibir el visualizador específico."
      }
    },
    {
      titulo: "Motor Stepper activo",
      explicacionHtml: `
        <p>Este reproductor ya soporta avance, retroceso, reproducción automática con velocidad ajustable (<code>0.5x</code> a <code>2x</code>) y resaltado sincronizado de líneas.</p>
      `,
      linea: 3,
      estado: {
        etapa: "Reproducción por snapshots inmutables",
        subtitulo: "Prueba las flechas del teclado (← / →), Espacio para Play/Pausa o R para reiniciar."
      }
    },
    {
      titulo: "Listo para la siguiente fase",
      explicacionHtml: `
        <p>En la fase correspondiente sustituiremos <code>_stub.js</code> por <code>${metaEjercicio.id}.js</code> conservando intacta esta página y su navegación por dificultad.</p>
      `,
      linea: 4,
      estado: {
        etapa: "Conector preparado",
        subtitulo: `Complejidad objetivo: ${metaEjercicio.complejidad}`
      }
    }
  ];

  function renderizarEstadoStub(estado) {
    const notaRep =
      metaEjercicio.repetidos && metaEjercicio.repetidos.length > 0
        ? `<span class="pildora-meta">Equivalente a: ${metaEjercicio.repetidos.join(", ")}</span>`
        : "";

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Lienzo interactivo — ${metaEjercicio.id}</h2>
        <span class="badge-estado badge-estado--pendiente">
          <span class="punto-estado"></span>Pendiente
        </span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="vista-stub">
          <div class="vista-stub__icono">${ICONO_CONSTRUCCION}</div>
          <span class="vista-stub__estado">${estado.etapa}</span>
          <h3>${metaEjercicio.titulo}</h3>
          <p>${estado.subtitulo}</p>
          <div class="vista-stub__pildoras">
            <span class="pildora-meta">${categoria ? categoria.nombre : "Algoritmos"}</span>
            <span class="pildora-meta">Cota: ${metaEjercicio.complejidad}</span>
            ${notaRep}
          </div>
        </div>
      </div>
    `;
  }

  return crearStepper({
    contenedorControles: controles,
    contenedorExplicacion: explicacion,
    contenedorPseudocodigo: pseudocodigo,
    lineasPseudocodigo,
    pasos,
    alRenderizarEstado: renderizarEstadoStub
  });
}

export const montarStub = inicializarEjercicio;
