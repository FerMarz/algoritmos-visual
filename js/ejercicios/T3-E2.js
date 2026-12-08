// ==========================================================================
// T3-E2.js — Poligono x-monotono de perimetro minimo (TSP Bitonico / PD 2D)
//            Instancia: p1(0,1), p2(1,3), p3(2,0), p4(3,2) -> perimetro 4√5
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarPlanoSvg } from "../core/plano_svg.js";

export const PUNTOS_T3E2 = [
  { id: 1, nombre: "p₁", x: 0, y: 1, dx: -20, dy: 4 },
  { id: 2, nombre: "p₂", x: 1, y: 3, dx: 0, dy: -12 },
  { id: 3, nombre: "p₃", x: 2, y: 0, dx: 0, dy: 18 },
  { id: 4, nombre: "p₄", x: 3, y: 2, dx: 22, dy: 4 }
];

const R5 = Math.sqrt(5);
const R10 = Math.sqrt(10);

export function distEuclidiana(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

const LINEAS_PSEUDOCODIGO = [
  "ordenar puntos p1..pn por coordenada x creciente  // O(n log n)",
  "DP[1][2] ← d(p1, p2)  // caso base",
  "para j ← 3 hasta n hacer",
  "    // Caso 1 (i < j - 1): extension obligada desde p[j-1] en O(1)",
  "    para i ← 1 hasta j - 2 hacer",
  "        DP[i][j] ← DP[i][j - 1] + d(p[j - 1], p[j])",
  "    // Caso 2 (diagonal i = j - 1): elegir mejor salto k < j - 1 en O(j)",
  "    DP[j - 1][j] ← min_{1 ≤ k < j - 1} (DP[k][j - 1] + d(p[k], p[j]))",
  "// Cierre del poligono sumando la arista obligada (p[n-1], p[n])",
  "retornar DP[n - 1][n] + d(p[n - 1], p[n])"
];

function celda(simb, val) {
  return { simb, val };
}

export function generarPasosT3E2() {
  const dp12 = celda("√5", R5);
  const dp13 = celda("√5+√10", R5 + R10);
  const dp23 = celda("2√5", 2 * R5);
  const dp14 = celda("2√5+√10", 2 * R5 + R10);
  const dp24 = celda("3√5", 3 * R5);
  const dp34 = celda("3√5", 3 * R5);

  return [
    {
      titulo: "1. Puntos ordenados por x y distancias euclidianas",
      explicacionHtml: `
        <p>Ordenados de izquierda a derecha: <code>p₁(0,1), p₂(1,3), p₃(2,0), p₄(3,2)</code>.</p>
        <p>Las 4 aristas de contorno miden <strong><code>√5 ≈ 2.24</code></strong> (<code>(p₁,p₂), (p₁,p₃), (p₂,p₄), (p₃,p₄)</code>) y las 2 diagonales miden <strong><code>√10 ≈ 3.16</code></strong> (<code>(p₂,p₃), (p₁,p₄)</code>).</p>
      `,
      linea: 1,
      estado: {
        fase: "Ordenados por x",
        tipoFase: "primario",
        estadoActivo: "Inicio",
        tipoTransicion: "Preprocesamiento",
        caminanteI: 1,
        caminanteJ: 1,
        perimetro: null,
        dp: {},
        consultadas: [],
        escrita: null,
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "atenuado", punteado: true, etiqueta: "√5" },
          { desde: [0, 1], hasta: [2, 0], estado: "atenuado", punteado: true, etiqueta: "√5" },
          { desde: [1, 3], hasta: [3, 2], estado: "atenuado", punteado: true, etiqueta: "√5" },
          { desde: [2, 0], hasta: [3, 2], estado: "atenuado", punteado: true, etiqueta: "√5" }
        ],
        poligonos: [],
        puntoCruce: null,
        evaluacion: {
          titulo: "Dos caminantes de izquierda a derecha",
          linea1: "DP[i][j] = longitud mín. cubriendo {p₁..pⱼ}, terminando en pᵢ y pⱼ (i < j)",
          linea2: "Casi todas las celdas (i < j − 1) cuestan O(1) ⇒ total O(n²)."
        },
        comparativaK: null
      }
    },
    {
      titulo: "2. Caso base: DP[1][2] = d(p₁, p₂) = √5 ≈ 2.24",
      explicacionHtml: `
        <p>Un caminante permanece en <code>p₁</code> y el más adelantado avanza a <code>p₂</code>.</p>
        <p>Guardamos <strong><code>DP[1][2] = d(p₁, p₂) = √5 ≈ 2.24</code></strong> (celda diagonal base).</p>
      `,
      linea: 2,
      estado: {
        fase: "Caso base DP[1][2]",
        tipoFase: "primario",
        estadoActivo: "DP[1][2]",
        tipoTransicion: "Caso base",
        caminanteI: 1,
        caminanteJ: 2,
        perimetro: null,
        dp: { "1,2": dp12 },
        consultadas: [],
        escrita: "1,2",
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "ambar", flecha: true, etiqueta: "√5" }
        ],
        poligonos: [],
        puntoCruce: null,
        evaluacion: {
          titulo: "Caso base (i = 1, j = 2)",
          linea1: "DP[1][2] = d(p₁, p₂) = √5 ≈ 2.24",
          linea2: "Caminante atrasado en p₁, adelantado en p₂."
        },
        comparativaK: null
      }
    },
    {
      titulo: "3. j = 3, caso i < j − 1: DP[1][3] = √5 + √10 ≈ 5.40 (en O(1))",
      explicacionHtml: `
        <p>Para <code>DP[1][3]</code> (<code>1 &lt; 2</code>), el otro caminante sigue en <code>p₁</code>, así que quien aterriza en <code>p₃</code> tuvo que venir forzosamente desde <code>p₂</code>.</p>
        <p><code>DP[1][3] = DP[1][2] + d(p₂, p₃) = √5 + √10 ≈ <strong>5.40</strong></code> en una sola suma O(1).</p>
      `,
      linea: [3, 4, 5, 6],
      estado: {
        fase: "DP[1][3]: caso i < j − 1 (O(1))",
        tipoFase: "ambar",
        estadoActivo: "DP[1][3]",
        tipoTransicion: "i < j − 1: O(1)",
        caminanteI: 1,
        caminanteJ: 3,
        perimetro: null,
        dp: { "1,2": dp12, "1,3": dp13 },
        consultadas: ["1,2"],
        escrita: "1,3",
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "ambar", flecha: true, etiqueta: "√5" },
          { desde: [1, 3], hasta: [2, 0], estado: "ambar", flecha: true, etiqueta: "√10" }
        ],
        poligonos: [],
        puntoCruce: null,
        evaluacion: {
          titulo: "Extensión obligada (i = 1 < j − 1 = 2)",
          linea1: "DP[1][3] = DP[1][2] + d(p₂, p₃) = √5 + √10 ≈ 5.40",
          linea2: "Una sola cadena cubre p₁ → p₂ → p₃; el otro sigue en p₁."
        },
        comparativaK: null
      }
    },
    {
      titulo: "4. j = 3, diagonal i = j − 1: DP[2][3] = 2√5 ≈ 4.47",
      explicacionHtml: `
        <p>En la diagonal <code>DP[2][3]</code> (<code>i = 2 = j − 1</code>), el otro caminante está en <code>p₂</code>, por lo que quien llega a <code>p₃</code> salta desde algún <code>k &lt; 2</code> (única opción <code>k = 1</code>).</p>
        <p><code>DP[2][3] = DP[1][2] + d(p₁, p₃) = √5 + √5 = <strong>2√5 ≈ 4.47</strong></code> (<code>k* = 1</code>).</p>
      `,
      linea: [7, 8],
      estado: {
        fase: "Diagonal DP[2][3] (k* = 1)",
        tipoFase: "ambar",
        estadoActivo: "DP[2][3]",
        tipoTransicion: "Diagonal i = j − 1",
        caminanteI: 2,
        caminanteJ: 3,
        perimetro: null,
        dp: { "1,2": dp12, "1,3": dp13, "2,3": dp23 },
        consultadas: ["1,2"],
        escrita: "2,3",
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "ambar", flecha: true, etiqueta: "√5" },
          { desde: [0, 1], hasta: [2, 0], estado: "primario", flecha: true, etiqueta: "√5" }
        ],
        poligonos: [],
        puntoCruce: null,
        evaluacion: {
          titulo: "Diagonal (i = 2 = j − 1): único candidato k = 1",
          linea1: "DP[2][3] = DP[1][2] + d(p₁, p₃) = 2√5 ≈ 4.47",
          linea2: "Cadena sup. en p₂ (ámbar), cadena inf. en p₃ (azul)."
        },
        comparativaK: null
      }
    },
    {
      titulo: "5. j = 4, caso i < j − 1: DP[1][4] = 2√5 + √10 ≈ 7.63 (en O(1))",
      explicacionHtml: `
        <p>Como <code>i = 1 &lt; 3</code>, la extensión desde <code>p₃</code> a <code>p₄</code> es obligada en O(1):</p>
        <p><code>DP[1][4] = DP[1][3] + d(p₃, p₄) = (√5 + √10) + √5 = <strong>2√5 + √10 ≈ 7.63</strong></code>.</p>
      `,
      linea: [4, 5, 6],
      estado: {
        fase: "DP[1][4]: caso i < j − 1 (O(1))",
        tipoFase: "ambar",
        estadoActivo: "DP[1][4]",
        tipoTransicion: "i < j − 1: O(1)",
        caminanteI: 1,
        caminanteJ: 4,
        perimetro: null,
        dp: { "1,2": dp12, "1,3": dp13, "2,3": dp23, "1,4": dp14 },
        consultadas: ["1,3"],
        escrita: "1,4",
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "ambar", flecha: true },
          { desde: [1, 3], hasta: [2, 0], estado: "ambar", flecha: true },
          { desde: [2, 0], hasta: [3, 2], estado: "ambar", flecha: true, etiqueta: "√5" }
        ],
        poligonos: [],
        puntoCruce: null,
        evaluacion: {
          titulo: "Extensión obligada (i = 1 < j − 1 = 3)",
          linea1: "DP[1][4] = DP[1][3] + d(p₃, p₄) = 2√5 + √10 ≈ 7.63",
          linea2: "Llenado directo en O(1)."
        },
        comparativaK: null
      }
    },
    {
      titulo: "6. j = 4, caso i < j − 1: DP[2][4] = 3√5 ≈ 6.71 (en O(1))",
      explicacionHtml: `
        <p>Como <code>i = 2 &lt; 3</code>, quien llegó a <code>p₄</code> vino obligadamente de <code>p₃</code>:</p>
        <p><code>DP[2][4] = DP[2][3] + d(p₃, p₄) = 2√5 + √5 = <strong>3√5 ≈ 6.71</strong></code>.</p>
      `,
      linea: [4, 5, 6],
      estado: {
        fase: "DP[2][4]: caso i < j − 1 (O(1))",
        tipoFase: "ambar",
        estadoActivo: "DP[2][4]",
        tipoTransicion: "i < j − 1: O(1)",
        caminanteI: 2,
        caminanteJ: 4,
        perimetro: null,
        dp: { "1,2": dp12, "1,3": dp13, "2,3": dp23, "1,4": dp14, "2,4": dp24 },
        consultadas: ["2,3"],
        escrita: "2,4",
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "ambar", flecha: true, etiqueta: "√5" },
          { desde: [0, 1], hasta: [2, 0], estado: "primario", flecha: true, etiqueta: "√5" },
          { desde: [2, 0], hasta: [3, 2], estado: "primario", flecha: true, etiqueta: "√5" }
        ],
        poligonos: [],
        puntoCruce: null,
        evaluacion: {
          titulo: "Extensión obligada (i = 2 < j − 1 = 3)",
          linea1: "DP[2][4] = DP[2][3] + d(p₃, p₄) = 3√5 ≈ 6.71",
          linea2: "Llenado directo en O(1)."
        },
        comparativaK: null
      }
    },
    {
      titulo: "7. Diagonal DP[3][4] — Candidato k = 1: √5 + 2√10 ≈ 8.56 (¡se cruza!)",
      explicacionHtml: `
        <p>Para la diagonal <code>DP[3][4]</code> probamos primero el salto desde <strong><code>k = 1</code></strong>:</p>
        <p><code>DP[1][3] + d(p₁, p₄) = (√5 + √10) + √10 = <strong>√5 + 2√10 ≈ 8.56</strong></code>.</p>
        <p>Observa en el plano que <code>(p₂, p₃)</code> y <code>(p₁, p₄)</code> <strong>se cruzan en (1.5, 1.5)</strong>: por la desigualdad del triángulo, una configuración con cruce nunca será mínima.</p>
      `,
      linea: [7, 8],
      estado: {
        fase: "Diagonal DP[3][4]: prueba k = 1",
        tipoFase: "rojo",
        estadoActivo: "DP[3][4]",
        tipoTransicion: "Diagonal: prueba k = 1",
        caminanteI: 3,
        caminanteJ: 4,
        perimetro: null,
        dp: { "1,2": dp12, "1,3": dp13, "2,3": dp23, "1,4": dp14, "2,4": dp24 },
        consultadas: ["1,3"],
        escrita: "3,4",
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "rojo", punteado: true },
          { desde: [1, 3], hasta: [2, 0], estado: "rojo", punteado: true, etiqueta: "√10" },
          { desde: [0, 1], hasta: [3, 2], estado: "rojo", punteado: true, flecha: true, etiqueta: "√10" }
        ],
        poligonos: [],
        puntoCruce: { x: 1.5, y: 1.5 },
        evaluacion: null,
        comparativaK: {
          ganador: "pendiente",
          k1: "k = 1: DP[1][3] + d(p₁,p₄) = √5 + 2√10 ≈ 8.56 (cruce)",
          k2: "k = 2: pendiente de evaluar..."
        }
      }
    },
    {
      titulo: "8. Diagonal DP[3][4] — Gana k* = 2: 3√5 ≈ 6.71 (sin cruces)",
      explicacionHtml: `
        <p>Ahora probamos el salto desde <strong><code>k = 2</code></strong>:</p>
        <p><code>DP[2][3] + d(p₂, p₄) = 2√5 + √5 = <strong>3√5 ≈ 6.71 &lt; 8.56</strong></code>.</p>
        <p>Gana <strong><code>k* = 2</code></strong> sin cruces: fijamos <strong><code>DP[3][4] = 3√5 ≈ 6.71</code></strong>.</p>
      `,
      linea: [7, 8],
      estado: {
        fase: "Diagonal DP[3][4] = 3√5 (k* = 2)",
        tipoFase: "verde",
        estadoActivo: "DP[3][4]",
        tipoTransicion: "Diagonal: gana k* = 2",
        caminanteI: 3,
        caminanteJ: 4,
        perimetro: null,
        dp: { "1,2": dp12, "1,3": dp13, "2,3": dp23, "1,4": dp14, "2,4": dp24, "3,4": dp34 },
        consultadas: ["2,3"],
        escrita: "3,4",
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "ambar", flecha: true, etiqueta: "√5" },
          { desde: [1, 3], hasta: [3, 2], estado: "ambar", flecha: true, etiqueta: "√5" },
          { desde: [0, 1], hasta: [2, 0], estado: "primario", flecha: true, etiqueta: "√5" }
        ],
        poligonos: [],
        puntoCruce: null,
        evaluacion: null,
        comparativaK: {
          ganador: "k2",
          k1: "k = 1: √5 + 2√10 ≈ 8.56 (auto-cruce)",
          k2: "k = 2: DP[2][3] + d(p₂,p₄) = 3√5 ≈ 6.71 ✓"
        }
      }
    },
    {
      titulo: "9. Cierre y reconstrucción: perímetro mínimo 4√5 ≈ 8.94",
      explicacionHtml: `
        <p>Cerramos el polígono sumando la arista obligada <code>(p₃, p₄)</code>: <strong><code>DP[3][4] + d(p₃, p₄) = 3√5 + √5 = 4√5 ≈ 8.94</code></strong>.</p>
        <p><strong>Cadena superior (ámbar):</strong> <code>p₁ → p₂ → p₄</code> · <strong>Cadena inferior (azul):</strong> <code>p₁ → p₃ → p₄</code>. La línea vertical en <code>x = 1.5</code> corta al polígono en un único intervalo (polígono simple <em>x</em>-monótono).</p>
      `,
      linea: [9, 10],
      estado: {
        fase: "Perímetro mínimo: 4√5 ≈ 8.94",
        tipoFase: "verde",
        estadoActivo: "Cierre",
        tipoTransicion: "Cierre + reconstrucción",
        caminanteI: 3,
        caminanteJ: 4,
        perimetro: 4 * R5,
        dp: { "1,2": dp12, "1,3": dp13, "2,3": dp23, "1,4": dp14, "2,4": dp24, "3,4": dp34 },
        consultadas: ["3,4"],
        escrita: null,
        segmentos: [
          { desde: [0, 1], hasta: [1, 3], estado: "ambar", flecha: true, etiqueta: "√5" },
          { desde: [1, 3], hasta: [3, 2], estado: "ambar", flecha: true, etiqueta: "√5" },
          { desde: [0, 1], hasta: [2, 0], estado: "primario", flecha: true, etiqueta: "√5" },
          { desde: [2, 0], hasta: [3, 2], estado: "primario", flecha: true, etiqueta: "√5" },
          { desde: [1.5, -0.4], hasta: [1.5, 3.4], estado: "atenuado", punteado: true, etiqueta: "x=1.5" }
        ],
        poligonos: [
          { puntos: [[0, 1], [1, 3], [3, 2], [2, 0]], estado: "verde", opacidad: 0.16, borde: false }
        ],
        puntoCruce: null,
        evaluacion: {
          titulo: "Cierre del polígono x-monótono óptimo",
          linea1: "Perímetro = DP[3][4] + d(p₃, p₄) = 4√5 ≈ 8.94",
          linea2: "Sup.: p₁ → p₂ → p₄ (ámbar) · Inf.: p₁ → p₃ → p₄ (azul)"
        },
        comparativaK: null,
        resumenFinal: {
          kOptimo34: 2,
          perimetro: 4 * R5,
          cadenaSuperior: [1, 2, 4],
          cadenaInferior: [1, 3, 4]
        }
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
  const pasos = generarPasosT3E2();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : estado.tipoFase === "rojo"
            ? "pildora-fase pildora-fase--rojo"
            : "pildora-fase";

    const puntosSvg = PUNTOS_T3E2.map((p) => {
      let est = "normal";
      if (p.id === estado.caminanteJ) est = "ambar";
      else if (p.id === estado.caminanteI) est = "primario";
      else if (estado.perimetro !== null) est = "verde";
      return {
        x: p.x,
        y: p.y,
        etiqueta: `${p.nombre}(${p.x},${p.y})`,
        estado: est,
        dx: p.dx,
        dy: p.dy
      };
    });

    if (estado.puntoCruce) {
      puntosSvg.push({
        x: estado.puntoCruce.x,
        y: estado.puntoCruce.y,
        etiqueta: "× cruce",
        estado: "rojo",
        dx: 26,
        dy: -8,
        radio: 5
      });
    }

    const setConsultadas = new Set(estado.consultadas);
    const filasTabla = [1, 2, 3]
      .map((i) => {
        const celdas = [2, 3, 4]
          .map((j) => {
            if (i >= j) return `<td class="celda-bloqueada">—</td>`;
            const clave = `${i},${j}`;
            const dato = estado.dp[clave];
            const esDiag = i === j - 1;
            const clases = [];
            if (esDiag) clases.push("celda-diagonal");
            if (estado.escrita === clave) {
              clases.push(estado.tipoFase === "verde" ? "celda-optima" : "celda-calculada");
            } else if (setConsultadas.has(clave)) {
              clases.push("celda-consultada");
            }
            const contenido = dato
              ? `<span class="dp-simbolico">${dato.simb}</span><span class="dp-decimal">≈ ${dato.val.toFixed(2)}</span>${esDiag ? '<span class="dp-tag-diag">diag</span>' : ""}`
              : `<span>·</span>${esDiag ? '<br><span class="dp-tag-diag">diag</span>' : ""}`;
            return `<td class="${clases.join(" ")}">${contenido}</td>`;
          })
          .join("");
        return `<tr><th class="encabezado-fila">i = ${i} (p${i})</th>${celdas}</tr>`;
      })
      .join("");

    let bloqueEvaluacion = "";
    if (estado.comparativaK) {
      bloqueEvaluacion = `
        <div class="tarjeta-comparacion">
          <div class="opcion-decision">
            <span class="opcion-decision__etiqueta">Salto k = 1</span>
            <span class="opcion-decision__formula">${estado.comparativaK.k1}</span>
          </div>
          <div class="opcion-decision ${estado.comparativaK.ganador === "k2" ? "ganadora" : ""}">
            <span class="opcion-decision__etiqueta">Salto k = 2</span>
            <span class="opcion-decision__formula">${estado.comparativaK.k2}</span>
          </div>
        </div>
      `;
    } else if (estado.evaluacion) {
      bloqueEvaluacion = `
        <div class="tarjeta-cruz ${estado.perimetro !== null ? "tarjeta-cruz--izq" : ""}">
          <span class="subtitulo-bloque" style="margin-bottom: 0;">${estado.evaluacion.titulo}</span>
          <span class="tarjeta-cruz__formula">${estado.evaluacion.linea1}</span>
          <span class="tarjeta-cruz__veredicto">${estado.evaluacion.linea2}</span>
        </div>
      `;
    }

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Polígono x-Monótono Mínimo (TSP Bitónico)</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica">Estado: ${estado.estadoActivo}</span>
              <span class="pildora-metrica pildora-metrica--ambar">${estado.tipoTransicion}</span>
              <span class="badge-puntero badge-puntero--i">Atrasado: p${estado.caminanteI}</span>
              <span class="badge-puntero badge-puntero--k">Adelantado: p${estado.caminanteJ}</span>
            </div>
            ${
              estado.perimetro !== null
                ? `<span class="pildora-metrica pildora-metrica--verde">Perímetro: 4√5 ≈ ${estado.perimetro.toFixed(2)}</span>`
                : ""
            }
          </div>

          <div class="layout-geometria">
            <div class="svg-caja">
              <div class="subtitulo-bloque">Plano 2D (ámbar: cadena superior · azul: cadena inferior)</div>
              ${renderizarPlanoSvg({
                anchoViewBox: 420,
                altoViewBox: 295,
                xMin: -0.6,
                xMax: 3.7,
                yMin: -0.6,
                yMax: 3.6,
                pasoRejillaX: 1,
                pasoRejillaY: 1,
                idPrefijo: "t3e2-plano",
                poligonos: estado.poligonos,
                segmentos: estado.segmentos,
                puntos: puntosSvg,
                descripcionAria: "Polígono x-monótono mínimo sobre 4 puntos en el plano"
              })}
            </div>

            <div class="panel-lateral-lienzo">
              <div>
                <div class="subtitulo-bloque">Tabla DP[i][j] (diag = i = j−1 busca mín en k; resto O(1))</div>
                <table class="tabla-dp tabla-triangular">
                  <thead>
                    <tr>
                      <th class="encabezado-fila">i \\ j</th>
                      <th>j = 2</th><th>j = 3</th><th>j = 4</th>
                    </tr>
                  </thead>
                  <tbody>${filasTabla}</tbody>
                </table>
              </div>

              ${bloqueEvaluacion}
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

export const configuracionT3E2 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT3E2
};
