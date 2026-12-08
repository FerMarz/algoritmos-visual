// ==========================================================================
// T6-E6.js — Conjunto independiente de peso maximo en arbol binario
//            Instancia: r(8) -> L(6), R(5); L -> a(4), nulo. Optimo {r, a}=12
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarArbolDpSvg } from "../core/arbol_dp.js";

export const NODOS_T6E6 = [
  { id: "r", peso: 8, x: 280, y: 36 },
  { id: "L", peso: 6, x: 165, y: 136 },
  { id: "R", peso: 5, x: 395, y: 136 },
  { id: "a", peso: 4, x: 95, y: 236 },
  { id: "nulo_L", x: 235, y: 236, esNulo: true }
];

export const ARISTAS_T6E6 = [
  { desde: "r", hasta: "L", etiqueta: "L" },
  { desde: "r", hasta: "R", etiqueta: "R" },
  { desde: "L", hasta: "a", etiqueta: "L" },
  { desde: "L", hasta: "nulo_L", etiqueta: "R", esNulo: true }
];

const LINEAS_PSEUDOCODIGO = [
  "// Caso base: DP[nulo][Si] = DP[nulo][No] = 0",
  "funcion postordenBinario(v):  // O(1) por nodo",
  "    si v == nulo retornar (0, 0)",
  "    (siL, noL) ← postordenBinario(v.izq)",
  "    (siR, noR) ← postordenBinario(v.der)",
  "    DP[v][Si] ← w(v) + noL + noR",
  "    DP[v][No] ← max(siL, noL) + max(siR, noR)",
  "funcion reconstruir(v, padreIncluido):",
  "    si v == nulo retornar",
  "    si no padreIncluido y DP[v][Si] > DP[v][No] entonces incluir v; bajar con Verdadero",
  "    si no excluir v; bajar a v.izq y v.der con Falso"
];

export function generarPasosT6E6() {
  return [
    {
      titulo: "Inicio: árbol binario y caso base ∅ (0, 0)",
      explicacionHtml: `
        <p>En un árbol binario cada nodo tiene a lo sumo 2 hijos (<code>L</code> y <code>R</code>). Usamos el centinela <code>DP[∅] = (0, 0)</code> para evaluar cada nodo en <strong>O(1)</strong>.</p>
      `,
      linea: [1, 2, 3],
      estado: {
        fase: "Fase 1: Postorden binario",
        tipoFase: "primario",
        valoresDp: {},
        nodoActivo: null,
        hijosConsultados: ["nulo_L"],
        incluidos: [],
        excluidos: [],
        formulaSi: "DP[v][Sí] = w(v) + DP[L][No] + DP[R][No]",
        formulaNo: "DP[v][No] = máx(L) + máx(R)",
        ganadorFormula: null
      }
    },
    {
      titulo: "Postorden — Hojas: a(4) y R(5)",
      explicacionHtml: `
        <p>Como ambos hijos de <code>a</code> y <code>R</code> son nulos (<code>0, 0</code>), obtenemos directamente:</p>
        <p><code>a: (4, 0)</code> y <code>R: (5, 0)</code>.</p>
      `,
      linea: [3, 6, 7],
      estado: {
        fase: "Fase 1: Hojas a y R",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          R: { si: 5, no: 0 }
        },
        nodoActivo: null,
        hijosConsultados: ["a", "R"],
        incluidos: [],
        excluidos: [],
        formulaSi: "a: 4 + 0 + 0 = 4 · R: 5 + 0 + 0 = 5",
        formulaNo: "a: 0 + 0 = 0 · R: 0 + 0 = 0",
        ganadorFormula: null
      }
    },
    {
      titulo: "Postorden — Nodo L(6) con hijo izquierdo a(4) y derecho ∅",
      explicacionHtml: `
        <p>Consultamos <code>a:(4,0)</code> y el hijo derecho nulo <code>∅:(0,0)</code>:</p>
        <ul>
          <li><code>DP[L][Sí] = 6 + DP[a][No] + DP[∅][No] = 6 + 0 + 0 = 6</code></li>
          <li><code>DP[L][No] = máx(4, 0) + máx(0, 0) = 4</code></li>
        </ul>
      `,
      linea: [4, 5, 6, 7],
      estado: {
        fase: "Fase 1: Evaluando L(6)",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          R: { si: 5, no: 0 },
          L: { si: 6, no: 4 }
        },
        nodoActivo: "L",
        hijosConsultados: ["a", "nulo_L"],
        incluidos: [],
        excluidos: [],
        formulaSi: "DP[L][Sí] = 6 + 0 + 0 = 6",
        formulaNo: "DP[L][No] = máx(4, 0) + 0 = 4",
        ganadorFormula: "si"
      }
    },
    {
      titulo: "Postorden — Raíz r(8)",
      explicacionHtml: `
        <p>Consultamos <code>L:(6,4)</code> y <code>R:(5,0)</code> en tiempo O(1):</p>
        <ul>
          <li><code>DP[r][Sí] = 8 + DP[L][No] + DP[R][No] = 8 + 4 + 0 = <strong>12</strong></code></li>
          <li><code>DP[r][No] = máx(6, 4) + máx(5, 0) = 6 + 5 = 11</code></li>
        </ul>
      `,
      linea: [4, 5, 6, 7],
      estado: {
        fase: "Fase 1 completa: máx(12, 11) = 12",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          R: { si: 5, no: 0 },
          L: { si: 6, no: 4 },
          r: { si: 12, no: 11 }
        },
        nodoActivo: "r",
        hijosConsultados: ["L", "R"],
        incluidos: [],
        excluidos: [],
        formulaSi: "DP[r][Sí] = 8 + 4 + 0 = 12",
        formulaNo: "DP[r][No] = 6 + 5 = 11",
        ganadorFormula: "si"
      }
    },
    {
      titulo: "Fase 2 (reconstrucción): elegir Sí en r → forzar No en L y R",
      explicacionHtml: `
        <p>Como <code>DP[r][Sí] = 12 &gt; DP[r][No] = 11</code>, incluimos <strong><code>r</code></strong> en <code>I = {r}</code> y bajamos a <code>L</code> y <code>R</code> forzando <code>No</code>.</p>
      `,
      linea: [8, 10],
      estado: {
        fase: "Fase 2: r elegido (12 > 11)",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          R: { si: 5, no: 0 },
          L: { si: 6, no: 4 },
          r: { si: 12, no: 11 }
        },
        nodoActivo: "r",
        hijosConsultados: ["L", "R"],
        incluidos: ["r"],
        excluidos: [],
        formulaSi: "r incluido (12 > 11) → I = {r}",
        formulaNo: "L y R forzados a estado No",
        ganadorFormula: "si"
      }
    },
    {
      titulo: "Fase 2: L y R excluidos → a queda libre y toma Sí",
      explicacionHtml: `
        <p><code>L</code> y <code>R</code> se excluyen. Desde <code>L(No)</code> bajamos a <code>a</code> con <code>padreIncluido = Falso</code>: como <code>4 &gt; 0</code>, incluimos <strong><code>a</code></strong>.</p>
      `,
      linea: [10, 11],
      estado: {
        fase: "Fase 2: a elegido (4 > 0)",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          R: { si: 5, no: 0 },
          L: { si: 6, no: 4 },
          r: { si: 12, no: 11 }
        },
        nodoActivo: "a",
        hijosConsultados: [],
        incluidos: ["r", "a"],
        excluidos: ["L", "R"],
        formulaSi: "a elegido (4 > 0) → I = {r, a}",
        formulaNo: "L y R excluidos",
        ganadorFormula: "si"
      }
    },
    {
      titulo: "Resultado óptimo: I = {r, a} con peso 12",
      explicacionHtml: `
        <p>El conjunto independiente de peso máximo del árbol binario es <strong><code>I = {r, a}</code></strong> con peso <code>8 + 4 = 12</code> en O(<var>n</var>).</p>
      `,
      linea: [9, 10],
      estado: {
        fase: "Óptimo: I = {r, a} (peso 12)",
        tipoFase: "verde",
        valoresDp: {
          a: { si: 4, no: 0 },
          R: { si: 5, no: 0 },
          L: { si: 6, no: 4 },
          r: { si: 12, no: 11 }
        },
        nodoActivo: null,
        hijosConsultados: [],
        incluidos: ["r", "a"],
        excluidos: ["L", "R"],
        formulaSi: "Conjunto óptimo I = {r, a}",
        formulaNo: "Peso total = 8 + 4 = 12",
        ganadorFormula: "si"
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
  const pasos = generarPasosT6E6();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const conjunto = estado.incluidos.length > 0 ? `{${estado.incluidos.join(", ")}}` : "∅";
    const pesoActual = estado.incluidos.reduce(
      (acc, id) => acc + (NODOS_T6E6.find((n) => n.id === id)?.peso || 0),
      0
    );

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Árbol Binario — Conjunto Independiente Máximo</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica pildora-metrica--verde">I = ${conjunto} (peso ${pesoActual})</span>
              <span class="pildora-metrica">Caso base: DP[∅] = (0, 0)</span>
            </div>
          </div>

          <div class="svg-caja">
            ${renderizarArbolDpSvg({
              anchoViewBox: 560,
              altoViewBox: 295,
              nodos: NODOS_T6E6,
              aristas: ARISTAS_T6E6,
              valoresDp: estado.valoresDp,
              nodoActivo: estado.nodoActivo,
              hijosConsultados: estado.hijosConsultados,
              incluidos: estado.incluidos,
              excluidos: estado.excluidos,
              descripcionAria: "Árbol binario con raíz r(8), hijos L(6) y R(5), hijo a(4) y nodo nulo"
            })}
          </div>

          <div class="tarjeta-comparacion">
            <div class="opcion-decision ${estado.ganadorFormula === "si" ? "ganadora" : ""}">
              <span class="opcion-decision__etiqueta">Estado Sí (incluir v)</span>
              <span class="opcion-decision__formula">${estado.formulaSi}</span>
            </div>
            <div class="opcion-decision ${estado.ganadorFormula === "no" ? "ganadora" : ""}">
              <span class="opcion-decision__etiqueta">Estado No (excluir v)</span>
              <span class="opcion-decision__formula">${estado.formulaNo}</span>
            </div>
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

export const configuracionT6E6 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT6E6
};
