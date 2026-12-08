// ==========================================================================
// T5-E3.js — Actualizar MST al agregar una arista e en O(n)
//            Instancia: T={(1,2):2, (2,3):7, (3,4):4} (w=13) + e=(1,4):5 -> 11
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarGrafoSvg } from "../core/grafo_svg.js";

const NODOS_T5E3 = [
  { id: "1", x: 130, y: 54 },
  { id: "2", x: 130, y: 178 },
  { id: "3", x: 430, y: 178 },
  { id: "4", x: 430, y: 54 }
];

const LINEAS_PSEUDOCODIGO = [
  "// Entrada: MST T (n-1 aristas) y nueva arista e = (u, v) de peso w",
  "P ← camino unico entre u y v en T mediante DFS/BFS  // O(n)",
  "e_max ← arista de peso maximo en P (peso w_max)",
  "si w < w_max entonces",
  "    T' ← (T ∖ {e_max}) ∪ {e}  // reemplazar arista mas pesada del ciclo",
  "si no",
  "    T' ← T  // descartar e",
  "retornar T'"
];

export function generarPasosT5E3() {
  return [
    {
      titulo: "Inicio: MST T (peso 13) y nueva arista e = (1, 4): 5",
      explicacionHtml: `
        <p>Partimos del MST <code>T = {(1,2):2, (2,3):7, (3,4):4}</code> con peso total <strong><code>w(T) = 13</code></strong>.</p>
        <p>Llega la nueva arista <code>e = (1, 4)</code> de peso <code>w = 5</code>. Por la Propiedad del Ciclo, basta trabajar sobre <code>T ∪ {e}</code> en O(<var>n</var>).</p>
      `,
      linea: 1,
      estado: {
        fase: "MST inicial (w = 13)",
        tipoFase: "primario",
        pesoMst: 13,
        caminoTexto: "Pendiente",
        eMax: null,
        aristas: [
          { desde: "1", hasta: "2", etiqueta: 2, estado: "primario" },
          { desde: "2", hasta: "3", etiqueta: 7, estado: "primario" },
          { desde: "3", hasta: "4", etiqueta: 4, estado: "primario" },
          { desde: "1", hasta: "4", etiqueta: "5 (nueva)", estado: "ambar", punteada: true }
        ],
        nodosActivos: ["1", "4"],
        comparativa: null,
        mstFinal: [{ u: "1", v: "2", w: 2 }, { u: "2", v: "3", w: 7 }, { u: "3", v: "4", w: 4 }]
      }
    },
    {
      titulo: "DFS sobre T (1/3): recorrer arista (1, 2) de peso 2",
      explicacionHtml: `
        <p>Buscamos el único camino <code>P</code> de <code>1</code> a <code>4</code> en <code>T</code>.</p>
        <p>Inspeccionamos <code>(1, 2): 2</code> → máximo parcial <code>e<sub>max</sub> = (1, 2)</code> con <code>w<sub>max</sub> = 2</code>.</p>
      `,
      linea: [2, 3],
      estado: {
        fase: "DFS en T: buscando P(1→4)",
        tipoFase: "ambar",
        pesoMst: 13,
        caminoTexto: "1 — 2 ...",
        eMax: { id: "(1,2)", w: 2 },
        aristas: [
          { desde: "1", hasta: "2", etiqueta: 2, estado: "ambar" },
          { desde: "2", hasta: "3", etiqueta: 7, estado: "primario" },
          { desde: "3", hasta: "4", etiqueta: 4, estado: "primario" },
          { desde: "1", hasta: "4", etiqueta: "5 (nueva)", estado: "atenuado", punteada: true }
        ],
        nodosActivos: ["1", "2"],
        comparativa: null,
        mstFinal: null
      }
    },
    {
      titulo: "DFS sobre T (2/3): recorrer (2, 3) de peso 7 → ¡nuevo máximo!",
      explicacionHtml: `
        <p>Avanzamos por <code>(2, 3): 7</code>. Como <code>7 &gt; 2</code>, actualizamos el máximo del camino a <strong><code>e<sub>max</sub> = (2, 3)</code> (<code>w<sub>max</sub> = 7</code>)</strong>.</p>
      `,
      linea: [2, 3],
      estado: {
        fase: "DFS en T: e_max = (2,3): 7",
        tipoFase: "ambar",
        pesoMst: 13,
        caminoTexto: "1 — 2 — 3 ...",
        eMax: { id: "(2,3)", w: 7 },
        aristas: [
          { desde: "1", hasta: "2", etiqueta: 2, estado: "ambar" },
          { desde: "2", hasta: "3", etiqueta: "7 (máx)", estado: "rojo" },
          { desde: "3", hasta: "4", etiqueta: 4, estado: "primario" },
          { desde: "1", hasta: "4", etiqueta: "5 (nueva)", estado: "atenuado", punteada: true }
        ],
        nodosActivos: ["2", "3"],
        comparativa: null,
        mstFinal: null
      }
    },
    {
      titulo: "DFS sobre T (3/3): llegar a 4 por (3, 4): 4",
      explicacionHtml: `
        <p>Llegamos a <code>4</code> por <code>(3, 4): 4</code> (<code>4 &lt; 7</code>). El camino único es <strong><code>P = 1 — 2 — 3 — 4</code></strong> y su arista más pesada es <strong><code>e<sub>max</sub> = (2, 3): 7</code></strong>.</p>
      `,
      linea: [2, 3],
      estado: {
        fase: "Camino P completo",
        tipoFase: "ambar",
        pesoMst: 13,
        caminoTexto: "1 — 2 — 3 — 4",
        eMax: { id: "(2,3)", w: 7 },
        aristas: [
          { desde: "1", hasta: "2", etiqueta: 2, estado: "ambar" },
          { desde: "2", hasta: "3", etiqueta: "7 (máx)", estado: "rojo" },
          { desde: "3", hasta: "4", etiqueta: 4, estado: "ambar" },
          { desde: "1", hasta: "4", etiqueta: "5 (nueva)", estado: "atenuado", punteada: true }
        ],
        nodosActivos: ["3", "4"],
        comparativa: null,
        mstFinal: null
      }
    },
    {
      titulo: "Ciclo único T + e: comparar w(e) = 5 < w_max = 7",
      explicacionHtml: `
        <p>Al cerrar el ciclo <code>1–2–3–4–1</code>, comparamos la nueva arista <code>w(1,4) = 5</code> contra la más pesada del ciclo <code>w(2,3) = 7</code>.</p>
        <p>Como <strong><code>5 &lt; 7</code></strong>, reemplazar <code>(2, 3)</code> por <code>(1, 4)</code> reduce el peso total del árbol generador en 2 unidades.</p>
      `,
      linea: [4, 5],
      estado: {
        fase: "Decisión: 5 < 7 (Reemplazar)",
        tipoFase: "ambar",
        pesoMst: 13,
        caminoTexto: "1 — 2 — 3 — 4",
        eMax: { id: "(2,3)", w: 7 },
        aristas: [
          { desde: "1", hasta: "2", etiqueta: 2, estado: "primario" },
          { desde: "2", hasta: "3", etiqueta: "7 (sale)", estado: "rojo", punteada: true },
          { desde: "3", hasta: "4", etiqueta: 4, estado: "primario" },
          { desde: "1", hasta: "4", etiqueta: "5 (entra)", estado: "verde" }
        ],
        nodosActivos: ["1", "4"],
        comparativa: {
          ganador: "entra",
          aristaMax: "e_max = (2,3) → peso 7",
          aristaNueva: "e = (1,4) → peso 5 < 7 ✓"
        },
        mstFinal: null
      }
    },
    {
      titulo: "Nuevo MST T': peso baja de 13 a 11",
      explicacionHtml: `
        <p>Eliminamos <code>(2, 3): 7</code> e insertamos <code>(1, 4): 5</code>. El nuevo MST es <strong><code>T' = {(1,2):2, (1,4):5, (3,4):4}</code></strong> con peso <code>13 − 7 + 5 = <strong>11</strong></code> en tiempo O(<var>n</var>).</p>
      `,
      linea: [5, 8],
      estado: {
        fase: "Nuevo MST T' (w = 11)",
        tipoFase: "verde",
        pesoMst: 11,
        caminoTexto: "1 — 2 — 3 — 4",
        eMax: { id: "(2,3)", w: 7 },
        aristas: [
          { desde: "1", hasta: "2", etiqueta: 2, estado: "primario" },
          { desde: "2", hasta: "3", etiqueta: "7 (eliminada)", estado: "rojo", punteada: true },
          { desde: "3", hasta: "4", etiqueta: 4, estado: "primario" },
          { desde: "1", hasta: "4", etiqueta: "5 (en T')", estado: "verde" }
        ],
        nodosActivos: [],
        comparativa: {
          ganador: "entra",
          aristaMax: "Peso anterior w(T) = 13",
          aristaNueva: "Nuevo peso w(T') = 13 − 7 + 5 = 11"
        },
        mstFinal: [{ u: "1", v: "2", w: 2 }, { u: "1", v: "4", w: 5 }, { u: "3", v: "4", w: 4 }]
      }
    }
  ];
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT5E3();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const setActivos = new Set(estado.nodosActivos);
    const nodosSvg = NODOS_T5E3.map((n) => ({
      ...n,
      estado: setActivos.has(n.id) ? "ambar" : "primario"
    }));

    const compHtml = estado.comparativa
      ? `
        <div class="tarjeta-comparacion">
          <div class="opcion-decision">
            <span class="opcion-decision__etiqueta">Arista más pesada del ciclo</span>
            <span class="opcion-decision__formula">${estado.comparativa.aristaMax}</span>
          </div>
          <div class="opcion-decision ganadora">
            <span class="opcion-decision__etiqueta">Nueva arista e = (1, 4)</span>
            <span class="opcion-decision__formula">${estado.comparativa.aristaNueva}</span>
          </div>
        </div>
      `
      : "";

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Actualizar MST en O(n) — Propiedad del Ciclo</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica pildora-metrica--verde">Peso MST: ${estado.pesoMst}</span>
              <span class="pildora-metrica">Camino P: ${estado.caminoTexto}</span>
              <span class="pildora-metrica pildora-metrica--ambar">e_max: ${estado.eMax ? `${estado.eMax.id}:${estado.eMax.w}` : "—"}</span>
              <span class="pildora-metrica">Nueva: (1,4): 5</span>
            </div>
          </div>

          <div class="svg-caja">
            ${renderizarGrafoSvg({
              anchoViewBox: 560,
              altoViewBox: 232,
              radioNodo: 21,
              dirigido: false,
              idPrefijo: "mst-add",
              nodos: nodosSvg,
              aristas: estado.aristas,
              descripcionAria: "MST de 4 nodos con arista nueva (1,4) de peso 5"
            })}
          </div>

          ${compHtml}
        </div>
      </div>
    `;
  }

  return crearStepper({
    contenedorControles: controles,
    contenedorExplicacion: explicacion,
    contenedorPseudocodigo: pseudocodigo,
    lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
    pasos,
    alRenderizarEstado: renderizarEstado
  });
}

export const configuracionT5E3 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT5E3
};
