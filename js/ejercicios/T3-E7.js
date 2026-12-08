// ==========================================================================
// T3-E7.js — Anuncios espectaculares en autopista (Weighted Interval Scheduling)
//            Instancia: x = [12, 14, 23, 28], r = [5, 6, 5, 1], sep >= 10 km
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const SITIOS = [
  { id: 1, km: 12, ganancia: 5 },
  { id: 2, km: 14, ganancia: 6 },
  { id: 3, km: 23, ganancia: 5 },
  { id: 4, km: 28, ganancia: 1 }
];
const SEPARACION_MIN = 10;

const LINEAS_PSEUDOCODIGO = [
  "j ← 0  // Fase 1: Precalculo de p(i) con dos punteros",
  "para i ← 1 hasta n hacer",
  "    mientras j + 1 < i y x[i] - x[j + 1] ≥ 10 hacer j ← j + 1",
  "    p[i] ← j",
  "DP[0] ← 0  // Fase 2: Programacion Dinamica",
  "para i ← 1 hasta n hacer",
  "    DP[i] ← max(DP[i - 1], r[i] + DP[p[i]])",
  "    conviene[i] ← (r[i] + DP[p[i]] > DP[i - 1])",
  "i ← n; elegidos ← ∅  // Fase 3: Reconstruccion",
  "mientras i ≥ 1 hacer",
  "    si conviene[i] entonces agregar x[i]; i ← p[i]",
  "    si no i ← i - 1"
];

export function generarPasosT3E7() {
  return [
    {
      titulo: "Inicio: 4 sitios ordenados en la autopista",
      explicacionHtml: `
        <p>Tenemos 4 kilómetros posibles <code>x = [12, 14, 23, 28]</code> con ganancias <code>r = [5, 6, 5, 1]</code> y separación mínima de <strong>10 km</strong>.</p>
        <p>Primero precalcularemos <code>p(i)</code> (último sitio compatible antes de <code>x<sub>i</sub></code>) en O(<var>n</var>) usando dos punteros <code>i</code> y <code>j = 0</code>.</p>
      `,
      linea: 1,
      estado: {
        fase: "Fase 1: Precalculo p(i)",
        tipoFase: "primario",
        p: [null, null, null, null, null],
        dp: [null, null, null, null, null],
        conviene: [null, null, null, null, null],
        sitioActivo: null,
        punteroJ: 0,
        compatibleDestacado: null,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 1: p(1) para km 12",
      explicacionHtml: `
        <p>Para <code>i = 1</code> (km 12), su zona prohibida es <code>(2, 12]</code> y no existen sitios anteriores.</p>
        <p>El puntero <code>j</code> permanece en <code>0</code>, así que <strong><code>p(1) = 0</code></strong>.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Fase 1: Precalculo p(i)",
        tipoFase: "primario",
        p: [0, 0, null, null, null],
        dp: [null, null, null, null, null],
        conviene: [null, null, null, null, null],
        sitioActivo: 1,
        punteroJ: 0,
        compatibleDestacado: 0,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 1: p(2) para km 14",
      explicacionHtml: `
        <p>Para <code>i = 2</code> (km 14), su zona de exclusión es <code>(4, 14]</code>. El sitio anterior km 12 está a <code>14 − 12 = 2 &lt; 10</code> km (incompatible).</p>
        <p><code>j</code> no avanza: <strong><code>p(2) = 0</code></strong>.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Fase 1: Precalculo p(i)",
        tipoFase: "primario",
        p: [0, 0, 0, null, null],
        dp: [null, null, null, null, null],
        conviene: [null, null, null, null, null],
        sitioActivo: 2,
        punteroJ: 0,
        compatibleDestacado: 0,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 1: p(3) para km 23",
      explicacionHtml: `
        <p>Para <code>i = 3</code> (km 23), la zona prohibida es <code>(13, 23]</code>: km 14 queda dentro (<code>23 − 14 = 9 &lt; 10</code>), pero km 12 queda fuera (<code>23 − 12 = 11 ≥ 10</code>).</p>
        <p>El puntero avanza a <code>j = 1</code>: <strong><code>p(3) = 1</code></strong>.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Fase 1: Precalculo p(i)",
        tipoFase: "primario",
        p: [0, 0, 0, 1, null],
        dp: [null, null, null, null, null],
        conviene: [null, null, null, null, null],
        sitioActivo: 3,
        punteroJ: 1,
        compatibleDestacado: 1,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 1: p(4) para km 28",
      explicacionHtml: `
        <p>Para <code>i = 4</code> (km 28), la zona prohibida es <code>(18, 28]</code>: km 23 queda dentro (<code>28 − 23 = 5 &lt; 10</code>), pero km 14 queda fuera (<code>28 − 14 = 14 ≥ 10</code>).</p>
        <p>El puntero avanza a <code>j = 2</code>: <strong><code>p(4) = 2</code></strong>.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Fase 1 completada",
        tipoFase: "primario",
        p: [0, 0, 0, 1, 2],
        dp: [null, null, null, null, null],
        conviene: [null, null, null, null, null],
        sitioActivo: 4,
        punteroJ: 2,
        compatibleDestacado: 2,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 2: caso base DP[0] = 0 y DP[1]",
      explicacionHtml: `
        <p>Iniciamos <code>DP[0] = 0</code>. En <code>i = 1</code> (km 12, <code>r₁ = 5</code>):</p>
        <p><code>DP[1] = max(DP[0], r₁ + DP[p(1)]) = max(0, 5 + 0) = 5</code> → <strong>Sí conviene</strong>.</p>
      `,
      linea: [5, 6, 7, 8],
      estado: {
        fase: "Fase 2: Llenado DP",
        tipoFase: "ambar",
        p: [0, 0, 0, 1, 2],
        dp: [0, 5, null, null, null],
        conviene: ["–", "Sí", null, null, null],
        sitioActivo: 1,
        punteroJ: null,
        compatibleDestacado: 0,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 2: calcular DP[2] (km 14)",
      explicacionHtml: `
        <p>En <code>i = 2</code> (km 14, <code>r₂ = 6</code>, <code>p(2) = 0</code>):</p>
        <p><code>DP[2] = max(DP[1] = 5, 6 + DP[0] = 6) = 6</code> → <strong>Sí conviene</strong>.</p>
      `,
      linea: [6, 7, 8],
      estado: {
        fase: "Fase 2: Llenado DP",
        tipoFase: "ambar",
        p: [0, 0, 0, 1, 2],
        dp: [0, 5, 6, null, null],
        conviene: ["–", "Sí", "Sí", null, null],
        sitioActivo: 2,
        punteroJ: null,
        compatibleDestacado: 0,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 2: calcular DP[3] (km 23)",
      explicacionHtml: `
        <p>En <code>i = 3</code> (km 23, <code>r₃ = 5</code>, <code>p(3) = 1</code>):</p>
        <p><code>DP[3] = max(DP[2] = 6, 5 + DP[1] = 5 + 5 = 10) = 10</code> → <strong>Sí conviene</strong>.</p>
      `,
      linea: [6, 7, 8],
      estado: {
        fase: "Fase 2: Llenado DP",
        tipoFase: "ambar",
        p: [0, 0, 0, 1, 2],
        dp: [0, 5, 6, 10, null],
        conviene: ["–", "Sí", "Sí", "Sí", null],
        sitioActivo: 3,
        punteroJ: null,
        compatibleDestacado: 1,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 2: calcular DP[4] (km 28)",
      explicacionHtml: `
        <p>En <code>i = 4</code> (km 28, <code>r₄ = 1</code>, <code>p(4) = 2</code>):</p>
        <p><code>DP[4] = max(DP[3] = 10, 1 + DP[2] = 7) = 10</code> → <strong>No conviene</strong> poner anuncio en km 28.</p>
      `,
      linea: [6, 7, 8],
      estado: {
        fase: "Fase 2 completada (DP[4] = 10)",
        tipoFase: "ambar",
        p: [0, 0, 0, 1, 2],
        dp: [0, 5, 6, 10, 10],
        conviene: ["–", "Sí", "Sí", "Sí", "No"],
        sitioActivo: 4,
        punteroJ: null,
        compatibleDestacado: 2,
        elegidos: [],
        descartados: []
      }
    },
    {
      titulo: "Fase 3 (reconstrucción): i = 4 se omite",
      explicacionHtml: `
        <p>Empezamos en <code>i = 4</code>: como <code>conviene[4] = No</code>, descartamos el km 28 y bajamos a <code>i = 3</code>.</p>
      `,
      linea: [9, 10, 12],
      estado: {
        fase: "Fase 3: Reconstrucción",
        tipoFase: "ambar",
        p: [0, 0, 0, 1, 2],
        dp: [0, 5, 6, 10, 10],
        conviene: ["–", "Sí", "Sí", "Sí", "No"],
        sitioActivo: 4,
        punteroJ: null,
        compatibleDestacado: null,
        elegidos: [],
        descartados: [4]
      }
    },
    {
      titulo: "Fase 3 (reconstrucción): i = 3 elegido (km 23) → salta a p(3) = 1",
      explicacionHtml: `
        <p>En <code>i = 3</code>, <code>conviene[3] = Sí</code>: colocamos anuncio en <strong>km 23</strong> (<code>+5</code>), descartamos km 14 por quedar a menos de 10 km y saltamos directo a <code>p(3) = 1</code>.</p>
      `,
      linea: [10, 11],
      estado: {
        fase: "Fase 3: Reconstrucción",
        tipoFase: "ambar",
        p: [0, 0, 0, 1, 2],
        dp: [0, 5, 6, 10, 10],
        conviene: ["–", "Sí", "Sí", "Sí", "No"],
        sitioActivo: 3,
        punteroJ: null,
        compatibleDestacado: 1,
        elegidos: [3],
        descartados: [2, 4]
      }
    },
    {
      titulo: "Resultado óptimo: anuncios en km 12 y km 23 (ganancia 10)",
      explicacionHtml: `
        <p>En <code>i = 1</code>, <code>conviene[1] = Sí</code>: colocamos anuncio en <strong>km 12</strong> (<code>+5</code>) y saltamos a <code>p(1) = 0</code>, terminando.</p>
        <p>Ganancia máxima: <strong><code>5 + 5 = 10</code></strong> en <code>{km 12, km 23}</code> (separados por 11 km ≥ 10 km).</p>
      `,
      linea: [10, 11],
      estado: {
        fase: "Óptimo: {km 12, km 23} = 10",
        tipoFase: "verde",
        p: [0, 0, 0, 1, 2],
        dp: [0, 5, 6, 10, 10],
        conviene: ["–", "Sí", "Sí", "Sí", "No"],
        sitioActivo: null,
        punteroJ: null,
        compatibleDestacado: null,
        elegidos: [1, 3],
        descartados: [2, 4]
      }
    }
  ];
}

function renderizarAutopistaSvg(estado) {
  const xInicio = 42;
  const xFin = 562;
  const ancho = xFin - xInicio;
  const escalaX = (km) => xInicio + (km / 30) * ancho;
  const yCarretera = 112;

  const setElegidos = new Set(estado.elegidos);
  const setDescartados = new Set(estado.descartados);

  // Franja de exclusion (x_i - 10, x_i] cuando hay sitio activo
  let franjaExclusion = "";
  if (estado.sitioActivo !== null) {
    const sitio = SITIOS[estado.sitioActivo - 1];
    const kmIzq = Math.max(0, sitio.km - SEPARACION_MIN);
    const xIzq = escalaX(kmIzq);
    const xDer = escalaX(sitio.km);
    franjaExclusion = `
      <rect x="${xIzq}" y="22" width="${xDer - xIzq}" height="${yCarretera - 22}" rx="6"
            fill="var(--color-peligro-fondo)" stroke="var(--color-peligro)" stroke-width="1.4" stroke-dasharray="5 3" />
      <text x="${(xIzq + xDer) / 2}" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--color-peligro)">
        Exclusión (${sitio.km - SEPARACION_MIN}, ${sitio.km}] km
      </text>
    `;
  }

  // Marcas de kilometraje 0..30 cada 5 km
  let marcasKm = "";
  for (let km = 0; km <= 30; km += 5) {
    const x = escalaX(km);
    marcasKm += `
      <line x1="${x}" y1="${yCarretera - 5}" x2="${x}" y2="${yCarretera + 6}" stroke="var(--svg-arista)" stroke-width="1.5" />
      <text x="${x}" y="${yCarretera + 21}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--texto-tenue)">${km} km</text>
    `;
  }

  // Postes y anuncios
  let postes = "";
  SITIOS.forEach((sitio) => {
    const x = escalaX(sitio.km);
    const esActivo = estado.sitioActivo === sitio.id;
    const esCompatible = estado.compatibleDestacado === sitio.id;
    const esElegido = setElegidos.has(sitio.id);
    const esDescartado = setDescartados.has(sitio.id);

    let relleno = "var(--svg-nodo-fondo)";
    let borde = "var(--svg-nodo-borde)";
    let opacidad = 1;

    if (esElegido) {
      relleno = "var(--color-normal-fondo)";
      borde = "var(--color-normal)";
    } else if (esActivo) {
      relleno = "var(--color-ambar-fondo)";
      borde = "var(--color-ambar)";
    } else if (esCompatible) {
      relleno = "var(--color-primario-fondo)";
      borde = "var(--color-primario)";
    } else if (esDescartado) {
      opacidad = 0.45;
    }

    const etiquetaExtra = esCompatible
      ? `<text x="${x}" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--color-primario-texto)">p(i)=${sitio.id}</text>`
      : esActivo
        ? `<text x="${x}" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--color-ambar-texto)">i=${sitio.id}</text>`
        : "";

    postes += `
      <g opacity="${opacidad}">
        <line x1="${x}" y1="86" x2="${x}" y2="${yCarretera}" stroke="${borde}" stroke-width="2.6" />
        <rect x="${x - 26}" y="48" width="52" height="38" rx="6" fill="${relleno}" stroke="${borde}" stroke-width="2.2" />
        <text x="${x}" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-texto)">km ${sitio.km}</text>
        <text x="${x}" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--texto-secundario)">r=${sitio.ganancia}</text>
        <circle cx="${x}" cy="${yCarretera}" r="4.2" fill="${borde}" />
        ${etiquetaExtra}
      </g>
    `;
  });

  return `
    <svg class="diagrama-svg" viewBox="0 0 604 162" role="img" aria-label="Autopista proporcional de 0 a 30 km con 4 sitios de anuncios">
      ${franjaExclusion}
      <line x1="${xInicio}" y1="${yCarretera}" x2="${xFin}" y2="${yCarretera}" stroke="var(--svg-nodo-borde)" stroke-width="4" stroke-linecap="round" />
      ${marcasKm}
      ${postes}
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT3E7();

  function renderizarEstado(estado) {
    const setElegidos = new Set(estado.elegidos);
    const setDescartados = new Set(estado.descartados);

    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const claseColumna = (idx) => {
      if (setElegidos.has(idx)) return "celda-optima";
      if (estado.sitioActivo === idx) return "celda-calculada";
      if (estado.compatibleDestacado === idx && idx > 0) return "celda-consultada";
      if (setDescartados.has(idx)) return "celda-saltada";
      return "";
    };

    const indices = [0, 1, 2, 3, 4];

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Autopista (0–30 km) — Anuncios Espectaculares</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica">Separación mínima: ≥ 10 km</span>
              ${
                estado.punteroJ !== null
                  ? `<span class="pildora-metrica pildora-metrica--ambar">Puntero j = ${estado.punteroJ}</span>`
                  : ""
              }
              <span class="pildora-metrica pildora-metrica--verde">
                Elegidos: ${
                  estado.elegidos.length > 0
                    ? `{${estado.elegidos.map((id) => `km ${SITIOS[id - 1].km}`).join(", ")}}`
                    : "∅"
                }
              </span>
            </div>
          </div>

          <div class="svg-caja">
            <div class="subtitulo-bloque">Escala proporcional de autopista y ventana de exclusión (x<sub>i</sub> − 10, x<sub>i</sub>]</div>
            ${renderizarAutopistaSvg(estado)}
          </div>

          <div class="tabla-dp-contenedor">
            <div class="subtitulo-bloque">Tabla sincronizada: sitios, último compatible p(i) y tabla DP[i]</div>
            <table class="tabla-dp">
              <thead>
                <tr>
                  <th class="encabezado-fila">i</th>
                  ${indices.map((i) => `<th>${i}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th class="encabezado-fila">km x<sub>i</sub></th>
                  ${indices.map((i) => `<td class="${claseColumna(i)}">${i === 0 ? "–" : SITIOS[i - 1].km}</td>`).join("")}
                </tr>
                <tr>
                  <th class="encabezado-fila">Ganancia r<sub>i</sub></th>
                  ${indices.map((i) => `<td class="${claseColumna(i)}">${i === 0 ? "–" : SITIOS[i - 1].ganancia}</td>`).join("")}
                </tr>
                <tr>
                  <th class="encabezado-fila">p(i)</th>
                  ${indices.map((i) => `<td class="${claseColumna(i)}">${estado.p[i] === null ? "·" : estado.p[i]}</td>`).join("")}
                </tr>
                <tr>
                  <th class="encabezado-fila">DP[i]</th>
                  ${indices.map((i) => `<td class="${claseColumna(i)}">${estado.dp[i] === null ? "·" : estado.dp[i]}</td>`).join("")}
                </tr>
                <tr>
                  <th class="encabezado-fila">¿Conviene?</th>
                  ${indices.map((i) => `<td class="${claseColumna(i)}">${estado.conviene[i] === null ? "·" : estado.conviene[i]}</td>`).join("")}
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

export const configuracionT3E7 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT3E7
};
