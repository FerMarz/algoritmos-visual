// ==========================================================================
// T5-E1.js — Segundo elemento mas chico por Torneo de Eliminacion Directa
//            Instancia del micro-ejemplo: [7, 2, 9, 4, 5] (6 comparaciones)
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const LINEAS_PSEUDOCODIGO = [
  "// Fase 1: Torneo de eliminacion directa (n - 1 = 4 comparaciones)",
  "mientras haya mas de 1 participante en la ronda hacer",
  "    emparejar contendientes (a, b); el impar pasa libre",
  "    ganador ← min(a, b); guardar perdedor en rivales[ganador]",
  "campeon ← unico sobreviviente  // minimo absoluto",
  "// Fase 2: Revancha entre rivales directos del campeon (⌈log2 n⌉ - 1 = 2 comp.)",
  "segundo ← primero de rivales[campeon]",
  "para cada r en el resto de rivales[campeon] hacer",
  "    si r < segundo entonces segundo ← r",
  "retornar (campeon, segundo)"
];

const NODOS_TORNEO = {
  l1: { x: 65, y: 215, val: 7 },
  l2: { x: 165, y: 215, val: 2 },
  l3: { x: 265, y: 215, val: 9 },
  l4: { x: 365, y: 215, val: 4 },
  l5: { x: 475, y: 215, val: 5 },
  r1a: { x: 115, y: 152, val: 2 },
  r1b: { x: 315, y: 152, val: 4 },
  r1c: { x: 475, y: 152, val: 5 },
  r2a: { x: 215, y: 92, val: 2 },
  r2b: { x: 475, y: 92, val: 5 },
  root: { x: 345, y: 32, val: 2 }
};

const ARISTAS_TORNEO = [
  { desde: "l1", hasta: "r1a", libre: false },
  { desde: "l2", hasta: "r1a", libre: false },
  { desde: "l3", hasta: "r1b", libre: false },
  { desde: "l4", hasta: "r1b", libre: false },
  { desde: "l5", hasta: "r1c", libre: true },
  { desde: "r1a", hasta: "r2a", libre: false },
  { desde: "r1b", hasta: "r2a", libre: false },
  { desde: "r1c", hasta: "r2b", libre: true },
  { desde: "r2a", hasta: "root", libre: false },
  { desde: "r2b", hasta: "root", libre: false }
];

export function generarPasosT5E1() {
  return [
    {
      titulo: "Inicio: 5 participantes en las hojas del torneo",
      explicacionHtml: `
        <p>Colocamos <code>[7, 2, 9, 4, 5]</code> (<code>n = 5</code>) en las hojas de un árbol binario balanceado.</p>
        <p>La cota teórica es <code>n + ⌈log<sub>2</sub> 5⌉ − 2 = 5 + 3 − 2 = 6</code> comparaciones: 4 para hallar al campeón y 2 para la revancha.</p>
      `,
      linea: 1,
      estado: {
        fase: "Fase 1: Torneo",
        tipoFase: "primario",
        c1: 0,
        c2: 0,
        visibles: ["l1", "l2", "l3", "l4", "l5"],
        partidoNodos: [],
        partidoAristas: [],
        eliminados: [],
        campeonNodo: null,
        campeonVal: null,
        rivalesCampeon: [],
        revanchaActiva: false,
        revanchaComparados: [],
        revanchaEliminados: [],
        segundoMenor: null
      }
    },
    {
      titulo: "Ronda 1 — Partido 1: (7 vs 2) → gana 2",
      explicacionHtml: `
        <p>Comparamos <code>7</code> contra <code>2</code> (1ª comparación): avanza <strong><code>2</code></strong> y <code>7</code> queda eliminado.</p>
        <p>El ganador <code>2</code> anota a <code>7</code> en su lista de rivales vencidos directamente.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Fase 1: Ronda 1",
        tipoFase: "ambar",
        c1: 1,
        c2: 0,
        visibles: ["l1", "l2", "l3", "l4", "l5", "r1a"],
        partidoNodos: ["l1", "l2", "r1a"],
        partidoAristas: ["l1-r1a", "l2-r1a"],
        eliminados: ["l1"],
        campeonNodo: null,
        campeonVal: null,
        rivalesCampeon: [7],
        revanchaActiva: false,
        revanchaComparados: [],
        revanchaEliminados: [],
        segundoMenor: null
      }
    },
    {
      titulo: "Ronda 1 — Partido 2: (9 vs 4) → gana 4 (5 pasa libre)",
      explicacionHtml: `
        <p>Comparamos <code>9</code> contra <code>4</code> (2ª comparación): avanza <strong><code>4</code></strong> y <code>9</code> queda eliminado.</p>
        <p>Como <code>5</code> queda impar en la Ronda 1, sube <strong>libre</strong> (sin gastar comparaciones).</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Fase 1: Ronda 1",
        tipoFase: "ambar",
        c1: 2,
        c2: 0,
        visibles: ["l1", "l2", "l3", "l4", "l5", "r1a", "r1b", "r1c"],
        partidoNodos: ["l3", "l4", "r1b"],
        partidoAristas: ["l3-r1b", "l4-r1b"],
        eliminados: ["l1", "l3"],
        campeonNodo: null,
        campeonVal: null,
        rivalesCampeon: [7],
        revanchaActiva: false,
        revanchaComparados: [],
        revanchaEliminados: [],
        segundoMenor: null
      }
    },
    {
      titulo: "Ronda 2: (2 vs 4) → gana 2 (5 sigue libre)",
      explicacionHtml: `
        <p>Comparamos <code>2</code> contra <code>4</code> (3ª comparación): gana <strong><code>2</code></strong> y <code>4</code> queda eliminado.</p>
        <p><code>2</code> agrega a <code>4</code> a sus rivales directos (<code>{7, 4}</code>), mientras <code>5</code> vuelve a pasar libre.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Fase 1: Ronda 2",
        tipoFase: "ambar",
        c1: 3,
        c2: 0,
        visibles: ["l1", "l2", "l3", "l4", "l5", "r1a", "r1b", "r1c", "r2a", "r2b"],
        partidoNodos: ["r1a", "r1b", "r2a"],
        partidoAristas: ["r1a-r2a", "r1b-r2a"],
        eliminados: ["l1", "l3", "r1b"],
        campeonNodo: null,
        campeonVal: null,
        rivalesCampeon: [7, 4],
        revanchaActiva: false,
        revanchaComparados: [],
        revanchaEliminados: [],
        segundoMenor: null
      }
    },
    {
      titulo: "Final: (2 vs 5) → Campeón = 2 (C₁ = 4 comp.)",
      explicacionHtml: `
        <p>En la final comparamos <code>2</code> contra <code>5</code> (4ª comparación): <strong><code>2</code> es el campeón absoluto</strong>.</p>
        <p>Sus rivales vencidos directamente son exactamente <strong><code>{7, 4, 5}</code></strong> (≤ ⌈log<sub>2</sub> 5⌉ = 3 elementos). El segundo menor <em>tiene</em> que estar aquí.</p>
      `,
      linea: [4, 5],
      estado: {
        fase: "Campeón hallado: 2 (C₁ = 4)",
        tipoFase: "verde",
        c1: 4,
        c2: 0,
        visibles: Object.keys(NODOS_TORNEO),
        partidoNodos: ["r2a", "r2b", "root"],
        partidoAristas: ["r2a-root", "r2b-root"],
        eliminados: ["l1", "l3", "r1b", "r2b"],
        campeonNodo: "root",
        campeonVal: 2,
        rivalesCampeon: [7, 4, 5],
        revanchaActiva: false,
        revanchaComparados: [],
        revanchaEliminados: [],
        segundoMenor: null
      }
    },
    {
      titulo: "Fase 2 (Revancha 1/2): comparar 7 vs 4 → 4",
      explicacionHtml: `
        <p>Iniciamos la revancha sobre <code>{7, 4, 5}</code> con <code>segundo = 7</code>.</p>
        <p>Comparamos <code>4 &lt; 7</code> (5ª comparación total, <code>C₂ = 1</code>): actualizamos <strong><code>segundo ← 4</code></strong> y descartamos <code>7</code>.</p>
      `,
      linea: [6, 7, 8, 9],
      estado: {
        fase: "Fase 2: Revancha (C₂ = 1)",
        tipoFase: "ambar",
        c1: 4,
        c2: 1,
        visibles: Object.keys(NODOS_TORNEO),
        partidoNodos: [],
        partidoAristas: [],
        eliminados: ["l1", "l3", "r1b", "r2b"],
        campeonNodo: "root",
        campeonVal: 2,
        rivalesCampeon: [7, 4, 5],
        revanchaActiva: true,
        revanchaComparados: [7, 4],
        revanchaEliminados: [7],
        segundoMenor: 4
      }
    },
    {
      titulo: "Fase 2 (Revancha 2/2): comparar 4 vs 5 → 4",
      explicacionHtml: `
        <p>Comparamos <code>5</code> contra el actual mínimo de la revancha <code>4</code> (6ª comparación total, <code>C₂ = 2</code>).</p>
        <p>Como <code>5 ≮ 4</code>, descartamos <code>5</code> y confirmamos <strong><code>segundo = 4</code></strong>.</p>
      `,
      linea: [8, 9],
      estado: {
        fase: "Fase 2: Revancha (C₂ = 2)",
        tipoFase: "ambar",
        c1: 4,
        c2: 2,
        visibles: Object.keys(NODOS_TORNEO),
        partidoNodos: [],
        partidoAristas: [],
        eliminados: ["l1", "l3", "r1b", "r2b"],
        campeonNodo: "root",
        campeonVal: 2,
        rivalesCampeon: [7, 4, 5],
        revanchaActiva: true,
        revanchaComparados: [4, 5],
        revanchaEliminados: [7, 5],
        segundoMenor: 4
      }
    },
    {
      titulo: "Resultado: campeón 2, segundo menor 4 en 6 comparaciones",
      explicacionHtml: `
        <p>El mínimo absoluto es <strong><code>2</code></strong> y el segundo elemento más chico es <strong><code>4</code></strong>.</p>
        <p>Total exacto: <strong><code>C₁ + C₂ = 4 + 2 = 6</code></strong> comparaciones (<code>5 + ⌈log<sub>2</sub> 5⌉ − 2 = 6</code>).</p>
      `,
      linea: 10,
      estado: {
        fase: "Completado: 4 + 2 = 6 comp.",
        tipoFase: "verde",
        c1: 4,
        c2: 2,
        visibles: Object.keys(NODOS_TORNEO),
        partidoNodos: [],
        partidoAristas: [],
        eliminados: ["l1", "l3", "r1b", "r2b"],
        campeonNodo: "root",
        campeonVal: 2,
        rivalesCampeon: [7, 4, 5],
        revanchaActiva: true,
        revanchaComparados: [],
        revanchaEliminados: [7, 5],
        segundoMenor: 4
      }
    }
  ];
}

function renderizarTorneoSvg(estado) {
  const setVisibles = new Set(estado.visibles);
  const setPartido = new Set(estado.partidoNodos);
  const setAristasPartido = new Set(estado.partidoAristas);
  const setEliminados = new Set(estado.eliminados);

  const aristasSvg = ARISTAS_TORNEO.map((ar) => {
    if (!setVisibles.has(ar.desde) || !setVisibles.has(ar.hasta)) return "";
    const n1 = NODOS_TORNEO[ar.desde];
    const n2 = NODOS_TORNEO[ar.hasta];
    const clave = `${ar.desde}-${ar.hasta}`;
    const activa = setAristasPartido.has(clave);
    const color = activa ? "var(--color-ambar)" : "var(--svg-arista)";
    const grosor = activa ? 3.2 : 1.8;
    const punteado = ar.libre ? 'stroke-dasharray="5 4"' : "";
    const etiquetaLibre = ar.libre
      ? `<text x="${n1.x + 24}" y="${(n1.y + n2.y) / 2 + 4}" text-anchor="start" font-size="9.5" font-weight="700" fill="var(--texto-tenue)">libre</text>`
      : "";
    return `
      <line x1="${n1.x}" y1="${n1.y - 18}" x2="${n2.x}" y2="${n2.y + 18}"
            stroke="${color}" stroke-width="${grosor}" ${punteado} />
      ${etiquetaLibre}
    `;
  }).join("");

  const nodosSvg = Object.entries(NODOS_TORNEO)
    .filter(([id]) => setVisibles.has(id))
    .map(([id, n]) => {
      const esCampeon = estado.campeonNodo === id;
      const enPartido = setPartido.has(id);
      const eliminado = setEliminados.has(id);

      let relleno = "var(--svg-nodo-fondo)";
      let borde = "var(--svg-nodo-borde)";
      let grosor = 2;
      let opacidad = 1;

      if (esCampeon) {
        relleno = "var(--color-normal-fondo)";
        borde = "var(--color-normal)";
        grosor = 3.2;
      } else if (enPartido) {
        relleno = "var(--color-ambar-fondo)";
        borde = "var(--color-ambar)";
        grosor = 2.8;
      } else if (eliminado) {
        opacidad = 0.44;
      }

      const tacha = eliminado
        ? `<line x1="${n.x - 13}" y1="${n.y + 11}" x2="${n.x + 13}" y2="${n.y - 11}" stroke="var(--color-peligro)" stroke-width="2" />`
        : "";
      const corona = esCampeon
        ? `<text x="${n.x + 36}" y="${n.y + 4}" text-anchor="start" font-size="10.5" font-weight="800" fill="var(--color-normal)">★ Campeón</text>`
        : "";

      return `
        <g opacity="${opacidad}">
          <circle cx="${n.x}" cy="${n.y}" r="18" fill="${relleno}" stroke="${borde}" stroke-width="${grosor}" />
          <text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--svg-texto)">${n.val}</text>
          ${tacha}
          ${corona}
        </g>
      `;
    })
    .join("");

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 560 248" role="img" aria-label="Árbol de torneo bottom-up para [7, 2, 9, 4, 5]">
      <text x="12" y="219" font-size="9.5" font-weight="700" fill="var(--texto-tenue)">Hojas</text>
      <text x="12" y="156" font-size="9.5" font-weight="700" fill="var(--texto-tenue)">R1</text>
      <text x="12" y="96" font-size="9.5" font-weight="700" fill="var(--texto-tenue)">R2</text>
      <text x="12" y="36" font-size="9.5" font-weight="700" fill="var(--texto-tenue)">Final</text>
      ${aristasSvg}
      ${nodosSvg}
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT5E1();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const setComp = new Set(estado.revanchaComparados);
    const setElimRev = new Set(estado.revanchaEliminados);

    const fichasRivales =
      estado.rivalesCampeon.length > 0
        ? estado.rivalesCampeon
            .map((val) => {
              const clases = ["ficha-rival"];
              if (estado.segundoMenor === val && !setComp.has(val) && estado.c2 === 2) {
                clases.push("ficha-rival--ganador");
              } else if (setComp.has(val)) {
                clases.push("ficha-rival--activo");
              } else if (setElimRev.has(val)) {
                clases.push("ficha-rival--eliminado");
              }
              return `<span class="${clases.join(" ")}">${val}</span>`;
            })
            .join("")
        : `<span class="ficha-elemento--vacio">Aún sin rivales vencidos por el futuro campeón (2)</span>`;

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Torneo de Eliminación Directa — [7, 2, 9, 4, 5]</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica">C₁ (Campeón): ${estado.c1} / 4</span>
              <span class="pildora-metrica pildora-metrica--ambar">C₂ (Revancha): ${estado.c2} / 2</span>
              <span class="pildora-metrica pildora-metrica--verde">Total: ${estado.c1 + estado.c2} / 6</span>
            </div>
          </div>

          <div class="svg-caja">
            <div class="subtitulo-bloque">Fase 1 — Árbol de torneo bottom-up (aristas punteadas = pase libre)</div>
            ${renderizarTorneoSvg(estado)}
          </div>

          <div class="revancha-panel ${estado.revanchaActiva ? "revancha-panel--activa" : ""}">
            <div class="carril-monedas__cabecera">
              <span>Fase 2 — Rivales vencidos directamente por el campeón (2)</span>
              <span>${estado.segundoMenor !== null ? `Mínimo actual: <strong>${estado.segundoMenor}</strong>` : "Pendiente de revancha"}</span>
            </div>
            <div class="revancha-lista">${fichasRivales}</div>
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

export const configuracionT5E1 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT5E1
};
