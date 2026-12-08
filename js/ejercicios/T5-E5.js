// ==========================================================================
// T5-E5.js — Cierre convexo en O(n) con coordenadas en [0, n^2]
//            Radix Sort en base n = 4 + Cadena Monotona de Andrew
//            Instancia: (2,1), (0,0), (4,0), (1,3) -> cierre [p1, p4, p2]
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarPlanoSvg } from "../core/plano_svg.js";

const PUNTOS_ORDENADOS = {
  p1: { id: "p1", x: 0, y: 0, dx: 20, dy: 16 },
  p2: { id: "p2", x: 1, y: 3, dx: 0, dy: -12 },
  p3: { id: "p3", x: 2, y: 1, dx: 0, dy: -13 },
  p4: { id: "p4", x: 4, y: 0, dx: -16, dy: 16 }
};

function aBase4(v) {
  const d0 = v % 4;
  const d1 = Math.floor(v / 4) % 4;
  const d2 = Math.floor(v / 16) % 4;
  return `(${d2},${d1},${d0})₄`;
}

const LINEAS_PSEUDOCODIGO = [
  "// Fase 1: Radix Sort en base n = 4 (3 digitos por coordenada -> O(n))",
  "ejecutar Counting Sort estable sobre d0(y), d1(y), d2(y)",
  "ejecutar Counting Sort estable sobre d0(x), d1(x), d2(x)",
  "// Fase 2: Cadena Monotona de Andrew en O(n)",
  "L_inf ← []  // Casco inferior recorriendo p1..pn",
  "para cada p en [p1..pn] hacer",
  "    mientras |L_inf| ≥ 2 y cruz(penultimo, tope, p) ≤ 0 hacer pop(L_inf)",
  "    push(L_inf, p)",
  "L_sup ← []  // Casco superior recorriendo pn..p1",
  "para cada p en [pn..p1] hacer",
  "    mientras |L_sup| ≥ 2 y cruz(penultimo, tope, p) ≤ 0 hacer pop(L_sup)",
  "    push(L_sup, p)",
  "retornar (L_inf sin ultimo) ∪ (L_sup sin ultimo)  // cierre antihorario"
];

export function generarPasosT5E5() {
  return [
    // FASE 1: RADIX SORT BASE 4
    {
      titulo: "1. Entrada desordenada y descomposición en base n = 4",
      explicacionHtml: `
        <p>Recibimos <code>n = 4</code> puntos en <code>[0, 16]</code>: <code>(2,1), (0,0), (4,0), (1,3)</code>.</p>
        <p>Como cada coordenada cumple <code>0 ≤ v ≤ n² &lt; n³</code>, se expresa con 3 dígitos en base 4: <code>v = d₂·16 + d₁·4 + d₀</code> (ej. <code>4 = (0,1,0)₄</code>), permitiendo ordenar sin comparaciones en <strong>O(<var>n</var>)</strong>.</p>
      `,
      linea: 1,
      estado: {
        fase: "Fase 1: Radix Sort (base 4)",
        tipoFase: "primario",
        enFase1: true,
        digitoActivo: null,
        arregloActual: [[2, 1], [0, 0], [4, 0], [1, 3]],
        cubetas: [[], [], [], []],
        pilaNombre: null,
        pila: [],
        cruz: null,
        segmentos: [],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "2. Fase 1 — Pasada estable por y: dígito d₀(y)",
      explicacionHtml: `
        <p>Distribuimos en las 4 cubetas estables según <strong><code>d₀(y)</code></strong>: cubeta <code>0: (0,0), (4,0)</code>; cubeta <code>1: (2,1)</code>; cubeta <code>3: (1,3)</code>.</p>
        <p>Recogiendo en orden queda <code>[(0,0), (4,0), (2,1), (1,3)]</code>. Como <code>d₁(y) = d₂(y) = 0</code> en todos, este orden por <code>y</code> ya queda listo.</p>
      `,
      linea: 2,
      estado: {
        fase: "Fase 1: Counting Sort d₀(y)",
        tipoFase: "ambar",
        enFase1: true,
        digitoActivo: "d0(y)",
        arregloActual: [[0, 0], [4, 0], [2, 1], [1, 3]],
        cubetas: [[[0, 0], [4, 0]], [[2, 1]], [], [[1, 3]]],
        pilaNombre: null,
        pila: [],
        cruz: null,
        segmentos: [],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "3. Fase 1 — Pasada estable por x: dígito d₀(x)",
      explicacionHtml: `
        <p>Distribuimos por <strong><code>d₀(x)</code></strong>: <code>(0,0)</code> y <code>(4,0)</code> van a cubeta <code>0</code> (pues <code>4 = (0,1,0)₄</code>), <code>(1,3)</code> a cubeta <code>1</code> y <code>(2,1)</code> a cubeta <code>2</code>.</p>
        <p>Arreglo tras recoger: <code>[(0,0), (4,0), (1,3), (2,1)]</code>.</p>
      `,
      linea: 3,
      estado: {
        fase: "Fase 1: Counting Sort d₀(x)",
        tipoFase: "ambar",
        enFase1: true,
        digitoActivo: "d0(x)",
        arregloActual: [[0, 0], [4, 0], [1, 3], [2, 1]],
        cubetas: [[[0, 0], [4, 0]], [[1, 3]], [[2, 1]], []],
        pilaNombre: null,
        pila: [],
        cruz: null,
        segmentos: [],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "4. Fase 1 — Pasada por d₁(x): orden lexicográfico completo en O(n)",
      explicacionHtml: `
        <p>Por <strong><code>d₁(x)</code></strong>, <code>(0,0), (1,3), (2,1)</code> tienen <code>d₁ = 0</code> (conservando su orden relativo por estabilidad) y <code>(4,0)</code> tiene <code>d₁ = 1</code>.</p>
        <p>Con <code>d₂(x) = 0</code> concluimos la Fase 1 con el orden exacto: <strong><code>p₁=(0,0), p₂=(1,3), p₃=(2,1), p₄=(4,0)</code></strong>.</p>
      `,
      linea: 3,
      estado: {
        fase: "Fase 1 lista: p₁, p₂, p₃, p₄",
        tipoFase: "verde",
        enFase1: true,
        digitoActivo: "d1(x)",
        arregloActual: [[0, 0], [1, 3], [2, 1], [4, 0]],
        cubetas: [[[0, 0], [1, 3], [2, 1]], [[4, 0]], [], []],
        pilaNombre: null,
        pila: [],
        cruz: null,
        segmentos: [],
        poligonos: [],
        descartado: null
      }
    },

    // FASE 2: CADENA MONOTONA DE ANDREW
    {
      titulo: "5. Fase 2 (Casco inferior L_inf): apilar p₁ y p₂",
      explicacionHtml: `
        <p>Iniciamos el barrido del casco inferior <code>L<sub>inf</sub></code> de izquierda a derecha: apilamos los dos primeros puntos <code>p₁=(0,0)</code> y <code>p₂=(1,3)</code>.</p>
      `,
      linea: [4, 5, 6, 8],
      estado: {
        fase: "Fase 2: Casco Inferior L_inf",
        tipoFase: "primario",
        enFase1: false,
        pilaNombre: "L_inf",
        pila: ["p1", "p2"],
        expulsado: null,
        evaluando: "p2",
        cruz: null,
        segmentos: [
          { desde: [0, 0], hasta: [1, 3], estado: "primario", flecha: true }
        ],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "6. Casco inferior: evaluar p₃(2,1) → cruz = −5 ≤ 0 (pop p₂)",
      explicacionHtml: `
        <p>Con <code>A=p₁(0,0)</code>, <code>B=p₂(1,3)</code> y <code>C=p₃(2,1)</code>:</p>
        <p><code>(p₂−p₁) × (p₃−p₁) = (1)(1) − (3)(2) = <strong>−5 ≤ 0</strong></code> (giro a la derecha).</p>
        <p>Sacamos <code>p₂</code> de la pila (<code>pop</code>) y apilamos <code>p₃</code> → <strong><code>L<sub>inf</sub> = [p₁, p₃]</code></strong>.</p>
      `,
      linea: [6, 7, 8],
      estado: {
        fase: "L_inf: giro −5 ≤ 0 → pop p₂",
        tipoFase: "rojo",
        enFase1: false,
        pilaNombre: "L_inf",
        pila: ["p1", "p3"],
        expulsado: "p2",
        evaluando: "p3",
        cruz: {
          valor: -5,
          formula: "(p₂ − p₁) × (p₃ − p₁) = (1)(1) − (3)(2) = −5",
          veredicto: "−5 ≤ 0 ⇒ giro derecha → pop p₂, push p₃",
          esPop: true
        },
        segmentos: [
          { desde: [0, 0], hasta: [1, 3], estado: "rojo", punteado: true, flecha: true },
          { desde: [1, 3], hasta: [2, 1], estado: "rojo", punteado: true, flecha: true },
          { desde: [0, 0], hasta: [2, 1], estado: "ambar", flecha: true }
        ],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "7. Casco inferior: evaluar p₄(4,0) → cruz = −4 ≤ 0 (pop p₃)",
      explicacionHtml: `
        <p>Con <code>A=p₁(0,0)</code>, <code>B=p₃(2,1)</code> y <code>C=p₄(4,0)</code>:</p>
        <p><code>(p₃−p₁) × (p₄−p₁) = (2)(0) − (1)(4) = <strong>−4 ≤ 0</strong></code> (giro a la derecha).</p>
        <p>Sacamos <code>p₃</code> y apilamos <code>p₄</code> → casco inferior completo: <strong><code>L<sub>inf</sub> = [p₁, p₄]</code></strong>.</p>
      `,
      linea: [6, 7, 8],
      estado: {
        fase: "L_inf completo: [p₁, p₄]",
        tipoFase: "ambar",
        enFase1: false,
        pilaNombre: "L_inf",
        pila: ["p1", "p4"],
        expulsado: "p3",
        evaluando: "p4",
        cruz: {
          valor: -4,
          formula: "(p₃ − p₁) × (p₄ − p₁) = (2)(0) − (1)(4) = −4",
          veredicto: "−4 ≤ 0 ⇒ giro derecha → pop p₃, push p₄",
          esPop: true
        },
        segmentos: [
          { desde: [0, 0], hasta: [2, 1], estado: "rojo", punteado: true, flecha: true },
          { desde: [2, 1], hasta: [4, 0], estado: "rojo", punteado: true, flecha: true },
          { desde: [0, 0], hasta: [4, 0], estado: "verde", flecha: true }
        ],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "8. Fase 2 (Casco superior L_sup): recorrido inverso p₄, p₃",
      explicacionHtml: `
        <p>Ahora recorremos en sentido inverso (<code>p₄ → p₃ → p₂ → p₁</code>) para construir el casco superior <code>L<sub>sup</sub></code>: apilamos <code>p₄=(4,0)</code> y <code>p₃=(2,1)</code>.</p>
      `,
      linea: [9, 10, 12],
      estado: {
        fase: "Fase 2: Casco Superior L_sup",
        tipoFase: "primario",
        enFase1: false,
        pilaNombre: "L_sup",
        pila: ["p4", "p3"],
        expulsado: null,
        evaluando: "p3",
        cruz: null,
        segmentos: [
          { desde: [0, 0], hasta: [4, 0], estado: "atenuado" },
          { desde: [4, 0], hasta: [2, 1], estado: "primario", flecha: true }
        ],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "9. Casco superior: evaluar p₂(1,3) → cruz = −3 ≤ 0 (pop p₃)",
      explicacionHtml: `
        <p>Con <code>A=p₄(4,0)</code>, <code>B=p₃(2,1)</code> y <code>C=p₂(1,3)</code>:</p>
        <p><code>(p₃−p₄) × (p₂−p₄) = (−2)(3) − (1)(−3) = <strong>−3 ≤ 0</strong></code> (giro a la derecha).</p>
        <p>Sacamos <code>p₃</code> y apilamos <code>p₂</code> → <strong><code>L<sub>sup</sub> = [p₄, p₂]</code></strong>.</p>
      `,
      linea: [10, 11, 12],
      estado: {
        fase: "L_sup: giro −3 ≤ 0 → pop p₃",
        tipoFase: "rojo",
        enFase1: false,
        pilaNombre: "L_sup",
        pila: ["p4", "p2"],
        expulsado: "p3",
        evaluando: "p2",
        cruz: {
          valor: -3,
          formula: "(p₃ − p₄) × (p₂ − p₄) = (−2)(3) − (1)(−3) = −3",
          veredicto: "−3 ≤ 0 ⇒ giro derecha → pop p₃, push p₂",
          esPop: true
        },
        segmentos: [
          { desde: [0, 0], hasta: [4, 0], estado: "atenuado" },
          { desde: [4, 0], hasta: [2, 1], estado: "rojo", punteado: true, flecha: true },
          { desde: [2, 1], hasta: [1, 3], estado: "rojo", punteado: true, flecha: true },
          { desde: [4, 0], hasta: [1, 3], estado: "ambar", flecha: true }
        ],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "10. Casco superior: evaluar p₁(0,0) → cruz = +12 > 0 (giro izq. OK)",
      explicacionHtml: `
        <p>Con <code>A=p₄(4,0)</code>, <code>B=p₂(1,3)</code> y <code>C=p₁(0,0)</code>:</p>
        <p><code>(p₂−p₄) × (p₁−p₄) = (−3)(0) − (3)(−4) = <strong>+12 &gt; 0</strong></code> (giro estricto a la izquierda).</p>
        <p>Conservamos <code>p₂</code> y apilamos <code>p₁</code> → <strong><code>L<sub>sup</sub> = [p₄, p₂, p₁]</code></strong>.</p>
      `,
      linea: [10, 11, 12],
      estado: {
        fase: "L_sup completo: [p₄, p₂, p₁]",
        tipoFase: "verde",
        enFase1: false,
        pilaNombre: "L_sup",
        pila: ["p4", "p2", "p1"],
        expulsado: null,
        evaluando: "p1",
        cruz: {
          valor: 12,
          formula: "(p₂ − p₄) × (p₁ − p₄) = (−3)(0) − (3)(−4) = +12",
          veredicto: "+12 > 0 ⇒ giro estricto a la izquierda (OK)",
          esPop: false
        },
        segmentos: [
          { desde: [0, 0], hasta: [4, 0], estado: "atenuado" },
          { desde: [4, 0], hasta: [1, 3], estado: "verde", flecha: true },
          { desde: [1, 3], hasta: [0, 0], estado: "verde", flecha: true }
        ],
        poligonos: [],
        descartado: null
      }
    },
    {
      titulo: "11. Unión final: cierre convexo antihorario [p₁, p₄, p₂]",
      explicacionHtml: `
        <p>Concatenamos <code>L<sub>inf</sub> = [p₁, p₄]</code> y <code>L<sub>sup</sub> = [p₄, p₂, p₁]</code> omitiendo los extremos repetidos <code>p₄</code> y <code>p₁</code>.</p>
        <p>Obtenemos el cierre convexo antihorario <strong><code>[p₁(0,0), p₄(4,0), p₂(1,3)]</code></strong> en <strong>O(<var>n</var>)</strong>, descartando al punto interior <code>p₃(2,1)</code>.</p>
      `,
      linea: 13,
      estado: {
        fase: "Cierre convexo: [p₁, p₄, p₂]",
        tipoFase: "verde",
        enFase1: false,
        pilaNombre: "CH(S)",
        pila: ["p1", "p4", "p2"],
        expulsado: null,
        evaluando: null,
        cruz: {
          valor: 12,
          formula: "Área signada = ½ | (p₄ − p₁) × (p₂ − p₁) | = ½ (12) = +6 > 0",
          veredicto: "Orientación estrictamente antihoraria · p₃(2,1) interior",
          esPop: false
        },
        segmentos: [
          { desde: [0, 0], hasta: [4, 0], estado: "verde", flecha: true },
          { desde: [4, 0], hasta: [1, 3], estado: "verde", flecha: true },
          { desde: [1, 3], hasta: [0, 0], estado: "verde", flecha: true }
        ],
        poligonos: [
          { puntos: [[0, 0], [4, 0], [1, 3]], estado: "ambar", opacidad: 0.22 }
        ],
        descartado: "p3",
        resumenFinal: {
          lInf: ["p1", "p4"],
          lSup: ["p4", "p2", "p1"],
          cierre: [
            { id: "p1", x: 0, y: 0 },
            { id: "p4", x: 4, y: 0 },
            { id: "p2", x: 1, y: 3 }
          ],
          interior: { id: "p3", x: 2, y: 1 }
        }
      }
    }
  ];
}

function construirPuntosPlano(estado) {
  if (estado.enFase1) {
    return estado.arregloActual.map(([x, y], idx) => {
      const ref = Object.values(PUNTOS_ORDENADOS).find((p) => p.x === x && p.y === y);
      return {
        x,
        y,
        etiqueta: `[${idx + 1}] (${x},${y})`,
        estado: "primario",
        dx: ref ? ref.dx : 0,
        dy: ref ? ref.dy : -12
      };
    });
  }

  return Object.values(PUNTOS_ORDENADOS).map((p) => {
    let est = "primario";
    let sub = "";
    if (estado.descartado === p.id) {
      est = "atenuado";
      sub = "interior (descartado)";
    } else if (estado.expulsado === p.id) {
      est = "rojo";
      sub = "pop";
    } else if (estado.evaluando === p.id) {
      est = "ambar";
    } else if (estado.pila.includes(p.id)) {
      est = "verde";
    }
    return {
      x: p.x,
      y: p.y,
      etiqueta: `${p.id}(${p.x},${p.y})`,
      subetiqueta: sub,
      estado: est,
      dx: p.dx,
      dy: p.dy
    };
  });
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT5E5();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : estado.tipoFase === "rojo"
            ? "pildora-fase pildora-fase--rojo"
            : "pildora-fase";

    let panelDerecho = "";
    if (estado.enFase1) {
      const filasDigitos = estado.arregloActual
        .map(
          ([x, y], idx) => `
          <tr>
            <th>#${idx + 1}</th>
            <td>(${x}, ${y})</td>
            <td class="${estado.digitoActivo && estado.digitoActivo.includes("(x)") ? "celda-calculada" : ""}">${aBase4(x)}</td>
            <td class="${estado.digitoActivo && estado.digitoActivo.includes("(y)") ? "celda-calculada" : ""}">${aBase4(y)}</td>
          </tr>
        `
        )
        .join("");

      const cubetasHtml = estado.cubetas
        .map((lista, bIdx) => {
          const activa = lista.length > 0 && estado.digitoActivo !== null;
          const chips =
            lista.length > 0
              ? lista.map(([x, y]) => `<span class="cubeta-chip">(${x},${y})</span>`).join("")
              : `<span class="ficha-elemento--vacio">∅</span>`;
          return `
            <div class="cubeta-caja ${activa ? "cubeta-caja--activa" : ""}">
              <span class="cubeta-caja__indice">Cubeta ${bIdx}</span>
              ${chips}
            </div>
          `;
        })
        .join("");

      panelDerecho = `
        <div class="panel-lateral-lienzo">
          <div>
            <div class="subtitulo-bloque">Coordenadas en base n = 4 ${estado.digitoActivo ? `(dígito activo: ${estado.digitoActivo})` : ""}</div>
            <table class="tabla-dp">
              <thead>
                <tr><th>Pos</th><th>(x,y)</th><th>x base 4</th><th>y base 4</th></tr>
              </thead>
              <tbody>${filasDigitos}</tbody>
            </table>
          </div>
          <div>
            <div class="subtitulo-bloque">Cubetas estables de Counting Sort (0..3)</div>
            <div class="cubetas-grid">${cubetasHtml}</div>
          </div>
        </div>
      `;
    } else {
      const pilaChips = estado.pila
        .map((id) => {
          const p = PUNTOS_ORDENADOS[id];
          return `<span class="ficha-elemento">${id}(${p.x},${p.y})</span>`;
        })
        .join(" → ");

      const tarjetaCruzHtml = estado.cruz
        ? `
          <div class="tarjeta-cruz ${estado.cruz.esPop ? "tarjeta-cruz--pop" : "tarjeta-cruz--izq"}">
            <span class="subtitulo-bloque" style="margin-bottom: 0;">Producto cruz (B − A) × (C − A)</span>
            <span class="tarjeta-cruz__formula">${estado.cruz.formula}</span>
            <span class="tarjeta-cruz__veredicto">${estado.cruz.veredicto}</span>
          </div>
        `
        : `
          <div class="tarjeta-cruz">
            <span class="subtitulo-bloque" style="margin-bottom: 0;">Producto cruz</span>
            <span class="tarjeta-cruz__veredicto">Inicializando pila con los primeros 2 vértices (sin prueba de giro aún).</span>
          </div>
        `;

      panelDerecho = `
        <div class="panel-lateral-lienzo">
          <div>
            <div class="subtitulo-bloque">Pila actual: ${estado.pilaNombre}</div>
            <div class="heap-nodos">${pilaChips}</div>
          </div>
          ${tarjetaCruzHtml}
        </div>
      `;
    }

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Cierre Convexo en O(n) — Radix Base 4 + Cadena Monótona</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="layout-geometria">
          <div class="svg-caja">
            <div class="subtitulo-bloque">Plano 2D: puntos enteros en [0, 16]</div>
            ${renderizarPlanoSvg({
              anchoViewBox: 420,
              altoViewBox: 295,
              xMin: -0.5,
              xMax: 4.8,
              yMin: -0.5,
              yMax: 3.6,
              pasoRejillaX: 1,
              pasoRejillaY: 1,
              idPrefijo: "t5e5-plano",
              poligonos: estado.poligonos,
              segmentos: estado.segmentos,
              puntos: construirPuntosPlano(estado),
              descripcionAria: "Plano cartesiano 2D con los 4 puntos del cierre convexo"
            })}
          </div>
          ${panelDerecho}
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

export const configuracionT5E5 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT5E5
};
