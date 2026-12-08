// ==========================================================================
// T5-E6.js — Conjunto independiente de peso maximo en arbol general
//            Instancia: r(10) -> a(4), b(5), c(3); b -> d(6). Optimo {r, d}=16
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarArbolDpSvg } from "../core/arbol_dp.js";

export const NODOS_T5E6 = [
  { id: "r", peso: 10, x: 280, y: 36 },
  { id: "a", peso: 4, x: 110, y: 136 },
  { id: "b", peso: 5, x: 280, y: 136 },
  { id: "c", peso: 3, x: 450, y: 136 },
  { id: "d", peso: 6, x: 280, y: 236 }
];

export const ARISTAS_T5E6 = [
  { desde: "r", hasta: "a" },
  { desde: "r", hasta: "b" },
  { desde: "r", hasta: "c" },
  { desde: "b", hasta: "d" }
];

const LINEAS_PSEUDOCODIGO = [
  "funcion postorden(u):  // Fase 1: abajo hacia arriba",
  "    DP[u][Si] ← w(u); DP[u][No] ← 0",
  "    para cada hijo v de u hacer",
  "        postorden(v)",
  "        DP[u][Si] ← DP[u][Si] + DP[v][No]",
  "        DP[u][No] ← DP[u][No] + max(DP[v][Si], DP[v][No])",
  "funcion reconstruir(u, padreIncluido):  // Fase 2: arriba hacia abajo",
  "    si no padreIncluido y DP[u][Si] > DP[u][No] entonces",
  "        agregar u a I; para cada hijo v hacer reconstruir(v, Verdadero)",
  "    si no para cada hijo v hacer reconstruir(v, Falso)"
];

export function generarPasosT5E6() {
  return [
    {
      titulo: "Inicio: árbol general con raíz r(10)",
      explicacionHtml: `
        <p>Recorreremos el árbol en <strong>postorden</strong> (hojas primero) calculando <code>(DP[u][Sí], DP[u][No])</code> en cada nodo.</p>
        <p>Incluir a <code>u</code> prohíbe a todos sus hijos; excluir a <code>u</code> deja libre a cada hijo para tomar su máximo.</p>
      `,
      linea: 1,
      estado: {
        fase: "Fase 1: Postorden",
        tipoFase: "primario",
        valoresDp: {},
        nodoActivo: null,
        hijosConsultados: [],
        incluidos: [],
        excluidos: [],
        formulaSi: "DP[u][Sí] = w(u) + Σ DP[v][No]",
        formulaNo: "DP[u][No] = Σ máx(DP[v][Sí], DP[v][No])",
        ganadorFormula: null
      }
    },
    {
      titulo: "Postorden — Hojas: a(4), d(6) y c(3)",
      explicacionHtml: `
        <p>Las hojas no tienen hijos, así que sus sumatorias son vacías:</p>
        <p><code>a: (4, 0)</code>, <code>d: (6, 0)</code> y <code>c: (3, 0)</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        fase: "Fase 1: Casos base (hojas)",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          d: { si: 6, no: 0 },
          c: { si: 3, no: 0 }
        },
        nodoActivo: null,
        hijosConsultados: ["a", "d", "c"],
        incluidos: [],
        excluidos: [],
        formulaSi: "Hojas: DP[a][Sí]=4, DP[d][Sí]=6, DP[c][Sí]=3",
        formulaNo: "Hojas: DP[a][No]=0, DP[d][No]=0, DP[c][No]=0",
        ganadorFormula: null
      }
    },
    {
      titulo: "Postorden — Nodo interno b(5)",
      explicacionHtml: `
        <p><code>b</code> tiene único hijo <code>d: (6, 0)</code>:</p>
        <ul>
          <li><code>DP[b][Sí] = 5 + DP[d][No] = 5 + 0 = 5</code></li>
          <li><code>DP[b][No] = máx(DP[d][Sí], DP[d][No]) = máx(6, 0) = 6</code></li>
        </ul>
      `,
      linea: [3, 4, 5, 6],
      estado: {
        fase: "Fase 1: Evaluando b(5)",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          d: { si: 6, no: 0 },
          c: { si: 3, no: 0 },
          b: { si: 5, no: 6 }
        },
        nodoActivo: "b",
        hijosConsultados: ["d"],
        incluidos: [],
        excluidos: [],
        formulaSi: "DP[b][Sí] = 5 + DP[d][No] = 5 + 0 = 5",
        formulaNo: "DP[b][No] = máx(6, 0) = 6",
        ganadorFormula: "no"
      }
    },
    {
      titulo: "Postorden — Raíz r(10)",
      explicacionHtml: `
        <p><code>r</code> consulta a sus 3 hijos <code>a:(4,0)</code>, <code>b:(5,6)</code> y <code>c:(3,0)</code>:</p>
        <ul>
          <li><code>DP[r][Sí] = 10 + (0 + 6 + 0) = <strong>16</strong></code></li>
          <li><code>DP[r][No] = máx(4,0) + máx(5,6) + máx(3,0) = 4 + 6 + 3 = 13</code></li>
        </ul>
      `,
      linea: [3, 5, 6],
      estado: {
        fase: "Fase 1 completa: máx(16, 13) = 16",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          d: { si: 6, no: 0 },
          c: { si: 3, no: 0 },
          b: { si: 5, no: 6 },
          r: { si: 16, no: 13 }
        },
        nodoActivo: "r",
        hijosConsultados: ["a", "b", "c"],
        incluidos: [],
        excluidos: [],
        formulaSi: "DP[r][Sí] = 10 + (0 + 6 + 0) = 16",
        formulaNo: "DP[r][No] = 4 + 6 + 3 = 13",
        ganadorFormula: "si"
      }
    },
    {
      titulo: "Fase 2 (reconstrucción): elegir Sí en raíz r",
      explicacionHtml: `
        <p>En la raíz <code>r</code>, como <code>DP[r][Sí] = 16 &gt; DP[r][No] = 13</code>, incluimos <strong><code>r</code></strong> en <code>I = {r}</code>.</p>
        <p>Esto fuerza el estado <code>No</code> (prohibido) en todos sus hijos directos: <code>a, b, c</code>.</p>
      `,
      linea: [7, 8, 9],
      estado: {
        fase: "Fase 2: Reconstrucción top-down",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          d: { si: 6, no: 0 },
          c: { si: 3, no: 0 },
          b: { si: 5, no: 6 },
          r: { si: 16, no: 13 }
        },
        nodoActivo: "r",
        hijosConsultados: ["a", "b", "c"],
        incluidos: ["r"],
        excluidos: [],
        formulaSi: "r elegido (16 > 13) → I = {r}",
        formulaNo: "Hijos a, b, c forzados a No",
        ganadorFormula: "si"
      }
    },
    {
      titulo: "Fase 2: excluir a, b, c → liberar subárbol de d",
      explicacionHtml: `
        <p>Los hijos <code>a</code>, <code>b</code> y <code>c</code> quedan excluidos por ser adyacentes a <code>r</code>.</p>
        <p>Al excluir <code>b</code> (<code>padreIncluido = Falso</code> para <code>d</code>), su hijo <code>d</code> queda libre para elegir su mejor opción.</p>
      `,
      linea: [7, 10],
      estado: {
        fase: "Fase 2: a, b, c excluidos",
        tipoFase: "ambar",
        valoresDp: {
          a: { si: 4, no: 0 },
          d: { si: 6, no: 0 },
          c: { si: 3, no: 0 },
          b: { si: 5, no: 6 },
          r: { si: 16, no: 13 }
        },
        nodoActivo: "b",
        hijosConsultados: ["d"],
        incluidos: ["r"],
        excluidos: ["a", "b", "c"],
        formulaSi: "b excluido → d queda libre",
        formulaNo: "Evaluar d: Sí=6 vs No=0",
        ganadorFormula: null
      }
    },
    {
      titulo: "Resultado óptimo: I = {r, d} con peso 16",
      explicacionHtml: `
        <p>En <code>d</code> se cumple <code>DP[d][Sí] = 6 &gt; DP[d][No] = 0</code>, así que incluimos <strong><code>d</code></strong>.</p>
        <p>Conjunto independiente máximo: <strong><code>I = {r, d}</code></strong> (no adyacentes) con peso <code>10 + 6 = 16</code> en tiempo O(<var>n</var>).</p>
      `,
      linea: [8, 9],
      estado: {
        fase: "Óptimo: I = {r, d} (peso 16)",
        tipoFase: "verde",
        valoresDp: {
          a: { si: 4, no: 0 },
          d: { si: 6, no: 0 },
          c: { si: 3, no: 0 },
          b: { si: 5, no: 6 },
          r: { si: 16, no: 13 }
        },
        nodoActivo: null,
        hijosConsultados: [],
        incluidos: ["r", "d"],
        excluidos: ["a", "b", "c"],
        formulaSi: "Conjunto óptimo I = {r, d}",
        formulaNo: "Peso total = 10 + 6 = 16",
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
  const pasos = generarPasosT5E6();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const conjunto = estado.incluidos.length > 0 ? `{${estado.incluidos.join(", ")}}` : "∅";
    const pesoActual = estado.incluidos.reduce(
      (acc, id) => acc + (NODOS_T5E6.find((n) => n.id === id)?.peso || 0),
      0
    );

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Árbol General — Conjunto Independiente Máximo</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica pildora-metrica--verde">I = ${conjunto} (peso ${pesoActual})</span>
            </div>
          </div>

          <div class="svg-caja">
            ${renderizarArbolDpSvg({
              anchoViewBox: 560,
              altoViewBox: 295,
              nodos: NODOS_T5E6,
              aristas: ARISTAS_T5E6,
              valoresDp: estado.valoresDp,
              nodoActivo: estado.nodoActivo,
              hijosConsultados: estado.hijosConsultados,
              incluidos: estado.incluidos,
              excluidos: estado.excluidos,
              descripcionAria: "Árbol general con raíz r(10), hijos a(4), b(5), c(3) y d(6)"
            })}
          </div>

          <div class="tarjeta-comparacion">
            <div class="opcion-decision ${estado.ganadorFormula === "si" ? "ganadora" : ""}">
              <span class="opcion-decision__etiqueta">Estado Sí (incluir nodo)</span>
              <span class="opcion-decision__formula">${estado.formulaSi}</span>
            </div>
            <div class="opcion-decision ${estado.ganadorFormula === "no" ? "ganadora" : ""}">
              <span class="opcion-decision__etiqueta">Estado No (excluir nodo)</span>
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

export const configuracionT5E6 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT5E6
};
