// ==========================================================================
// T3-E1.js — Teclado numerico 4x3 con dos dedos (Programacion Dinamica lineal)
//            Instancia del micro-ejemplo: marcar "50" desde '*' y '#'
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const TECLAS = [
  { id: "1", r: 1, c: 1 }, { id: "2", r: 1, c: 2 }, { id: "3", r: 1, c: 3 },
  { id: "4", r: 2, c: 1 }, { id: "5", r: 2, c: 2 }, { id: "6", r: 2, c: 3 },
  { id: "7", r: 3, c: 1 }, { id: "8", r: 3, c: 2 }, { id: "9", r: 3, c: 3 },
  { id: "*", r: 4, c: 1 }, { id: "0", r: 4, c: 2 }, { id: "#", r: 4, c: 3 }
];

const LINEAS_PSEUDOCODIGO = [
  "inicializar DP[1][p] ← ∞ para toda tecla p",
  "DP[1][#] ← d(*, r1);  DP[1][*] ← d(#, r1)  // primer digito",
  "para i ← 2 hasta n hacer",
  "    // Caso 1: mover el dedo de r[i-1] a r[i] (el otro dedo en p no se mueve)",
  "    para cada tecla p ≠ r[i-1] hacer DP[i][p] ← DP[i-1][p] + d(r[i-1], r[i])",
  "    // Caso 2: dejar quieto r[i-1] y mover el otro dedo desde alguna tecla q",
  "    DP[i][r[i-1]] ← min_q (DP[i-1][q] + d(q, r[i]))",
  "retornar min_p DP[n][p]"
];

export function generarPasosT3E1() {
  return [
    {
      titulo: 'Inicio: dedos en "*" (4,1) y "#" (4,3)',
      explicacionHtml: `
        <p>Queremos marcar la secuencia <strong><code>"50"</code></strong> (<code>r₁ = 5</code> en <code>(2,2)</code>, <code>r₂ = 0</code> en <code>(4,2)</code>) minimizando la distancia euclidiana total.</p>
        <p>El estado <code>DP[i][p]</code> guarda la menor distancia tras marcar <code>r<sub>i</sub></code> dejando el <em>otro</em> dedo descansando en la tecla <code>p</code>.</p>
      `,
      linea: 1,
      estado: {
        fase: 'Inicio: "*" y "#"',
        tipoFase: "primario",
        dedo1: "*",
        dedo2: "#",
        objetivo: null,
        flechas: [],
        dp1: {},
        dp2: {},
        ganadorCelda: null,
        comparativa: null
      }
    },
    {
      titulo: 'Paso 1 (r₁ = 5): mover "*" → "5"',
      explicacionHtml: `
        <p>Movemos el Dedo 1 desde <code>* (4,1)</code> hasta <code>5 (2,2)</code>: distancia <code>d(*, 5) = √(2² + 1²) = √5 ≈ 2.24</code>.</p>
        <p>El otro dedo permanece en <code>#</code>, así que guardamos <strong><code>DP[1][#] = 2.24</code></strong>.</p>
      `,
      linea: 2,
      estado: {
        fase: "Paso 1: marcar r₁ = 5",
        tipoFase: "ambar",
        dedo1: "5",
        dedo2: "#",
        objetivo: "5",
        flechas: [{ desde: "*", hasta: "5", texto: "√5≈2.24", color: "var(--color-primario)" }],
        dp1: { "#": "2.24" },
        dp2: {},
        ganadorCelda: null,
        comparativa: null
      }
    },
    {
      titulo: 'Paso 1 (r₁ = 5): jugada simétrica "#" → "5"',
      explicacionHtml: `
        <p>Simétricamente, si movemos el Dedo 2 desde <code># (4,3)</code> hasta <code>5 (2,2)</code>, el otro dedo queda en <code>*</code> con <strong><code>DP[1][*] = √5 ≈ 2.24</code></strong>.</p>
        <p>Las otras 10 teclas son inalcanzables en <code>i = 1</code> y valen <code>∞</code>.</p>
      `,
      linea: 2,
      estado: {
        fase: "Fila DP[1][·] completa",
        tipoFase: "ambar",
        dedo1: "*",
        dedo2: "5",
        objetivo: "5",
        flechas: [{ desde: "#", hasta: "5", texto: "√5≈2.24", color: "var(--color-ambar)" }],
        dp1: { "*": "2.24", "#": "2.24" },
        dp2: {},
        ganadorCelda: null,
        comparativa: null
      }
    },
    {
      titulo: 'Paso 2 (r₂ = 0): Caso 1 — mover el dedo de "5" → "0"',
      explicacionHtml: `
        <p>Evaluamos mover el mismo dedo que estaba en <code>5 (2,2)</code> hacia <code>0 (4,2)</code> (<code>d(5, 0) = 2.00</code>), dejando el otro dedo quieto en <code>p ∈ {*, #}</code>.</p>
        <p>Esto produce <code>DP[2][*] = DP[2][#] = √5 + 2 ≈ 4.24</code>.</p>
      `,
      linea: [3, 4, 5],
      estado: {
        fase: "Paso 2 (Caso p ≠ 5): 5 → 0",
        tipoFase: "ambar",
        dedo1: "0",
        dedo2: "#",
        objetivo: "0",
        flechas: [
          { desde: "*", hasta: "5", texto: "2.24", color: "var(--svg-arista)" },
          { desde: "5", hasta: "0", texto: "2.00", color: "var(--color-primario)" }
        ],
        dp1: { "*": "2.24", "#": "2.24" },
        dp2: { "*": "4.24", "#": "4.24" },
        ganadorCelda: null,
        comparativa: {
          ganador: "ninguno",
          caso1: "DP[1][*] + d(5,0) = 2.24 + 2.00 = 4.24",
          caso2: "Pendiente de evaluar p = 5..."
        }
      }
    },
    {
      titulo: 'Paso 2 (r₂ = 0): Caso 2 — traer el otro dedo hacia "0"',
      explicacionHtml: `
        <p>Ahora dejamos quieto el dedo en <code>5</code> y movemos el otro dedo desde <code>#</code> (o <code>*</code>) hacia <code>0</code>: <code>d(#, 0) = 1.00</code>.</p>
        <p>Obtenemos <strong><code>DP[2][5] = min(2.24 + 1, 2.24 + 1) = √5 + 1 ≈ 3.24</code></strong>, ¡1 unidad más corto que mover el de 5!</p>
      `,
      linea: [6, 7],
      estado: {
        fase: "Paso 2 (Caso p = 5): # → 0",
        tipoFase: "verde",
        dedo1: "5",
        dedo2: "0",
        objetivo: "0",
        flechas: [
          { desde: "*", hasta: "5", texto: "√5≈2.24", color: "var(--color-primario)" },
          { desde: "#", hasta: "0", texto: "1.00", color: "var(--color-ambar)" }
        ],
        dp1: { "*": "2.24", "#": "2.24" },
        dp2: { "5": "3.24", "*": "4.24", "#": "4.24" },
        ganadorCelda: "5",
        comparativa: {
          ganador: "caso2",
          caso1: "Mover 5 → 0: √5 + 2 ≈ 4.24",
          caso2: "Dejar 5, mover # → 0: √5 + 1 ≈ 3.24 ✓"
        }
      }
    },
    {
      titulo: "Resultado óptimo: √5 + 1 ≈ 3.24",
      explicacionHtml: `
        <p>El mínimo de la última fila <code>DP[2][p]</code> está en <code>p = 5</code> con distancia total <strong><code>√5 + 1 ≈ 3.24</code></strong>.</p>
        <p>Recorrido reconstruido: <strong>Dedo 1</strong> marca <code>* → 5</code> (<code>2.24</code>) y <strong>Dedo 2</strong> marca <code># → 0</code> (<code>1.00</code>).</p>
      `,
      linea: 8,
      estado: {
        fase: "Óptimo: √5 + 1 ≈ 3.24",
        tipoFase: "verde",
        dedo1: "5",
        dedo2: "0",
        objetivo: null,
        flechas: [
          { desde: "*", hasta: "5", texto: "√5≈2.24", color: "var(--color-primario)" },
          { desde: "#", hasta: "0", texto: "1.00", color: "var(--color-ambar)" }
        ],
        dp1: { "*": "2.24", "#": "2.24" },
        dp2: { "5": "3.24", "*": "4.24", "#": "4.24" },
        ganadorCelda: "5",
        comparativa: {
          ganador: "caso2",
          caso1: "Un solo dedo (* → 5 → 0): 4.24",
          caso2: "Dos dedos (* → 5 y # → 0): 3.24 (Óptimo)"
        }
      }
    }
  ];
}

function centroTecla(idTecla) {
  const t = TECLAS.find((item) => item.id === idTecla);
  if (!t) return { x: 0, y: 0 };
  // Escenario 224x288, grid 3x4, gap 8px: celda 69.33x66
  const x = 34.7 + (t.c - 1) * 77.3;
  const y = 33 + (t.r - 1) * 74;
  return { x, y };
}

function renderizarFlechasTecladoSvg(flechas) {
  if (!flechas || flechas.length === 0) return "";
  const items = flechas
    .map((f) => {
      const p1 = centroTecla(f.desde);
      const p2 = centroTecla(f.hasta);
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2 - 7;
      return `
        <line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}"
              stroke="${f.color}" stroke-width="3.2" stroke-linecap="round" marker-end="url(#flecha-dedo)" />
        <rect x="${(mx - 24).toFixed(1)}" y="${(my - 10).toFixed(1)}" width="48" height="16" rx="4" fill="var(--fondo-superficie)" stroke="${f.color}" stroke-width="1" />
        <text x="${mx.toFixed(1)}" y="${(my + 2).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${f.color}">${f.texto}</text>
      `;
    })
    .join("");

  return `
    <svg class="matriz-svg-capa" viewBox="0 0 224 288" aria-hidden="true">
      <defs>
        <marker id="flecha-dedo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--texto-principal)" />
        </marker>
      </defs>
      ${items}
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT3E1();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const teclasHtml = TECLAS.map((t) => {
      const clases = ["tecla-btn"];
      if (estado.dedo1 === t.id) clases.push("tecla-btn--dedo1");
      if (estado.dedo2 === t.id) clases.push("tecla-btn--dedo2");
      if (estado.objetivo === t.id) clases.push("tecla-btn--objetivo");
      const badgeDedo =
        estado.dedo1 === t.id
          ? `<span class="celda-matriz__marca" style="color:var(--color-primario-texto)">D1</span>`
          : estado.dedo2 === t.id
            ? `<span class="celda-matriz__marca">D2</span>`
            : "";
      return `
        <div class="${clases.join(" ")}">
          ${badgeDedo}
          <span>${t.id}</span>
          <span class="tecla-btn__coord">(${t.r},${t.c})</span>
        </div>
      `;
    }).join("");

    const filaTabla = (mapa, filaNum) =>
      TECLAS.map((t) => {
        const val = mapa[t.id];
        if (!val) return `<td class="celda-inf">∞</td>`;
        const esGanadora = filaNum === 2 && estado.ganadorCelda === t.id;
        return `<td class="${esGanadora ? "celda-ganadora" : "celda-alcanzable"}">${val}</td>`;
      }).join("");

    const comparativaHtml = estado.comparativa
      ? `
        <div class="tarjeta-comparacion">
          <div class="opcion-decision ${estado.comparativa.ganador === "caso1" ? "ganadora" : ""}">
            <span class="opcion-decision__etiqueta">Caso p ≠ 5 (mover dedo de 5)</span>
            <span class="opcion-decision__formula">${estado.comparativa.caso1}</span>
          </div>
          <div class="opcion-decision ${estado.comparativa.ganador === "caso2" ? "ganadora" : ""}">
            <span class="opcion-decision__etiqueta">Caso p = 5 (mover el otro dedo)</span>
            <span class="opcion-decision__formula">${estado.comparativa.caso2}</span>
          </div>
        </div>
      `
      : "";

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Teclado 4 × 3 con Dos Dedos — Secuencia "50"</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="layout-teclado">
            <div class="arreglo-banda">
              <div class="subtitulo-bloque" style="text-align:center;">D1 (azul) · D2 (ámbar)</div>
              <div class="teclado-escenario">
                ${renderizarFlechasTecladoSvg(estado.flechas)}
                <div class="teclado-rejilla">${teclasHtml}</div>
              </div>
            </div>

            <div class="lienzo-pila">
              <div class="tabla-dp-contenedor">
                <div class="subtitulo-bloque">Tabla DP[i][p] (p = tecla del otro dedo; ∞ atenuado)</div>
                <table class="tabla-dp-teclado">
                  <thead>
                    <tr>
                      <th>i\\p</th>
                      ${TECLAS.map((t) => `<th>${t.id}</th>`).join("")}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>r₁=5</th>
                      ${filaTabla(estado.dp1, 1)}
                    </tr>
                    <tr>
                      <th>r₂=0</th>
                      ${filaTabla(estado.dp2, 2)}
                    </tr>
                  </tbody>
                </table>
              </div>

              ${comparativaHtml}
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

export const configuracionT3E1 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT3E1
};
