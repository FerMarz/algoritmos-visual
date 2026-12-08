// ==========================================================================
// T3-E6.js — Ruta mas corta con a lo mas k ciudades intermedias (PD por capas)
//            Instancia: 4 ciudades, k=1 (L=2 carreteras). Optimo c1->c2->c4 = 8
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarGrafoSvg } from "../core/grafo_svg.js";

const NODOS_T3E6 = [
  { id: "c1", etiqueta: "c₁", x: 76, y: 120 },
  { id: "c3", etiqueta: "c₃", x: 256, y: 44 },
  { id: "c2", etiqueta: "c₂", x: 282, y: 132 },
  { id: "c4", etiqueta: "c₄", x: 484, y: 120 }
];

const ARISTAS_BASE_T3E6 = [
  { id: "1-2", desde: "c1", hasta: "c2", etiqueta: 4 },
  { id: "1-3", desde: "c1", hasta: "c3", etiqueta: 1 },
  { id: "3-2", desde: "c3", hasta: "c2", etiqueta: 1 },
  { id: "2-4", desde: "c2", hasta: "c4", etiqueta: 4 },
  { id: "1-4", desde: "c1", hasta: "c4", etiqueta: 10, curva: 72 }
];

const LINEAS_PSEUDOCODIGO = [
  "L ← min(k + 1, n - 1)  // tope de carreteras permitidas (L = 2)",
  "DP[0][1] ← 0; DP[0][v] ← ∞ para v = 2..n",
  "para t ← 1 hasta L hacer  // capa t usa SOLO valores de la fila t - 1",
  "    para v ← 1 hasta n hacer",
  "        DP[t][v] ← DP[t - 1][v]",
  "        para u ← 1 hasta n hacer",
  "            si DP[t - 1][u] + D[u, v] < DP[t][v] entonces",
  "                DP[t][v] ← DP[t - 1][u] + D[u, v]; prev[t][v] ← u",
  "retornar DP[L][n] y reconstruir desde (L, n) hacia c1"
];

export function generarPasosT3E6() {
  return [
    {
      titulo: "Capa t = 0: caso base (0 carreteras)",
      explicacionHtml: `
        <p>Con <code>k = 1</code> ciudad intermedia, el tope efectivo de carreteras es <strong><code>L = min(k + 1, n − 1) = 2</code></strong>.</p>
        <p>En <code>t = 0</code> solo es alcanzable el origen <code>c₁</code> con costo <code>0</code>; todas las demás ciudades valen <code>∞</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        fase: "Capa t = 0 (caso base)",
        tipoFase: "primario",
        dp: [
          [0, Infinity, Infinity, Infinity],
          [null, null, null, null],
          [null, null, null, null]
        ],
        filaLectura: null,
        filaEscritura: 0,
        celdaLectura: null,
        celdaEscritura: null,
        aristasEstado: {},
        aristasPunteadas: {},
        costosNodos: { c1: "0", c2: "∞", c3: "∞", c4: "∞" },
        rutaOptima: null
      }
    },
    {
      titulo: "Capa t = 1: rutas de a lo más 1 carretera",
      explicacionHtml: `
        <p>Leyendo únicamente de la fila <strong><code>t = 0</code></strong>, relajamos las carreteras salientes desde <code>c₁</code>:</p>
        <p><code>DP[1][2] = 4</code>, <code>DP[1][3] = 1</code> y la directa cara <code>DP[1][4] = 10</code>.</p>
      `,
      linea: [3, 4, 5, 6, 7, 8],
      estado: {
        fase: "Capa t = 1 (≤ 1 carretera)",
        tipoFase: "ambar",
        dp: [
          [0, Infinity, Infinity, Infinity],
          [0, 4, 1, 10],
          [null, null, null, null]
        ],
        filaLectura: 0,
        filaEscritura: 1,
        celdaLectura: "0,0",
        celdaEscritura: null,
        aristasEstado: { "1-2": "ambar", "1-3": "ambar", "1-4": "ambar" },
        aristasPunteadas: {},
        costosNodos: { c1: "0", c2: "4", c3: "1", c4: "10" },
        rutaOptima: null
      }
    },
    {
      titulo: "Capa t = 2 (parte 1): actualizar c₁, c₂ y c₃ leyendo de t = 1",
      explicacionHtml: `
        <p>En la capa <code>t = 2</code> leemos de la fila <strong><code>t = 1</code></strong>: <code>c₃ → c₂</code> mejora <code>c₂</code> a <code>DP[2][2] = DP[1][3] + 1 = 2</code> (2 carreteras: <code>c₁→c₃→c₂</code>), y <code>DP[2][3] = 1</code>.</p>
      `,
      linea: [3, 6, 7, 8],
      estado: {
        fase: "Capa t = 2: DP[2][2] = 2",
        tipoFase: "ambar",
        dp: [
          [0, Infinity, Infinity, Infinity],
          [0, 4, 1, 10],
          [0, 2, 1, null]
        ],
        filaLectura: 1,
        filaEscritura: 2,
        celdaLectura: "1,2",
        celdaEscritura: "2,1",
        aristasEstado: { "1-3": "primario", "3-2": "ambar" },
        aristasPunteadas: {},
        costosNodos: { c1: "0", c2: "2 (t=2)", c3: "1", c4: "10" },
        rutaOptima: null
      }
    },
    {
      titulo: "Capa t = 2 (cuidado clave): DP[2][4] lee DP[1][2] = 4, ¡NO DP[2][2] = 2!",
      explicacionHtml: `
        <p>Para calcular <strong><code>DP[2][4]</code></strong> consultamos la fila <strong><code>t − 1 = 1</code></strong> (azul): <code>DP[1][2] + D[2,4] = 4 + 4 = <strong>8</strong></code> (mejor que <code>10</code>).</p>
        <p><strong>¡Cuidado!</strong> Si hubiéramos leído <code>DP[2][2] = 2</code> de la misma fila <code>t = 2</code>, obtendríamos <code>2 + 4 = 6</code>, violando el límite al usar 3 carreteras (<code>c₁→c₃→c₂→c₄</code>, 2 intermedias &gt; <code>k = 1</code>).</p>
      `,
      linea: [6, 7, 8],
      estado: {
        fase: "¡Clave! Lee fila t−1 (4+4 = 8)",
        tipoFase: "ambar",
        dp: [
          [0, Infinity, Infinity, Infinity],
          [0, 4, 1, 10],
          [0, 2, 1, 8]
        ],
        filaLectura: 1,
        filaEscritura: 2,
        celdaLectura: "1,1",
        celdaEscritura: "2,3",
        aristasEstado: { "1-2": "primario", "2-4": "verde", "1-3": "rojo", "3-2": "rojo" },
        aristasPunteadas: { "1-3": true, "3-2": true },
        costosNodos: { c1: "0", c2: "4 (t=1)", c3: "1", c4: "8" },
        rutaOptima: null
      }
    },
    {
      titulo: "Resultado y reconstrucción: c₁ → c₂ → c₄ (costo 8) vs. trampa ilegal (6)",
      explicacionHtml: `
        <p>Reconstruimos desde <code>(t = 2, c₄)</code>: <code>c₄ ← c₂</code> (en <code>t = 1</code>) y <code>c₂ ← c₁</code> (en <code>t = 0</code>), obteniendo la ruta válida óptima <strong><code>c₁ → c₂ → c₄</code></strong> de costo <strong><code>8</code></strong> (2 carreteras, 1 intermedia).</p>
        <p>En rojo punteado se contrasta la ruta <code>c₁ → c₃ → c₂ → c₄</code>: cuesta <code>6</code>, pero usa 2 intermedias y queda prohibida.</p>
      `,
      linea: 9,
      estado: {
        fase: "Óptimo válido: c₁ → c₂ → c₄ (8)",
        tipoFase: "verde",
        dp: [
          [0, Infinity, Infinity, Infinity],
          [0, 4, 1, 10],
          [0, 2, 1, 8]
        ],
        filaLectura: null,
        filaEscritura: null,
        celdaLectura: null,
        celdaEscritura: "2,3",
        aristasEstado: { "1-2": "verde", "2-4": "verde", "1-3": "rojo", "3-2": "rojo", "1-4": "atenuado" },
        aristasPunteadas: { "1-3": true, "3-2": true, "1-4": true },
        costosNodos: { c1: "0", c2: "4", c3: "1", c4: "8 ✓" },
        rutaOptima: { nodos: ["c1", "c2", "c4"], costo: 8, aristas: 2 }
      }
    }
  ];
}

function formatearValorDp(val) {
  if (val === null) return "·";
  if (val === Infinity) return "∞";
  return String(val);
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT3E6();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const nodosSvg = NODOS_T3E6.map((n) => ({
      ...n,
      estado:
        estado.rutaOptima && estado.rutaOptima.nodos.includes(n.id)
          ? "verde"
          : n.id === "c1" || n.id === "c4"
            ? "primario"
            : "normal",
      subetiqueta: estado.costosNodos[n.id]
    }));

    const aristasSvg = ARISTAS_BASE_T3E6.map((ar) => ({
      ...ar,
      estado: estado.aristasEstado[ar.id] || "normal",
      punteada: Boolean(estado.aristasPunteadas[ar.id])
    }));

    const filasTabla = [0, 1, 2]
      .map((t) => {
        const esLectura = estado.filaLectura === t;
        const esEscritura = estado.filaEscritura === t;
        const badgeFila = esLectura
          ? " (lee)"
          : esEscritura
            ? " (escribe)"
            : "";

        const celdas = [0, 1, 2, 3]
          .map((cIdx) => {
            const clave = `${t},${cIdx}`;
            let cls = "";
            if (estado.celdaEscritura === clave) {
              cls = estado.rutaOptima ? "celda-optima" : "celda-calculada";
            } else if (estado.celdaLectura === clave) {
              cls = "celda-consultada";
            } else if (esEscritura && estado.dp[t][cIdx] !== null) {
              cls = "celda-calculada";
            } else if (esLectura) {
              cls = "celda-consultada";
            }
            return `<td class="${cls}">${formatearValorDp(estado.dp[t][cIdx])}</td>`;
          })
          .join("");

        return `<tr><th class="encabezado-fila">t = ${t}${badgeFila}</th>${celdas}</tr>`;
      })
      .join("");

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">PD por Capas — Ruta Más Corta con ≤ k = 1 Intermedia</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="svg-caja">
            ${renderizarGrafoSvg({
              anchoViewBox: 560,
              altoViewBox: 210,
              radioNodo: 20,
              dirigido: true,
              idPrefijo: "capas-k",
              nodos: nodosSvg,
              aristas: aristasSvg,
              descripcionAria: "Grafo dirigido de 4 ciudades para ruta más corta con k=1 intermedia"
            })}
            <div class="leyenda-svg">
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--verde"></span>Válida óptima (≤ 2 saltos, costo 8)</span>
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--rojo"></span>Trampa ilegal (3 saltos, costo 6)</span>
            </div>
          </div>

          <div class="tabla-dp-contenedor">
            <div class="subtitulo-bloque">Tabla DP[t][v] (azul: fila leída t − 1 · ámbar: fila escrita t)</div>
            <table class="tabla-dp">
              <thead>
                <tr>
                  <th class="encabezado-fila">Capa t</th>
                  <th>c₁</th><th>c₂</th><th>c₃</th><th>c₄</th>
                </tr>
              </thead>
              <tbody>${filasTabla}</tbody>
            </table>
          </div>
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

export const configuracionT3E6 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT3E6
};
