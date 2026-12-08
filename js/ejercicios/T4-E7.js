// ==========================================================================
// T4-E7.js — Conjunto independiente de peso maximo en un camino
//            Instancia del enunciado: p = [1, 8, 6, 3, 6], optimo {v2, v5} = 14
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const PESOS = [1, 8, 6, 3, 6]; // v1..v5

const LINEAS_PSEUDOCODIGO = [
  "DP[0] ← 0; DP[1] ← max(0, p[1])  // Casos base",
  "para i ← 2 hasta n hacer  // Fase 1: Programacion Dinamica",
  "    omitir ← DP[i - 1]",
  "    incluir ← DP[i - 2] + p[i]",
  "    DP[i] ← max(omitir, incluir)",
  "S ← ∅; i ← n  // Fase 2: Reconstruccion",
  "mientras i ≥ 1 hacer",
  "    si i == 1 y DP[1] > 0 entonces S ← S ∪ {v1}; i ← 0",
  "    si no si i ≥ 2 y DP[i] > DP[i - 1] entonces",
  "        S ← S ∪ {vi}; i ← i - 2  // salta vecino prohibido",
  "    si no i ← i - 1  // omite vi",
  "retornar (DP[n], S)"
];

export function generarPasosT4E7() {
  return [
    {
      titulo: "Fase 1: casos base DP[0] y DP[1]",
      explicacionHtml: `
        <p>Inicializamos <code>DP[0] = 0</code> (sin vértices) y <code>DP[1] = max(0, p<sub>1</sub>) = 1</code>.</p>
        <p>Para cada vértice <var>v</var><sub><var>i</var></sub> decidiremos entre omitirlo o incluirlo prohibiendo a <var>v</var><sub><var>i</var>−1</sub>.</p>
      `,
      linea: 1,
      estado: {
        fase: "Fase 1: Llenado DP",
        tipoFase: "primario",
        dp: [0, 1, null, null, null, null],
        nodoActual: 1,
        consultadas: [],
        calculada: 1,
        decision: {
          etiquetaOmitir: "Sin vértices (DP[0])",
          valorOmitir: "0",
          etiquetaIncluir: "Solo v₁ (p₁)",
          valorIncluir: "1",
          ganador: "incluir"
        },
        elegidos: [],
        prohibidos: [],
        saltos: []
      }
    },
    {
      titulo: "Fase 1: evaluar v₂ (p₂ = 8)",
      explicacionHtml: `
        <p>Comparamos <strong>omitir v₂</strong> (<code>DP[1] = 1</code>) contra <strong>incluir v₂</strong> (<code>DP[0] + 8 = 8</code>).</p>
        <p>Gana incluir v₂: guardamos <code>DP[2] = 8</code>.</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        fase: "Fase 1: Llenado DP",
        tipoFase: "primario",
        dp: [0, 1, 8, null, null, null],
        nodoActual: 2,
        consultadas: [0, 1],
        calculada: 2,
        decision: {
          etiquetaOmitir: "Omitir v₂ (DP[1])",
          valorOmitir: "1",
          etiquetaIncluir: "Incluir v₂ (DP[0] + 8)",
          valorIncluir: "0 + 8 = 8",
          ganador: "incluir"
        },
        elegidos: [],
        prohibidos: [],
        saltos: []
      }
    },
    {
      titulo: "Fase 1: evaluar v₃ (p₃ = 6)",
      explicacionHtml: `
        <p>Comparamos <strong>omitir v₃</strong> (<code>DP[2] = 8</code>) contra <strong>incluir v₃</strong> (<code>DP[1] + 6 = 7</code>).</p>
        <p>Conviene conservar <code>DP[2] = 8</code> omitiendo v₃, por lo que <code>DP[3] = 8</code>.</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        fase: "Fase 1: Llenado DP",
        tipoFase: "primario",
        dp: [0, 1, 8, 8, null, null],
        nodoActual: 3,
        consultadas: [1, 2],
        calculada: 3,
        decision: {
          etiquetaOmitir: "Omitir v₃ (DP[2])",
          valorOmitir: "8",
          etiquetaIncluir: "Incluir v₃ (DP[1] + 6)",
          valorIncluir: "1 + 6 = 7",
          ganador: "omitir"
        },
        elegidos: [],
        prohibidos: [],
        saltos: []
      }
    },
    {
      titulo: "Fase 1: evaluar v₄ (p₄ = 3)",
      explicacionHtml: `
        <p>Comparamos <strong>omitir v₄</strong> (<code>DP[3] = 8</code>) contra <strong>incluir v₄</strong> (<code>DP[2] + 3 = 11</code>).</p>
        <p>Gana incluir v₄: <code>DP[4] = 11</code>.</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        fase: "Fase 1: Llenado DP",
        tipoFase: "primario",
        dp: [0, 1, 8, 8, 11, null],
        nodoActual: 4,
        consultadas: [2, 3],
        calculada: 4,
        decision: {
          etiquetaOmitir: "Omitir v₄ (DP[3])",
          valorOmitir: "8",
          etiquetaIncluir: "Incluir v₄ (DP[2] + 3)",
          valorIncluir: "8 + 3 = 11",
          ganador: "incluir"
        },
        elegidos: [],
        prohibidos: [],
        saltos: []
      }
    },
    {
      titulo: "Fase 1: evaluar v₅ (p₅ = 6)",
      explicacionHtml: `
        <p>Comparamos <strong>omitir v₅</strong> (<code>DP[4] = 11</code>) contra <strong>incluir v₅</strong> (<code>DP[3] + 6 = 14</code>).</p>
        <p>Gana incluir v₅: el peso máximo global es <strong><code>DP[5] = 14</code></strong>.</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        fase: "Fase 1 completada (DP[5] = 14)",
        tipoFase: "ambar",
        dp: [0, 1, 8, 8, 11, 14],
        nodoActual: 5,
        consultadas: [3, 4],
        calculada: 5,
        decision: {
          etiquetaOmitir: "Omitir v₅ (DP[4])",
          valorOmitir: "11",
          etiquetaIncluir: "Incluir v₅ (DP[3] + 6)",
          valorIncluir: "8 + 6 = 14",
          ganador: "incluir"
        },
        elegidos: [],
        prohibidos: [],
        saltos: []
      }
    },
    {
      titulo: "Fase 2 (reconstrucción): i = 5 → incluir v₅",
      explicacionHtml: `
        <p>Desde <code>i = 5</code> verificamos: <code>DP[5] = 14 &gt; DP[4] = 11</code>.</p>
        <p>Por tanto incluimos <strong>v₅</strong> en <code>S</code>, prohibimos su vecino adyacente <code>v₄</code> y saltamos dos posiciones (<code>5 → 3</code>).</p>
      `,
      linea: [6, 7, 9, 10],
      estado: {
        fase: "Fase 2: Reconstrucción",
        tipoFase: "ambar",
        dp: [0, 1, 8, 8, 11, 14],
        nodoActual: 5,
        consultadas: [4],
        calculada: 5,
        decision: {
          etiquetaOmitir: "Condición de omisión",
          valorOmitir: "DP[5] == DP[4] (14 ≠ 11)",
          etiquetaIncluir: "Incluir v₅ y saltar i ← i − 2",
          valorIncluir: "DP[5] > DP[4] → salta 5 → 3",
          ganador: "incluir"
        },
        elegidos: [5],
        prohibidos: [4],
        saltos: [{ desde: 5, hasta: 3, tipo: "incluir" }]
      }
    },
    {
      titulo: "Fase 2 (reconstrucción): i = 3 → omitir v₃",
      explicacionHtml: `
        <p>En <code>i = 3</code> tenemos <code>DP[3] = 8 == DP[2] = 8</code>.</p>
        <p>Podemos omitir <code>v₃</code> sin perder optimalidad y retroceder una posición (<code>3 → 2</code>).</p>
      `,
      linea: [7, 11],
      estado: {
        fase: "Fase 2: Reconstrucción",
        tipoFase: "ambar",
        dp: [0, 1, 8, 8, 11, 14],
        nodoActual: 3,
        consultadas: [2],
        calculada: 3,
        decision: {
          etiquetaOmitir: "Omitir v₃ y bajar i ← i − 1",
          valorOmitir: "DP[3] == DP[2] (8 == 8) → 3 → 2",
          etiquetaIncluir: "Incluir v₃",
          valorIncluir: "No mejora (8 ≯ 8)",
          ganador: "omitir"
        },
        elegidos: [5],
        prohibidos: [4, 3],
        saltos: [
          { desde: 5, hasta: 3, tipo: "incluir" },
          { desde: 3, hasta: 2, tipo: "omitir" }
        ]
      }
    },
    {
      titulo: "Fase 2 (reconstrucción): i = 2 → incluir v₂",
      explicacionHtml: `
        <p>En <code>i = 2</code> se cumple <code>DP[2] = 8 &gt; DP[1] = 1</code>.</p>
        <p>Incluimos <strong>v₂</strong> en <code>S</code>, prohibimos a su vecino <code>v₁</code> y saltamos dos posiciones hasta <code>i = 0</code> (<code>2 → 0</code>).</p>
      `,
      linea: [7, 9, 10],
      estado: {
        fase: "Fase 2: Reconstrucción",
        tipoFase: "ambar",
        dp: [0, 1, 8, 8, 11, 14],
        nodoActual: 2,
        consultadas: [1],
        calculada: 2,
        decision: {
          etiquetaOmitir: "Condición de omisión",
          valorOmitir: "DP[2] == DP[1] (8 ≠ 1)",
          etiquetaIncluir: "Incluir v₂ y saltar i ← i − 2",
          valorIncluir: "DP[2] > DP[1] → salta 2 → 0",
          ganador: "incluir"
        },
        elegidos: [2, 5],
        prohibidos: [1, 3, 4],
        saltos: [
          { desde: 5, hasta: 3, tipo: "incluir" },
          { desde: 3, hasta: 2, tipo: "omitir" },
          { desde: 2, hasta: 0, tipo: "incluir" }
        ]
      }
    },
    {
      titulo: "Resultado óptimo: S = {v₂, v₅} con peso 14",
      explicacionHtml: `
        <p>Al llegar a <code>i = 0</code> termina la reconstrucción.</p>
        <p>El conjunto independiente de peso máximo es <strong><code>S = {v₂, v₅}</code></strong> con peso total <code>8 + 6 = 14</code> en tiempo lineal O(<var>n</var>).</p>
      `,
      linea: 12,
      estado: {
        fase: "Óptimo encontrado: S = {v₂, v₅}",
        tipoFase: "verde",
        dp: [0, 1, 8, 8, 11, 14],
        nodoActual: null,
        consultadas: [],
        calculada: null,
        decision: {
          etiquetaOmitir: "Vértices omitidos / prohibidos",
          valorOmitir: "{v₁, v₃, v₄}",
          etiquetaIncluir: "Conjunto independiente óptimo S",
          valorIncluir: "{v₂, v₅} → 8 + 6 = 14",
          ganador: "incluir"
        },
        elegidos: [2, 5],
        prohibidos: [1, 3, 4],
        saltos: [
          { desde: 5, hasta: 3, tipo: "incluir" },
          { desde: 3, hasta: 2, tipo: "omitir" },
          { desde: 2, hasta: 0, tipo: "incluir" }
        ]
      }
    }
  ];
}

function renderizarGrafoCaminoSvg(estado) {
  const setElegidos = new Set(estado.elegidos);
  const setProhibidos = new Set(estado.prohibidos);
  const xs = [70, 180, 290, 400, 510];
  const y = 52;

  let aristas = "";
  for (let idx = 0; idx < xs.length - 1; idx += 1) {
    aristas += `<line x1="${xs[idx]}" y1="${y}" x2="${xs[idx + 1]}" y2="${y}" stroke="var(--svg-arista)" stroke-width="3" />`;
  }

  let nodos = "";
  PESOS.forEach((peso, idx) => {
    const num = idx + 1;
    const cx = xs[idx];
    const esElegido = setElegidos.has(num);
    const esProhibido = setProhibidos.has(num);
    const esActual = estado.nodoActual === num;

    let relleno = "var(--svg-nodo-fondo)";
    let borde = "var(--svg-nodo-borde)";
    let grosor = 2.2;
    let opacidad = 1;

    if (esElegido) {
      relleno = "var(--color-normal-fondo)";
      borde = "var(--color-normal)";
      grosor = 3.2;
    } else if (esActual) {
      relleno = "var(--color-ambar-fondo)";
      borde = "var(--color-ambar)";
      grosor = 3.2;
    } else if (esProhibido) {
      opacidad = 0.48;
      borde = "var(--borde-fuerte)";
    }

    const marcaCruz = esProhibido
      ? `<text x="${cx + 21}" y="${y - 16}" text-anchor="middle" font-size="14" font-weight="800" fill="var(--color-peligro)">×</text>`
      : "";

    const marcaCheck = esElegido
      ? `<text x="${cx + 21}" y="${y - 16}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--color-normal)">✓</text>`
      : "";

    nodos += `
      <g opacity="${opacidad}">
        <circle cx="${cx}" cy="${y}" r="24" fill="${relleno}" stroke="${borde}" stroke-width="${grosor}" />
        <text x="${cx}" y="${y - 3}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-texto)">v${num}</text>
        <text x="${cx}" y="${y + 13}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--texto-secundario)">p=${peso}</text>
        ${marcaCruz}
        ${marcaCheck}
      </g>
    `;
  });

  return `
    <svg class="diagrama-svg" viewBox="0 0 580 102" role="img" aria-label="Grafo camino v1 a v5 con pesos 1, 8, 6, 3, 6">
      ${aristas}
      ${nodos}
    </svg>
  `;
}

function renderizarSaltosReconstruccionSvg(saltos) {
  if (!saltos || saltos.length === 0) return "";
  // Coordenadas alineadas sobre los 6 indices 0..5
  const xs = [60, 152, 244, 336, 428, 520];
  const yBase = 48;

  const arcos = saltos
    .map((salto) => {
      const x1 = xs[salto.desde];
      const x2 = xs[salto.hasta];
      const xMid = (x1 + x2) / 2;
      const altura = salto.tipo === "incluir" ? 12 : 24;
      const color = salto.tipo === "incluir" ? "var(--color-normal)" : "var(--color-ambar)";
      const texto = salto.tipo === "incluir" ? `i−2 (${salto.desde}→${salto.hasta})` : `i−1 (${salto.desde}→${salto.hasta})`;
      return `
        <path d="M ${x1} ${yBase} Q ${xMid} ${altura} ${x2 + 5} ${yBase}" fill="none" stroke="${color}" stroke-width="2.4" marker-end="url(#flecha-salto)" />
        <text x="${xMid}" y="${altura + 9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${color}">${texto}</text>
      `;
    })
    .join("");

  return `
    <svg class="diagrama-svg" viewBox="0 0 580 58" style="margin-bottom: 0.25rem;" aria-label="Flechas de reconstrucción sobre la tabla DP">
      <defs>
        <marker id="flecha-salto" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--texto-secundario)" />
        </marker>
      </defs>
      ${arcos}
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT4E7();

  function renderizarEstado(estado) {
    const setConsultadas = new Set(estado.consultadas);
    const setElegidos = new Set(estado.elegidos);
    const setProhibidos = new Set(estado.prohibidos);

    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const conjuntoTexto =
      estado.elegidos.length > 0
        ? `{${estado.elegidos.map((n) => `v<sub>${n}</sub>`).join(", ")}}`
        : "∅";

    const sumaElegidos = estado.elegidos.reduce((acc, n) => acc + PESOS[n - 1], 0);

    const encabezadosDp = [0, 1, 2, 3, 4, 5]
      .map((idx) => `<th>i = ${idx}</th>`)
      .join("");

    const filaPesos = [0, 1, 2, 3, 4, 5]
      .map((idx) => `<td>${idx === 0 ? "–" : PESOS[idx - 1]}</td>`)
      .join("");

    const filaDp = estado.dp
      .map((val, idx) => {
        const clases = [];
        if (setElegidos.has(idx)) {
          clases.push("celda-optima");
        } else if (estado.calculada === idx) {
          clases.push("celda-calculada");
        } else if (setConsultadas.has(idx)) {
          clases.push("celda-consultada");
        } else if (setProhibidos.has(idx)) {
          clases.push("celda-saltada");
        }
        return `<td class="${clases.join(" ")}">${val === null ? "·" : val}</td>`;
      })
      .join("");

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Camino de 5 vértices — Conjunto Independiente Máximo</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica">Pesos: [1, 8, 6, 3, 6]</span>
              <span class="pildora-metrica pildora-metrica--verde">S = ${conjuntoTexto} (peso ${sumaElegidos})</span>
            </div>
          </div>

          <div class="svg-caja">
            <div class="subtitulo-bloque">Grafo camino G (ámbar: actual · verde ✓: en S · atenuado ×: omitido/prohibido)</div>
            ${renderizarGrafoCaminoSvg(estado)}
          </div>

          <div class="tarjeta-comparacion">
            <div class="opcion-decision ${estado.decision.ganador === "omitir" ? "ganadora" : ""}">
              <span class="opcion-decision__etiqueta">${estado.decision.etiquetaOmitir}</span>
              <span class="opcion-decision__formula">${estado.decision.valorOmitir}</span>
            </div>
            <div class="opcion-decision ${estado.decision.ganador === "incluir" ? "ganadora" : ""}">
              <span class="opcion-decision__etiqueta">${estado.decision.etiquetaIncluir}</span>
              <span class="opcion-decision__formula">${estado.decision.valorIncluir}</span>
            </div>
          </div>

          <div class="tabla-dp-contenedor">
            <div class="subtitulo-bloque">Tabla DP[0..5] ${estado.saltos.length > 0 ? "y saltos de reconstrucción" : "(azul: consultadas · ámbar: calculada)"}</div>
            ${renderizarSaltosReconstruccionSvg(estado.saltos)}
            <table class="tabla-dp">
              <thead>
                <tr>
                  <th class="encabezado-fila">Índice</th>
                  ${encabezadosDp}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th class="encabezado-fila">Peso p<sub>i</sub></th>
                  ${filaPesos}
                </tr>
                <tr>
                  <th class="encabezado-fila">DP[i]</th>
                  ${filaDp}
                </tr>
              </tbody>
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

export const configuracionT4E7 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT4E7
};
