// ==========================================================================
// T5-E2.js — Secuencia mas corta entre dos arboles generadores T0 -> R
//            Instancia: camino T0={(1,2),(2,3),(3,4)} a estrella R={(1,4),(2,4),(3,4)}
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarGrafoSvg } from "../core/grafo_svg.js";

const NODOS_GRANDE = [
  { id: "1", x: 95, y: 50 },
  { id: "2", x: 95, y: 175 },
  { id: "3", x: 275, y: 175 },
  { id: "4", x: 275, y: 50 }
];

const NODOS_MINI = [
  { id: "1", x: 48, y: 34 },
  { id: "2", x: 48, y: 122 },
  { id: "3", x: 162, y: 122 },
  { id: "4", x: 162, y: 34 }
];

const ARISTAS_OBJETIVO_R = [
  { desde: "1", hasta: "4", estado: "verde" },
  { desde: "2", hasta: "4", estado: "verde" },
  { desde: "3", hasta: "4", estado: "verde" }
];

const LINEAS_PSEUDOCODIGO = [
  "T_actual ← T0; k ← |R ∖ T0|  // cota inferior exacta",
  "para i ← 1 hasta k hacer",
  "    elegir arista faltante e_entra = (u, v) ∈ R ∖ T_actual",
  "    C ← ciclo unico formado en T_actual ∪ {e_entra}  // DFS/BFS O(n)",
  "    elegir arista intrusa e_sale ∈ C tal que e_sale ∉ R",
  "    T_actual ← (T_actual ∪ {e_entra}) ∖ {e_sale}",
  "retornar secuencia T0, T1, ..., Tk = R"
];

export function generarPasosT5E2() {
  return [
    {
      titulo: "Inicio: árbol camino T₀ y objetivo estrella R (k = 2)",
      explicacionHtml: `
        <p>Partimos del camino <code>T₀ = {(1,2), (2,3), (3,4)}</code> hacia la estrella <code>R = {(1,4), (2,4), (3,4)}</code>.</p>
        <p>Faltan <strong><code>k = |R ∖ T₀| = 2</code></strong> aristas (<code>(1,4)</code> y <code>(2,4)</code>): esa es la longitud mínima posible de cualquier secuencia.</p>
      `,
      linea: 1,
      estado: {
        fase: "T₀ inicial (k = 2 pasos)",
        tipoFase: "primario",
        indiceArbol: 0,
        aristasArbol: [["1", "2"], ["2", "3"], ["3", "4"]],
        aristasSvg: [
          { desde: "1", hasta: "2", estado: "ambar" },
          { desde: "2", hasta: "3", estado: "ambar" },
          { desde: "3", hasta: "4", estado: "verde" }
        ],
        faltantes: ["(1,4)", "(2,4)"],
        intrusas: ["(1,2)", "(2,3)"]
      }
    },
    {
      titulo: "Paso 1a: insertar arista faltante e_entra = (1, 4)",
      explicacionHtml: `
        <p>Elegimos <strong><code>e<sub>entra</sub> = (1, 4) ∈ R ∖ T₀</code></strong> y la agregamos a <code>T₀</code>.</p>
        <p>Como <code>T₀</code> ya conectaba 1 y 4, se cierra un ciclo único.</p>
      `,
      linea: [2, 3],
      estado: {
        fase: "Paso 1: entra (1, 4)",
        tipoFase: "ambar",
        indiceArbol: 0,
        aristasArbol: [["1", "2"], ["2", "3"], ["3", "4"]],
        aristasSvg: [
          { desde: "1", hasta: "2", estado: "ambar" },
          { desde: "2", hasta: "3", estado: "ambar" },
          { desde: "3", hasta: "4", estado: "verde" },
          { desde: "1", hasta: "4", etiqueta: "entra", estado: "verde" }
        ],
        faltantes: ["(1,4)", "(2,4)"],
        intrusas: ["(1,2)", "(2,3)"]
      }
    },
    {
      titulo: "Paso 1b: ciclo único 1–2–3–4–1 → expulsar e_sale = (1, 2) ∉ R",
      explicacionHtml: `
        <p>El ciclo único <code>C = 1–2–3–4–1</code> no puede estar contenido en <code>R</code> (porque <code>R</code> es acíclico), así que contiene aristas intrusas fuera de <code>R</code>.</p>
        <p>Elegimos <strong><code>e<sub>sale</sub> = (1, 2) ∉ R</code></strong> para romper el ciclo.</p>
      `,
      linea: [4, 5],
      estado: {
        fase: "Paso 1: sale (1, 2) ∉ R",
        tipoFase: "ambar",
        indiceArbol: 0,
        aristasArbol: [["1", "2"], ["2", "3"], ["3", "4"]],
        aristasSvg: [
          { desde: "1", hasta: "2", etiqueta: "sale", estado: "rojo", punteada: true },
          { desde: "2", hasta: "3", estado: "ambar" },
          { desde: "3", hasta: "4", estado: "verde" },
          { desde: "1", hasta: "4", etiqueta: "entra", estado: "verde" }
        ],
        faltantes: ["(1,4)", "(2,4)"],
        intrusas: ["(1,2)", "(2,3)"]
      }
    },
    {
      titulo: "Paso 1c: árbol intermedio T₁ = {(1,4), (2,3), (3,4)}",
      explicacionHtml: `
        <p>Tras el primer intercambio obtenemos el árbol generador válido <strong><code>T₁ = {(1,4), (2,3), (3,4)}</code></strong>.</p>
        <p>Ahora solo falta 1 arista: <code>R ∖ T₁ = {(2,4)}</code>.</p>
      `,
      linea: 6,
      estado: {
        fase: "T₁ alcanzado (falta 1 paso)",
        tipoFase: "primario",
        indiceArbol: 1,
        aristasArbol: [["1", "4"], ["2", "3"], ["3", "4"]],
        aristasSvg: [
          { desde: "1", hasta: "4", estado: "verde" },
          { desde: "2", hasta: "3", estado: "ambar" },
          { desde: "3", hasta: "4", estado: "verde" }
        ],
        faltantes: ["(2,4)"],
        intrusas: ["(2,3)"]
      }
    },
    {
      titulo: "Paso 2a: insertar arista faltante e_entra = (2, 4)",
      explicacionHtml: `
        <p>Insertamos la última arista faltante <strong><code>e<sub>entra</sub> = (2, 4) ∈ R ∖ T₁</code></strong>.</p>
      `,
      linea: [2, 3],
      estado: {
        fase: "Paso 2: entra (2, 4)",
        tipoFase: "ambar",
        indiceArbol: 1,
        aristasArbol: [["1", "4"], ["2", "3"], ["3", "4"]],
        aristasSvg: [
          { desde: "1", hasta: "4", estado: "verde" },
          { desde: "2", hasta: "3", estado: "ambar" },
          { desde: "3", hasta: "4", estado: "verde" },
          { desde: "2", hasta: "4", etiqueta: "entra", estado: "verde" }
        ],
        faltantes: ["(2,4)"],
        intrusas: ["(2,3)"]
      }
    },
    {
      titulo: "Paso 2b: ciclo único 2–3–4–2 → expulsar e_sale = (2, 3) ∉ R",
      explicacionHtml: `
        <p>El ciclo único <code>C = 2–3–4–2</code> contiene a la arista intrusa <strong><code>e<sub>sale</sub> = (2, 3) ∉ R</code></strong>, que marcamos para expulsión.</p>
      `,
      linea: [4, 5],
      estado: {
        fase: "Paso 2: sale (2, 3) ∉ R",
        tipoFase: "ambar",
        indiceArbol: 1,
        aristasArbol: [["1", "4"], ["2", "3"], ["3", "4"]],
        aristasSvg: [
          { desde: "1", hasta: "4", estado: "verde" },
          { desde: "2", hasta: "3", etiqueta: "sale", estado: "rojo", punteada: true },
          { desde: "3", hasta: "4", estado: "verde" },
          { desde: "2", hasta: "4", etiqueta: "entra", estado: "verde" }
        ],
        faltantes: ["(2,4)"],
        intrusas: ["(2,3)"]
      }
    },
    {
      titulo: "Resultado óptimo: T₂ = R en exactamente 2 pasos",
      explicacionHtml: `
        <p>Al retirar <code>(2, 3)</code> obtenemos <strong><code>T₂ = {(1,4), (2,4), (3,4)} = R</code></strong>.</p>
        <p>La secuencia <code>T₀ → T₁ → T₂ = R</code> tiene longitud óptima <strong><code>k = 2</code></strong>.</p>
      `,
      linea: [6, 7],
      estado: {
        fase: "Completado: T₂ = R (k = 2)",
        tipoFase: "verde",
        indiceArbol: 2,
        aristasArbol: [["1", "4"], ["2", "4"], ["3", "4"]],
        aristasSvg: [
          { desde: "1", hasta: "4", estado: "verde" },
          { desde: "2", hasta: "4", estado: "verde" },
          { desde: "3", hasta: "4", estado: "verde" }
        ],
        faltantes: [],
        intrusas: []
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
  const pasos = generarPasosT5E2();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const nodosMain = NODOS_GRANDE.map((n) => ({ ...n, estado: "primario" }));
    const nodosRef = NODOS_MINI.map((n) => ({ ...n, estado: "verde" }));

    const pasoBadge = (idx, etiqueta) => {
      const cls =
        idx < estado.indiceArbol
          ? "paso-secuencia completado"
          : idx === estado.indiceArbol
            ? "paso-secuencia activo"
            : "paso-secuencia";
      return `<span class="${cls}">${etiqueta}</span>`;
    };

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Transformación Óptima de Árboles Generadores (T₀ → R)</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="progreso-secuencia">
            ${pasoBadge(0, "T₀ (Camino)")}
            <span>→</span>
            ${pasoBadge(1, "T₁ (Paso 1)")}
            <span>→</span>
            ${pasoBadge(2, "T₂ = R (Estrella)")}
          </div>

          <div class="layout-grafo-doble">
            <div class="svg-caja">
              <div class="subtitulo-bloque">Árbol actual T<sub>${estado.indiceArbol}</sub> (verde: ∈ R · ámbar: intrusa ∉ R · roja: sale)</div>
              ${renderizarGrafoSvg({
                anchoViewBox: 370,
                altoViewBox: 226,
                radioNodo: 20,
                dirigido: false,
                idPrefijo: "t5e2-main",
                nodos: nodosMain,
                aristas: estado.aristasSvg,
                descripcionAria: "Árbol generador actual en transformación hacia R"
              })}
            </div>

            <div class="panel-lateral-lienzo">
              <div>
                <div class="subtitulo-bloque">Objetivo fijo: R (Estrella)</div>
                ${renderizarGrafoSvg({
                  anchoViewBox: 210,
                  altoViewBox: 156,
                  radioNodo: 15,
                  dirigido: false,
                  idPrefijo: "t5e2-ref",
                  nodos: nodosRef,
                  aristas: ARISTAS_OBJETIVO_R,
                  descripcionAria: "Árbol objetivo R"
                })}
              </div>
              <div>
                <div class="subtitulo-bloque">Faltantes R ∖ T<sub>${estado.indiceArbol}</sub></div>
                <div class="heap-nodos">
                  ${
                    estado.faltantes.length > 0
                      ? estado.faltantes.map((e) => `<span class="ficha-elemento">${e}</span>`).join("")
                      : '<span class="ficha-elemento--vacio">∅ (¡completo!)</span>'
                  }
                </div>
              </div>
              <div>
                <div class="subtitulo-bloque">Intrusas T<sub>${estado.indiceArbol}</sub> ∖ R</div>
                <div class="heap-nodos">
                  ${
                    estado.intrusas.length > 0
                      ? estado.intrusas.map((e) => `<span class="ficha-elemento">${e}</span>`).join("")
                      : '<span class="ficha-elemento--vacio">∅</span>'
                  }
                </div>
              </div>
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

export const configuracionT5E2 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT5E2
};
