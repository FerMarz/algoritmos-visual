// ==========================================================================
// T6-E2.js — El problema del escape en malla (vertex splitting + Ford-Fulkerson)
//            Escenario 1: m = 5 rodeado (|f*| = 4 < 5 -> NO)
//            Escenario 2: m = 4 con (1,2) libre (|f*| = 4 = m -> SI)
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const LINEAS_PSEUDOCODIGO = [
  "// Filtro temprano por Principio del Palomar en O(1)",
  "si n ≥ 2 y m > 4n - 4 retornar NO",
  "// Construir red desdoblada G' = (V', E') con capacidades c = 1",
  "por cada celda v: crear arista interna (v_in → v_out) con c = 1",
  "por cada par vecino u, v: agregar (u_out → v_in) y (v_out → u_in)",
  "conectar s → v_in (m arranques) y v_out → t (4n - 4 celdas frontera)",
  "// Ford-Fulkerson (a lo sumo m ≤ 4n - 4 iteraciones BFS en O(n^2))",
  "f ← 0; mientras exista camino aumentante P = BFS(G'_f, s, t) hacer",
  "    aumentar f en 1 a lo largo de P  // |f| sube en 1",
  "si |f| == m entonces contraer pares (v_in, v_out) y retornar SI si no NO"
];

export function generarPasosSinEscapeT6E2() {
  const arranques = ["2,2", "1,2", "2,3", "3,2", "2,1"];
  return [
    {
      titulo: "1. Filtro temprano de frontera (O(1)): m = 5 ≤ 8",
      explicacionHtml: `
        <p>En la malla <code>3 × 3</code>, la frontera tiene exactamente <code>4n − 4 = 8</code> celdas de salida y <code>(2,2)</code> es la única celda interior.</p>
        <p>Como <code>m = 5 ≤ 8</code>, el filtro del Principio del Palomar no descarta de inmediato: construimos la red <code>G'</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        escenario: "sin_escape",
        m: 5,
        arranques,
        iteracion: 0,
        flujo: 0,
        veredicto: "Pendiente",
        internas: { "2,2": 0, "1,2": 0, "2,3": 0, "3,2": 0, "2,1": 0 },
        internaActiva: null,
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [],
        mostrarClaves: false,
        fase: "Filtro O(1): 5 ≤ 8",
        tipoFase: "primario"
      }
    },
    {
      titulo: "2. Construcción de G' (vertex splitting v_in → v_out)",
      explicacionHtml: `
        <p>Para prohibir que dos trayectorias compartan celda, dividimos cada vértice <code>v</code> en <code>v<sub>in</sub> → v<sub>out</sub></code> con capacidad <strong><code>1</code></strong>.</p>
        <p>Conectamos <code>s → v<sub>in</sub></code> en los <code>5</code> arranques, <code>u<sub>out</sub> → v<sub>in</sub></code> entre vecinos y <code>v<sub>out</sub> → t</code> en las <code>8</code> celdas de frontera.</p>
      `,
      linea: [3, 4, 5, 6],
      estado: {
        escenario: "sin_escape",
        m: 5,
        arranques,
        iteracion: 0,
        flujo: 0,
        veredicto: "Pendiente",
        internas: { "2,2": 0, "1,2": 0, "2,3": 0, "3,2": 0, "2,1": 0 },
        internaActiva: null,
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [],
        mostrarClaves: false,
        fase: "Red G' construida (c = 1)",
        tipoFase: "primario"
      }
    },
    {
      titulo: "3. Iteración 1 FF (|f| = 1): escapa (1, 2)",
      explicacionHtml: `
        <p>BFS encuentra <code>s → (1,2)<sub>in</sub> → (1,2)<sub>out</sub> → t</code>: la celda norte <code>(1,2)</code> ya está en la frontera y satura su propia arista interna a <strong><code>1/1</code></strong>.</p>
      `,
      linea: [7, 8, 9],
      estado: {
        escenario: "sin_escape",
        m: 5,
        arranques,
        iteracion: 1,
        flujo: 1,
        veredicto: "Pendiente (1/5)",
        internas: { "2,2": 0, "1,2": 1, "2,3": 0, "3,2": 0, "2,1": 0 },
        internaActiva: "1,2",
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [{ desde: "1,2", dir: "N" }],
        mostrarClaves: false,
        fase: "Iter. 1: (1,2) satura 1/1",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "4. Iteración 2 FF (|f| = 2): escapa (2, 3)",
      explicacionHtml: `
        <p>BFS encuentra <code>s → (2,3)<sub>in</sub> → (2,3)<sub>out</sub> → t</code>, saturando la arista interna de la celda este <code>(2,3)</code> a <strong><code>1/1</code></strong>.</p>
      `,
      linea: [8, 9],
      estado: {
        escenario: "sin_escape",
        m: 5,
        arranques,
        iteracion: 2,
        flujo: 2,
        veredicto: "Pendiente (2/5)",
        internas: { "2,2": 0, "1,2": 1, "2,3": 1, "3,2": 0, "2,1": 0 },
        internaActiva: "2,3",
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [
          { desde: "1,2", dir: "N" },
          { desde: "2,3", dir: "E" }
        ],
        mostrarClaves: false,
        fase: "Iter. 2: (2,3) satura 1/1",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "5. Iteración 3 FF (|f| = 3): escapa (3, 2)",
      explicacionHtml: `
        <p>BFS encuentra <code>s → (3,2)<sub>in</sub> → (3,2)<sub>out</sub> → t</code>, saturando la arista interna de la celda sur <code>(3,2)</code> a <strong><code>1/1</code></strong>.</p>
      `,
      linea: [8, 9],
      estado: {
        escenario: "sin_escape",
        m: 5,
        arranques,
        iteracion: 3,
        flujo: 3,
        veredicto: "Pendiente (3/5)",
        internas: { "2,2": 0, "1,2": 1, "2,3": 1, "3,2": 1, "2,1": 0 },
        internaActiva: "3,2",
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [
          { desde: "1,2", dir: "N" },
          { desde: "2,3", dir: "E" },
          { desde: "3,2", dir: "S" }
        ],
        mostrarClaves: false,
        fase: "Iter. 3: (3,2) satura 1/1",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "6. Iteración 4 FF (|f| = 4): escapa (2, 1)",
      explicacionHtml: `
        <p>BFS encuentra <code>s → (2,1)<sub>in</sub> → (2,1)<sub>out</sub> → t</code>, saturando la arista interna de la celda oeste <code>(2,1)</code> a <strong><code>1/1</code></strong>.</p>
        <p>Ahora los 4 vecinos ortogonales de <code>(2,2)</code> tienen su paso interno <code>v<sub>in</sub> → v<sub>out</sub></code> saturado.</p>
      `,
      linea: [8, 9],
      estado: {
        escenario: "sin_escape",
        m: 5,
        arranques,
        iteracion: 4,
        flujo: 4,
        veredicto: "Pendiente (4/5)",
        internas: { "2,2": 0, "1,2": 1, "2,3": 1, "3,2": 1, "2,1": 1 },
        internaActiva: "2,1",
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [
          { desde: "1,2", dir: "N" },
          { desde: "2,3", dir: "E" },
          { desde: "3,2", dir: "S" },
          { desde: "2,1", dir: "O" }
        ],
        mostrarClaves: false,
        fase: "Iter. 4: 4 vecinos en 1/1",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "7. Iteración 5 FF — Bloqueo y corte mínimo: |f*| = 4 < 5 ⇒ NO",
      explicacionHtml: `
        <p>BFS desde <code>s</code> avanza por <code>s → (2,2)<sub>in</sub> → (2,2)<sub>out</sub></code> y alcanza los cuatro subnodos <code>(1,2)<sub>in</sub>, (2,3)<sub>in</sub>, (3,2)<sub>in</sub>, (2,1)<sub>in</sub></code>.</p>
        <p>Sin embargo, sus 4 aristas internas <code>v<sub>in</sub> → v<sub>out</sub></code> están saturadas (<code>1/1</code>, en rojo) y sus aristas inversas solo regresan a <code>s</code>. El corte mínimo tiene capacidad <strong><code>4 &lt; 5</code></strong> ⇒ <strong>NO existe estrategia de escape</strong>.</p>
      `,
      linea: [8, 10],
      estado: {
        escenario: "sin_escape",
        m: 5,
        arranques,
        iteracion: 5,
        flujo: 4,
        veredicto: "NO: |f*| = 4 < 5",
        internas: { "2,2": 0, "1,2": 1, "2,3": 1, "3,2": 1, "2,1": 1 },
        internaActiva: null,
        corteMinimo: true,
        escapeCentroNorte: false,
        rutasMalla: [
          { desde: "1,2", dir: "N" },
          { desde: "2,3", dir: "E" },
          { desde: "3,2", dir: "S" },
          { desde: "2,1", dir: "O" }
        ],
        mostrarClaves: true,
        fase: "Bloqueado: corte mín. = 4 < 5",
        tipoFase: "rojo"
      }
    }
  ];
}

export function generarPasosConEscapeT6E2() {
  const arranques = ["2,2", "2,3", "3,2", "2,1"];
  return [
    {
      titulo: "1. Filtro temprano de frontera: m = 4 ≤ 8 y (1, 2) libre",
      explicacionHtml: `
        <p>Ahora hay <code>m = 4</code> arranques en <code>(2,2), (2,3), (3,2), (2,1)</code>, dejando libre la celda fronteriza norte <strong><code>(1, 2)</code></strong>.</p>
        <p>Como <code>m = 4 ≤ 8</code>, construimos la red desdoblada <code>G'</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        escenario: "con_escape",
        m: 4,
        arranques,
        iteracion: 0,
        flujo: 0,
        veredicto: "Pendiente",
        internas: { "2,2": 0, "1,2": 0, "2,3": 0, "3,2": 0, "2,1": 0 },
        internaActiva: null,
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [],
        mostrarClaves: false,
        fase: "Filtro O(1): 4 ≤ 8",
        tipoFase: "primario"
      }
    },
    {
      titulo: "2. Construcción de G' (4 aristas desde s, todas las internas en 0/1)",
      explicacionHtml: `
        <p>Cada celda se desdobla en <code>v<sub>in</sub> → v<sub>out</sub></code> (<code>0/1</code>). Observa que <code>(1, 2)</code> no tiene flecha desde <code>s</code>, pero sí mantiene su salida <code>(1,2)<sub>out</sub> → t</code>.</p>
      `,
      linea: [3, 4, 5, 6],
      estado: {
        escenario: "con_escape",
        m: 4,
        arranques,
        iteracion: 0,
        flujo: 0,
        veredicto: "Pendiente",
        internas: { "2,2": 0, "1,2": 0, "2,3": 0, "3,2": 0, "2,1": 0 },
        internaActiva: null,
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [],
        mostrarClaves: false,
        fase: "Red G' construida (c = 1)",
        tipoFase: "primario"
      }
    },
    {
      titulo: "3. Iteración 1 FF (|f| = 1): escapa (2, 3)",
      explicacionHtml: `
        <p>BFS envía 1 unidad por <code>s → (2,3)<sub>in</sub> → (2,3)<sub>out</sub> → t</code>.</p>
      `,
      linea: [7, 8, 9],
      estado: {
        escenario: "con_escape",
        m: 4,
        arranques,
        iteracion: 1,
        flujo: 1,
        veredicto: "Pendiente (1/4)",
        internas: { "2,2": 0, "1,2": 0, "2,3": 1, "3,2": 0, "2,1": 0 },
        internaActiva: "2,3",
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [{ desde: "2,3", dir: "E" }],
        mostrarClaves: false,
        fase: "Iter. 1: (2,3) escapa",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "4. Iteración 2 FF (|f| = 2): escapa (3, 2)",
      explicacionHtml: `
        <p>BFS envía 1 unidad por <code>s → (3,2)<sub>in</sub> → (3,2)<sub>out</sub> → t</code>.</p>
      `,
      linea: [8, 9],
      estado: {
        escenario: "con_escape",
        m: 4,
        arranques,
        iteracion: 2,
        flujo: 2,
        veredicto: "Pendiente (2/4)",
        internas: { "2,2": 0, "1,2": 0, "2,3": 1, "3,2": 1, "2,1": 0 },
        internaActiva: "3,2",
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [
          { desde: "2,3", dir: "E" },
          { desde: "3,2", dir: "S" }
        ],
        mostrarClaves: false,
        fase: "Iter. 2: (3,2) escapa",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "5. Iteración 3 FF (|f| = 3): escapa (2, 1)",
      explicacionHtml: `
        <p>BFS envía 1 unidad por <code>s → (2,1)<sub>in</sub> → (2,1)<sub>out</sub> → t</code>.</p>
        <p>Queda solo el arranque interior <code>(2, 2)</code>, y su salida norte <code>(1, 2)</code> sigue libre (<code>0/1</code>).</p>
      `,
      linea: [8, 9],
      estado: {
        escenario: "con_escape",
        m: 4,
        arranques,
        iteracion: 3,
        flujo: 3,
        veredicto: "Pendiente (3/4)",
        internas: { "2,2": 0, "1,2": 0, "2,3": 1, "3,2": 1, "2,1": 1 },
        internaActiva: "2,1",
        corteMinimo: false,
        escapeCentroNorte: false,
        rutasMalla: [
          { desde: "2,3", dir: "E" },
          { desde: "3,2", dir: "S" },
          { desde: "2,1", dir: "O" }
        ],
        mostrarClaves: false,
        fase: "Iter. 3: (2,1) escapa",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "6. Iteración 4 FF (|f| = 4): ¡(2, 2) escapa a través de (1, 2)!",
      explicacionHtml: `
        <p>Desde <code>(2,2)<sub>out</sub></code>, los vecinos <code>(2,3), (3,2), (2,1)</code> están bloqueados en <code>1/1</code>, pero <code>(1,2)<sub>in</sub> → (1,2)<sub>out</sub></code> está libre (<code>0/1</code>).</p>
        <p>BFS encuentra <strong><code>s → (2,2)<sub>in</sub> → (2,2)<sub>out</sub> → (1,2)<sub>in</sub> → (1,2)<sub>out</sub> → t</code></strong>, logrando <strong><code>|f*| = 4 = m</code></strong>.</p>
      `,
      linea: [8, 9],
      estado: {
        escenario: "con_escape",
        m: 4,
        arranques,
        iteracion: 4,
        flujo: 4,
        veredicto: "SÍ: |f*| = 4 = m",
        internas: { "2,2": 1, "1,2": 1, "2,3": 1, "3,2": 1, "2,1": 1 },
        internaActiva: "1,2",
        corteMinimo: false,
        escapeCentroNorte: true,
        rutasMalla: [
          { desde: "2,2", hacia: "1,2", dir: "N" },
          { desde: "2,3", dir: "E" },
          { desde: "3,2", dir: "S" },
          { desde: "2,1", dir: "O" }
        ],
        mostrarClaves: false,
        fase: "Iter. 4: (2,2) → (1,2) → t",
        tipoFase: "verde"
      }
    },
    {
      titulo: "7. Contracción de (v_in, v_out) y veredicto: SÍ hay escape",
      explicacionHtml: `
        <p>Por el <strong>Teorema de Integralidad</strong>, el flujo unitario se descompone en 4 caminos ajenos por vértices. Al contraer cada par <code>(v<sub>in</sub>, v<sub>out</sub>)</code> en <code>v</code> obtenemos las 4 trayectorias válidas:</p>
        <p><code>(2,2) → (1,2)</code>, <code>(2,3)</code>, <code>(3,2)</code> y <code>(2,1)</code>, llegando a 4 celdas distintas de la frontera.</p>
      `,
      linea: 10,
      estado: {
        escenario: "con_escape",
        m: 4,
        arranques,
        iteracion: 4,
        flujo: 4,
        veredicto: "SÍ: |f*| = 4 = m",
        internas: { "2,2": 1, "1,2": 1, "2,3": 1, "3,2": 1, "2,1": 1 },
        internaActiva: null,
        corteMinimo: false,
        escapeCentroNorte: true,
        rutasMalla: [
          { desde: "2,2", hacia: "1,2", dir: "N" },
          { desde: "2,3", dir: "E" },
          { desde: "3,2", dir: "S" },
          { desde: "2,1", dir: "O" }
        ],
        mostrarClaves: true,
        fase: "Veredicto: SÍ (4 rutas ajenas)",
        tipoFase: "verde"
      }
    }
  ];
}

function renderizarMalla3x3Svg(estado) {
  const coords = [58, 138, 218];
  const setArr = new Set(estado.arranques);
  const posDe = (clave) => {
    const [r, c] = clave.split(",").map(Number);
    return { x: coords[c - 1], y: coords[r - 1] };
  };

  // Aristas base de la malla 3x3
  let lineas = "";
  for (let i = 0; i < 3; i += 1) {
    lineas += `<line x1="${coords[0]}" y1="${coords[i]}" x2="${coords[2]}" y2="${coords[i]}" stroke="var(--svg-arista)" stroke-width="2" />`;
    lineas += `<line x1="${coords[i]}" y1="${coords[0]}" x2="${coords[i]}" y2="${coords[2]}" stroke="var(--svg-arista)" stroke-width="2" />`;
  }

  // Trayectorias de escape activas
  let rutasSvg = "";
  estado.rutasMalla.forEach((ruta) => {
    const p = posDe(ruta.desde);
    if (ruta.hacia) {
      const q = posDe(ruta.hacia);
      rutasSvg += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="var(--color-normal)" stroke-width="4" stroke-linecap="round" />`;
      rutasSvg += `<line x1="${q.x}" y1="${q.y - 16}" x2="${q.x}" y2="${q.y - 38}" stroke="var(--color-normal)" stroke-width="3.2" marker-end="url(#malla-fl-ok)" />`;
    } else {
      const delta =
        ruta.dir === "N" ? [0, -38, 0, -16]
          : ruta.dir === "S" ? [0, 38, 0, 16]
            : ruta.dir === "E" ? [38, 0, 16, 0]
              : [-38, 0, -16, 0];
      rutasSvg += `<line x1="${p.x + delta[2]}" y1="${p.y + delta[3]}" x2="${p.x + delta[0]}" y2="${p.y + delta[1]}" stroke="var(--color-normal)" stroke-width="3.2" marker-end="url(#malla-fl-ok)" />`;
    }
  });

  // Nodos de la malla 3x3
  let nodosSvg = "";
  for (let r = 1; r <= 3; r += 1) {
    for (let c = 1; c <= 3; c += 1) {
      const clave = `${r},${c}`;
      const cx = coords[c - 1];
      const cy = coords[r - 1];
      const esCentro = clave === "2,2";
      const esArranque = setArr.has(clave);
      const sat = estado.internas[clave] === 1;
      const bloqueadoCentro = esCentro && estado.corteMinimo;
      const corteVecino = !esCentro && estado.corteMinimo && sat;

      let relleno = esArranque ? "var(--color-primario-fondo)" : "var(--svg-nodo-fondo)";
      let borde = esArranque ? "var(--color-primario)" : "var(--svg-nodo-borde)";
      let grosor = esArranque ? 2.8 : 1.8;

      if (bloqueadoCentro || corteVecino) {
        relleno = "var(--color-peligro-fondo)";
        borde = "var(--color-peligro)";
        grosor = 3;
      } else if (sat) {
        relleno = "var(--color-normal-fondo)";
        borde = "var(--color-normal)";
        grosor = 2.8;
      }

      nodosSvg += `
        <g>
          <circle cx="${cx}" cy="${cy}" r="18" fill="${relleno}" stroke="${borde}" stroke-width="${grosor}" />
          <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--svg-texto)">(${r},${c})</text>
          ${esArranque ? `<text x="${cx}" y="${cy + 29}" text-anchor="middle" font-size="8.2" font-weight="800" fill="var(--color-primario-texto)">s→</text>` : ""}
          ${sat ? `<text x="${cx + 19}" y="${cy - 12}" text-anchor="middle" font-size="8.2" font-weight="800" fill="${corteVecino ? "var(--color-peligro)" : "var(--color-normal)"}">1/1</text>` : ""}
        </g>
      `;
    }
  }

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 276 276" role="img" aria-label="Malla 3x3 del problema del escape">
      <defs>
        <marker id="malla-fl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-normal)" />
        </marker>
      </defs>
      <rect x="26" y="26" width="224" height="224" rx="14" fill="none" stroke="var(--color-primario-borde)" stroke-width="1.4" stroke-dasharray="5 4" />
      <text x="138" y="16" text-anchor="middle" font-size="9" font-weight="800" fill="var(--texto-tenue)">Anillo frontera (8 salidas → t)</text>
      ${lineas}
      ${rutasSvg}
      ${nodosSvg}
    </svg>
  `;
}

function renderizarZoomSplittingSvg(estado) {
  const setArr = new Set(estado.arranques);

  // Definicion geometrica limpia de las 5 celdas desdobladas (cruz central)
  const celdas = [
    {
      clave: "2,2",
      titulo: "c=(2,2) interior",
      caja: [152, 118, 126, 54],
      inPt: [180, 148],
      outPt: [250, 148],
      frontera: false,
      sPos: [148, 134],
      tPos: null
    },
    {
      clave: "1,2",
      titulo: "N=(1,2) frontera",
      caja: [152, 14, 126, 54],
      inPt: [180, 44],
      outPt: [250, 44],
      frontera: true,
      sPos: [148, 30],
      tPos: [298, 44]
    },
    {
      clave: "3,2",
      titulo: "S=(3,2) frontera",
      caja: [152, 222, 126, 54],
      inPt: [180, 252],
      outPt: [250, 252],
      frontera: true,
      sPos: [148, 238],
      tPos: [298, 252]
    },
    {
      clave: "2,1",
      titulo: "O=(2,1)",
      caja: [24, 90, 74, 110],
      inPt: [61, 122],
      outPt: [61, 178],
      frontera: true,
      sPos: [22, 110],
      tPos: [61, 218]
    },
    {
      clave: "2,3",
      titulo: "E=(2,3)",
      caja: [332, 90, 74, 110],
      inPt: [369, 122],
      outPt: [369, 178],
      frontera: true,
      sPos: [408, 110],
      tPos: [369, 218]
    }
  ];

  // 4 conexiones de adyacencia desde c_out=(250,148) hacia cada vecino_in
  const adyacencias = [
    { destino: "1,2", d: "M 244 134 Q 214 96 188 58", esEscape: estado.escapeCentroNorte },
    { destino: "2,3", d: "M 264 142 Q 308 128 353 123", esEscape: false },
    { destino: "3,2", d: "M 244 162 Q 214 200 188 238", esEscape: false },
    { destino: "2,1", d: "M 239 136 Q 152 82 77 116", esEscape: false }
  ];

  const adySvg = adyacencias
    .map((a) => {
      const color = a.esEscape
        ? "var(--color-normal)"
        : estado.corteMinimo
          ? "var(--color-ambar)"
          : "var(--svg-arista)";
      const grosor = a.esEscape || estado.corteMinimo ? 2.6 : 1.5;
      const marker = a.esEscape ? "ok" : estado.corteMinimo ? "amb" : "def";
      return `<path d="${a.d}" fill="none" stroke="${color}" stroke-width="${grosor}" marker-end="url(#vs-fl-${marker})" />`;
    })
    .join("");

  const celdasSvg = celdas
    .map((cel) => {
      const f = estado.internas[cel.clave] || 0;
      const esArr = setArr.has(cel.clave);
      const esCorte = estado.corteMinimo && cel.frontera && f === 1;
      const esActiva = estado.internaActiva === cel.clave;
      const esCentroAtrapado = estado.corteMinimo && cel.clave === "2,2";

      const colorArista = esCorte
        ? "var(--color-peligro)"
        : f === 1
          ? "var(--color-normal)"
          : esCentroAtrapado
            ? "var(--color-ambar)"
            : "var(--svg-arista)";
      const markerInt = esCorte ? "red" : f === 1 ? "ok" : esCentroAtrapado ? "amb" : "def";

      const [bx, by, bw, bh] = cel.caja;
      const [ix, iy] = cel.inPt;
      const [ox, oy] = cel.outPt;
      const vertical = ix === ox;
      const sx = vertical ? ix : ix + 15;
      const sy = vertical ? iy + 15 : iy;
      const ex = vertical ? ox : ox - 18;
      const ey = vertical ? oy - 18 : oy;
      const mx = (ix + ox) / 2;
      const my = (iy + oy) / 2;

      const bordeCaja = esCorte
        ? "var(--color-peligro)"
        : esActiva
          ? "var(--color-ambar)"
          : "var(--borde-fuerte)";

      const entradaS = esArr
        ? `<text x="${cel.sPos[0]}" y="${cel.sPos[1]}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--color-primario-texto)">s→</text>`
        : "";
      const salidaT = cel.tPos
        ? `<text x="${cel.tPos[0]}" y="${cel.tPos[1] + 3}" text-anchor="middle" font-size="9" font-weight="800" fill="${f === 1 && !esCorte ? "var(--color-normal)" : "var(--texto-tenue)"}">→t</text>`
        : "";

      return `
        <g>
          <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="9"
                fill="var(--fondo-superficie-alt)" stroke="${bordeCaja}" stroke-width="${esCorte || esActiva ? 2 : 1.3}" stroke-dasharray="4 3" />
          <text x="${bx + bw / 2}" y="${by + 11.5}" text-anchor="middle" font-size="8.6" font-weight="800" fill="var(--texto-tenue)">${cel.titulo}</text>
          ${entradaS}
          ${salidaT}
          <line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${colorArista}" stroke-width="${f === 1 ? 3 : 2.1}" marker-end="url(#vs-fl-${markerInt})" />
          <rect x="${mx - 12}" y="${my - 8}" width="24" height="15" rx="4" fill="var(--fondo-superficie)" stroke="${colorArista}" stroke-width="1" />
          <text x="${mx}" y="${my + 3}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${colorArista}">${f}/1</text>

          <circle cx="${ix}" cy="${iy}" r="14" fill="${esCorte || esCentroAtrapado ? "var(--color-ambar-fondo)" : "var(--svg-nodo-fondo)"}" stroke="${esCorte || esCentroAtrapado ? "var(--color-ambar)" : "var(--svg-nodo-borde)"}" stroke-width="1.8" />
          <text x="${ix}" y="${iy + 3.2}" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--svg-texto)">in</text>

          <circle cx="${ox}" cy="${oy}" r="14" fill="${f === 1 && !esCorte ? "var(--color-normal-fondo)" : "var(--svg-nodo-fondo)"}" stroke="${esCorte ? "var(--color-peligro)" : f === 1 ? "var(--color-normal)" : "var(--svg-nodo-borde)"}" stroke-width="1.8" />
          <text x="${ox}" y="${oy + 3.2}" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--svg-texto)">out</text>
        </g>
      `;
    })
    .join("");

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 430 288" role="img" aria-label="Zoom de desdoblamiento de vértices v_in hacia v_out en la cruz central">
      <defs>
        <marker id="vs-fl-def" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-arista)" /></marker>
        <marker id="vs-fl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-normal)" /></marker>
        <marker id="vs-fl-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-ambar)" /></marker>
        <marker id="vs-fl-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-peligro)" /></marker>
      </defs>
      ${celdasSvg}
      ${adySvg}
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  let escenarioActivo = "sin_escape";

  lienzo.innerHTML = `
    <div class="panel__cabecera">
      <h2 class="panel__titulo">Problema del Escape en Malla 3 × 3 (Vertex Splitting)</h2>
      <span class="pildora-fase" data-rol="badge-fase">Sin escape</span>
    </div>
    <div class="tabs-escenario" role="tablist" aria-label="Selector de escenario de escape">
      <button type="button" class="tab-escenario activo" data-escenario="sin_escape" role="tab" aria-selected="true">
        Escenario 1: Sin escape (m = 5, centro rodeado)
      </button>
      <button type="button" class="tab-escenario" data-escenario="con_escape" role="tab" aria-selected="false">
        Escenario 2: Con escape (m = 4, salida (1,2) libre)
      </button>
    </div>
    <div class="lienzo-cuerpo" data-rol="cuerpo-t6e2"></div>
  `;

  const badgeFase = lienzo.querySelector('[data-rol="badge-fase"]');
  const cuerpo = lienzo.querySelector('[data-rol="cuerpo-t6e2"]');
  const botonesTab = Array.from(lienzo.querySelectorAll(".tab-escenario[data-escenario]"));

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : estado.tipoFase === "rojo"
            ? "pildora-fase pildora-fase--rojo"
            : "pildora-fase";

    badgeFase.className = claseFase;
    badgeFase.textContent = estado.fase;

    const claseVeredicto = estado.veredicto.startsWith("SÍ")
      ? "pildora-metrica pildora-metrica--verde"
      : estado.veredicto.startsWith("NO")
        ? "pildora-metrica pildora-metrica--rojo"
        : "pildora-metrica";

    const notaClavesHtml = estado.mostrarClaves
      ? `
        <div class="nota-flujo">
          <strong>Dos claves de examen:</strong>
          (1) <em>Vertex splitting</em> (<code>v<sub>in</sub> → v<sub>out</sub></code> con <code>c = 1</code>) traduce «ajenas por vértices» a capacidad de arista.
          (2) La cota es <strong>O(<var>m</var>·<var>n</var>²) ⊆ O(<var>n</var>³)</strong> (no O(<var>n</var>⁶)): toda capacidad es <code>1</code>, <code>|V'| = 2n² + 2 = O(n²)</code>, <code>|E'| = O(n²)</code> y hay a lo sumo <code>m ≤ 4n − 4 = O(n)</code> aumentos.
        </div>
      `
      : "";

    cuerpo.innerHTML = `
      <div class="lienzo-pila">
        <div class="lienzo-cabecera-meta">
          <div class="grupo-metricas">
            <span class="pildora-metrica">Filtro frontera: m = ${estado.m} ≤ 4n−4 = 8</span>
            <span class="pildora-metrica pildora-metrica--ambar">Flujo |f| = ${estado.flujo} / ${estado.m}</span>
            <span class="pildora-metrica">Iteración FF: ${estado.iteracion}</span>
            <span class="${claseVeredicto}">${estado.veredicto}</span>
          </div>
        </div>

        <div class="rejilla-escape-dual">
          <div class="svg-caja">
            <div class="subtitulo-bloque">Malla 3 × 3 (s→ = arranques · flechas verdes = escapes)</div>
            ${renderizarMalla3x3Svg(estado)}
          </div>
          <div class="svg-caja">
            <div class="subtitulo-bloque">Zoom Vertex Splitting — Cruz central (v_in → v_out con cap. 1)</div>
            ${renderizarZoomSplittingSvg(estado)}
          </div>
        </div>

        ${notaClavesHtml}
      </div>
    `;
  }

  function montarEscenario(clave) {
    escenarioActivo = clave;
    botonesTab.forEach((btn) => {
      const activo = btn.getAttribute("data-escenario") === clave;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-selected", activo ? "true" : "false");
    });

    const pasos =
      clave === "con_escape"
        ? generarPasosConEscapeT6E2()
        : generarPasosSinEscapeT6E2();

    return crearStepper({
      contenedorControles: controles,
      contenedorExplicacion: explicacion,
      contenedorPseudocodigo: pseudocodigo,
      lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
      pasos,
      alRenderizarEstado: renderizarEstado
    });
  }

  botonesTab.forEach((btn) => {
    btn.addEventListener("click", () => {
      const destino = btn.getAttribute("data-escenario");
      if (destino && destino !== escenarioActivo) {
        montarEscenario(destino);
      }
    });
  });

  return montarEscenario("sin_escape");
}

export const configuracionT6E2 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasosSinEscape: generarPasosSinEscapeT6E2,
  generarPasosConEscape: generarPasosConEscapeT6E2
};
