// ==========================================================================
// T5-E7.js — Consultas de minimo en rango (RMQ)
//            Instancia: x = [5, 2, 7, 3], consulta [2, 4] -> respuesta 2
//            Modo 1: Segment Tree O(n)/O(log n) | Modo 2: Tabla PD O(n^2)/O(1)
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const ARREGLO_X = [5, 2, 7, 3]; // 1-indexado

const NODOS_SEGTREE = [
  { id: "n1", rango: "[1,4]", val: 2, x: 280, y: 34 },
  { id: "n2", rango: "[1,2]", val: 2, x: 145, y: 106 },
  { id: "n3", rango: "[3,4]", val: 3, x: 415, y: 106 },
  { id: "n4", rango: "[1,1]", val: 5, x: 75, y: 180 },
  { id: "n5", rango: "[2,2]", val: 2, x: 215, y: 180 },
  { id: "n6", rango: "[3,3]", val: 7, x: 345, y: 180 },
  { id: "n7", rango: "[4,4]", val: 3, x: 485, y: 180 }
];

const ARISTAS_SEGTREE = [
  { desde: "n1", hasta: "n2" },
  { desde: "n1", hasta: "n3" },
  { desde: "n2", hasta: "n4" },
  { desde: "n2", hasta: "n5" },
  { desde: "n3", hasta: "n6" },
  { desde: "n3", hasta: "n7" }
];

const LINEAS_SEGTREE = [
  "// Construccion bottom-up en O(n) (2n - 1 = 7 nodos)",
  "para cada hoja [k, k] hacer val(hoja) ← x[k]",
  "para cada nodo interno v hacer val(v) ← min(val(v.izq), val(v.der))",
  "// Consulta RMQ(v, [L, R], [i, j]) en O(log n)",
  "si i ≤ L y R ≤ j retornar val(v)  // totalmente contenido",
  "si R < i o L > j retornar +∞  // totalmente fuera",
  "retornar min(RMQ(v.izq, [i,j]), RMQ(v.der, [i,j]))  // parcial"
];

const LINEAS_TABLA_PD = [
  "// Precalculo de tabla triangular M[1..n][1..n] en O(n^2)",
  "para i ← 1 hasta n hacer M[i][i] ← x[i]  // diagonal base",
  "para i ← 1 hasta n hacer",
  "    para j ← i + 1 hasta n hacer",
  "        M[i][j] ← min(M[i][j - 1], x[j])",
  "// Consulta [i, j] en tiempo constante O(1)",
  "retornar M[i][j]"
];

export function generarPasosSegTreeT5E7() {
  return [
    {
      titulo: "Construcción (1/3): llenar hojas del Segment Tree",
      explicacionHtml: `
        <p>Colocamos los 4 valores de <code>x = [5, 2, 7, 3]</code> en las hojas <code>[1,1]</code> a <code>[4,4]</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        modo: "segtree",
        llenos: ["n4", "n5", "n6", "n7"],
        estadosNodo: {},
        visitadosConsulta: [],
        podados: [],
        respuesta: null,
        fase: "Construcción: hojas",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Construcción (2/3): calcular nodos internos [1,2] y [3,4]",
      explicacionHtml: `
        <p>Cada nodo interno guarda el mínimo de sus dos hijos: <code>[1,2] = min(5, 2) = 2</code> y <code>[3,4] = min(7, 3) = 3</code>.</p>
      `,
      linea: 3,
      estado: {
        modo: "segtree",
        llenos: ["n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n2: "parcial", n3: "parcial" },
        visitadosConsulta: [],
        podados: [],
        respuesta: null,
        fase: "Construcción: internos",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Construcción (3/3): raíz [1,4] = 2 (espacio O(n))",
      explicacionHtml: `
        <p>La raíz calcula <code>[1,4] = min(2, 3) = 2</code>. El árbol tiene <code>2n − 1 = 7</code> nodos en total (espacio O(<var>n</var>)).</p>
        <p>Ahora responderemos la consulta <strong><code>RMQ([2, 4])</code></strong>.</p>
      `,
      linea: 3,
      estado: {
        modo: "segtree",
        llenos: ["n1", "n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n1: "contenido" },
        visitadosConsulta: [],
        podados: [],
        respuesta: null,
        fase: "Árbol listo (7 nodos)",
        tipoFase: "verde"
      }
    },
    {
      titulo: "Consulta [2, 4]: raíz [1, 4] tiene traslape parcial",
      explicacionHtml: `
        <p><code>[1, 4]</code> no está contenido en <code>[2, 4]</code> ni fuera: tiene <strong>traslape parcial</strong> (azul), así que descendemos a sus dos hijos <code>[1, 2]</code> y <code>[3, 4]</code>.</p>
      `,
      linea: [4, 7],
      estado: {
        modo: "segtree",
        llenos: ["n1", "n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n1: "parcial" },
        visitadosConsulta: ["n1"],
        podados: [],
        respuesta: null,
        fase: "Consulta [2,4]: raíz parcial",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Consulta [2, 4]: hijo [1, 2] tiene traslape parcial",
      explicacionHtml: `
        <p><code>[1, 2]</code> se traslapa parcialmente con <code>[2, 4]</code> (azul), así que bajamos a sus hojas <code>[1, 1]</code> y <code>[2, 2]</code>.</p>
      `,
      linea: 7,
      estado: {
        modo: "segtree",
        llenos: ["n1", "n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n1: "parcial", n2: "parcial" },
        visitadosConsulta: ["n1", "n2"],
        podados: [],
        respuesta: null,
        fase: "Consulta [2,4]: [1,2] parcial",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Consulta [2, 4]: hoja [1, 1] totalmente fuera → +∞",
      explicacionHtml: `
        <p><code>[1, 1]</code> queda <strong>totalmente fuera</strong> de <code>[2, 4]</code> (<code>R = 1 &lt; 2</code>): devuelve <code>+∞</code> (elemento neutro del mínimo).</p>
      `,
      linea: 6,
      estado: {
        modo: "segtree",
        llenos: ["n1", "n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n1: "parcial", n2: "parcial", n4: "fuera" },
        visitadosConsulta: ["n1", "n2", "n4"],
        podados: [],
        respuesta: null,
        fase: "[1,1] fuera → +∞",
        tipoFase: "rojo"
      }
    },
    {
      titulo: "Consulta [2, 4]: hoja [2, 2] totalmente contenida → 2",
      explicacionHtml: `
        <p><code>[2, 2]</code> está <strong>totalmente contenido</strong> en <code>[2, 4]</code> (ámbar): devuelve <strong><code>2</code></strong>.</p>
        <p>El subárbol <code>[1, 2]</code> regresa <code>min(+∞, 2) = 2</code>.</p>
      `,
      linea: 5,
      estado: {
        modo: "segtree",
        llenos: ["n1", "n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n1: "parcial", n2: "parcial", n4: "fuera", n5: "contenido" },
        visitadosConsulta: ["n1", "n2", "n4", "n5"],
        podados: [],
        respuesta: null,
        fase: "[2,2] contenido → 2",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Consulta [2, 4]: nodo [3, 4] totalmente contenido → 3 (¡sin bajar!)",
      explicacionHtml: `
        <p><code>[3, 4]</code> está <strong>totalmente contenido</strong> en <code>[2, 4]</code> (ámbar): devuelve <strong><code>3</code></strong> de inmediato <strong>sin visitar sus hojas <code>[3,3]</code> y <code>[4,4]</code></strong>.</p>
        <p>Esta poda temprana es la que garantiza el tiempo de consulta <strong>O(log <var>n</var>)</strong>.</p>
      `,
      linea: 5,
      estado: {
        modo: "segtree",
        llenos: ["n1", "n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n1: "parcial", n2: "parcial", n4: "fuera", n5: "contenido", n3: "contenido" },
        visitadosConsulta: ["n1", "n2", "n4", "n5", "n3"],
        podados: ["n6", "n7"],
        respuesta: null,
        fase: "[3,4] contenido → 3 (podado)",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Resultado: min(min(+∞, 2), 3) = 2",
      explicacionHtml: `
        <p>La raíz combina las respuestas de los dos nodos ámbar (<code>[2,2] → 2</code> y <code>[3,4] → 3</code>): <strong><code>min(2, 3) = 2</code></strong>.</p>
        <p>Las hojas <code>[3,3]</code> y <code>[4,4]</code> nunca se visitaron.</p>
      `,
      linea: 7,
      estado: {
        modo: "segtree",
        llenos: ["n1", "n2", "n3", "n4", "n5", "n6", "n7"],
        estadosNodo: { n1: "parcial", n2: "parcial", n4: "fuera", n5: "contenido", n3: "contenido" },
        visitadosConsulta: ["n1", "n2", "n4", "n5", "n3"],
        podados: ["n6", "n7"],
        respuesta: 2,
        fase: "RMQ([2,4]) = 2 en O(log n)",
        tipoFase: "verde"
      }
    }
  ];
}

export function generarPasosTablaPdT5E7() {
  const mBase = [
    [5, null, null, null],
    [null, 2, null, null],
    [null, null, 7, null],
    [null, null, null, 3]
  ];
  const mLen2 = [
    [5, 2, null, null],
    [null, 2, 2, null],
    [null, null, 7, 3],
    [null, null, null, 3]
  ];
  const mLen3 = [
    [5, 2, 2, null],
    [null, 2, 2, 2],
    [null, null, 7, 3],
    [null, null, null, 3]
  ];
  const mFull = [
    [5, 2, 2, 2],
    [null, 2, 2, 2],
    [null, null, 7, 3],
    [null, null, null, 3]
  ];

  return [
    {
      titulo: "Tabla PD (1/4): diagonal base M[i][i] = x[i]",
      explicacionHtml: `
        <p>Inicializamos la diagonal principal con cada elemento individual: <code>M[1][1]=5</code>, <code>M[2][2]=2</code>, <code>M[3][3]=7</code>, <code>M[4][4]=3</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        modo: "tablapd",
        matriz: mBase,
        activas: ["1,1", "2,2", "3,3", "4,4"],
        consultaCelda: null,
        respuesta: null,
        fase: "Precalculo: diagonal base",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Tabla PD (2/4): subarreglos de longitud 2",
      explicacionHtml: `
        <p>Aplicamos <code>M[i][j] = min(M[i][j−1], x[j])</code>: <code>M[1][2]=2</code>, <code>M[2][3]=2</code>, <code>M[3][4]=3</code>.</p>
      `,
      linea: [3, 4, 5],
      estado: {
        modo: "tablapd",
        matriz: mLen2,
        activas: ["1,2", "2,3", "3,4"],
        consultaCelda: null,
        respuesta: null,
        fase: "Precalculo: longitud 2",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Tabla PD (3/4): subarreglos de longitud 3",
      explicacionHtml: `
        <p>Calculamos <code>M[1][3] = min(2, 7) = 2</code> y <code>M[2][4] = min(2, 3) = 2</code>.</p>
      `,
      linea: [3, 4, 5],
      estado: {
        modo: "tablapd",
        matriz: mLen3,
        activas: ["1,3", "2,4"],
        consultaCelda: null,
        respuesta: null,
        fase: "Precalculo: longitud 3",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Tabla PD (4/4): subarreglo completo M[1][4] = 2",
      explicacionHtml: `
        <p>Completamos la matriz triangular superior con <code>M[1][4] = min(2, 3) = 2</code> (<code>n(n+1)/2 = 10</code> celdas, espacio O(<var>n</var>²)).</p>
      `,
      linea: 5,
      estado: {
        modo: "tablapd",
        matriz: mFull,
        activas: ["1,4"],
        consultaCelda: null,
        respuesta: null,
        fase: "Tabla PD completa O(n²)",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Consulta [2, 4] en O(1): lectura directa M[2][4] = 2",
      explicacionHtml: `
        <p>Para responder <code>RMQ([2, 4])</code> basta leer directamente la celda <strong><code>M[2][4] = 2</code></strong> en tiempo constante <strong>O(1)</strong>.</p>
      `,
      linea: [6, 7],
      estado: {
        modo: "tablapd",
        matriz: mFull,
        activas: [],
        consultaCelda: "2,4",
        respuesta: 2,
        fase: "M[2][4] = 2 en O(1)",
        tipoFase: "verde"
      }
    }
  ];
}

function renderizarSegTreeSvg(estado) {
  const mapa = new Map(NODOS_SEGTREE.map((n) => [n.id, n]));
  const setLlenos = new Set(estado.llenos);
  const setPodados = new Set(estado.podados);

  const aristasSvg = ARISTAS_SEGTREE.map((ar) => {
    const n1 = mapa.get(ar.desde);
    const n2 = mapa.get(ar.hasta);
    const esPodada = setPodados.has(ar.hasta);
    return `
      <line x1="${n1.x}" y1="${n1.y + 18}" x2="${n2.x}" y2="${n2.y - 18}"
            stroke="${esPodada ? "var(--borde-fuerte)" : "var(--svg-arista)"}"
            stroke-width="${esPodada ? 1.5 : 2.1}"
            ${esPodada ? 'stroke-dasharray="4 3" opacity="0.45"' : ""} />
    `;
  }).join("");

  const nodosSvg = NODOS_SEGTREE.map((n) => {
    const lleno = setLlenos.has(n.id);
    const tipo = estado.estadosNodo[n.id];
    const podado = setPodados.has(n.id);

    let relleno = "var(--svg-nodo-fondo)";
    let borde = "var(--svg-nodo-borde)";
    let grosor = 2;
    let opacidad = 1;
    let punteado = "";

    if (podado) {
      relleno = "var(--fondo-codigo)";
      borde = "var(--borde-fuerte)";
      opacidad = 0.45;
      punteado = 'stroke-dasharray="4 3"';
    } else if (tipo === "contenido") {
      relleno = "var(--color-ambar-fondo)";
      borde = "var(--color-ambar)";
      grosor = 3;
    } else if (tipo === "parcial") {
      relleno = "var(--color-primario-fondo)";
      borde = "var(--color-primario)";
      grosor = 2.6;
    } else if (tipo === "fuera") {
      relleno = "var(--color-peligro-fondo)";
      borde = "var(--color-peligro)";
      grosor = 2.4;
    }

    const textoVal = lleno ? n.val : "—";
    const subExtra =
      tipo === "fuera"
        ? "→ +∞"
        : tipo === "contenido"
          ? `→ ${n.val}`
          : podado
            ? "podado"
            : "";

    return `
      <g opacity="${opacidad}">
        <rect x="${n.x - 42}" y="${n.y - 18}" width="84" height="36" rx="7"
              fill="${relleno}" stroke="${borde}" stroke-width="${grosor}" ${punteado} />
        <text x="${n.x}" y="${n.y - 2}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--svg-texto)">${n.rango} : ${textoVal}</text>
        <text x="${n.x}" y="${n.y + 12}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--texto-secundario)">${subExtra}</text>
      </g>
    `;
  }).join("");

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 560 216" role="img" aria-label="Árbol de segmentos sobre [5, 2, 7, 3]">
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
  let modoActivo = "segtree";

  lienzo.innerHTML = `
    <div class="panel__cabecera">
      <h2 class="panel__titulo">RMQ — Consulta [2, 4] sobre x = [5, 2, 7, 3]</h2>
      <span class="pildora-fase" data-rol="badge-fase">Segment Tree</span>
    </div>
    <div class="tabs-escenario" role="tablist" aria-label="Selector de estructura RMQ">
      <button type="button" class="tab-escenario activo" data-modo="segtree" role="tab" aria-selected="true">
        Modo 1: Segment Tree — O(n) espacio, O(log n) consulta
      </button>
      <button type="button" class="tab-escenario" data-modo="tablapd" role="tab" aria-selected="false">
        Modo 2: Tabla PD — O(n²) espacio, O(1) consulta
      </button>
    </div>
    <div class="lienzo-cuerpo" data-rol="cuerpo-rmq"></div>
  `;

  const badgeFase = lienzo.querySelector('[data-rol="badge-fase"]');
  const cuerpo = lienzo.querySelector('[data-rol="cuerpo-rmq"]');
  const botonesTab = Array.from(lienzo.querySelectorAll(".tab-escenario[data-modo]"));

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

    const arregloHtml = ARREGLO_X.map((val, idx0) => {
      const idx = idx0 + 1;
      const enRango = idx >= 2 && idx <= 4;
      return `
        <div class="celda-col" style="min-width: 64px;">
          <span class="celda-indice">x[${idx}]</span>
          <div class="celda-arreglo ${enRango ? "en-ventana" : "oculta"}" style="width: 64px; min-height: 44px;">
            <span>${val}</span>
          </div>
        </div>
      `;
    }).join("");

    if (estado.modo === "segtree") {
      cuerpo.innerHTML = `
        <div class="lienzo-pila">
          <div class="svg-caja">
            ${renderizarSegTreeSvg(estado)}
            <div class="leyenda-svg">
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--azul"></span>Traslape parcial</span>
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--ambar"></span>Totalmente contenido</span>
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--rojo"></span>Fuera (+∞)</span>
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--podado"></span>Podado (no visitado)</span>
            </div>
          </div>

          <div class="arreglo-banda">
            <div class="subtitulo-bloque">Arreglo base x[1..4] (rango consultado [2, 4] resaltado en azul)</div>
            <div class="arreglo-grid">${arregloHtml}</div>
          </div>
        </div>
      `;
    } else {
      const setActivas = new Set(estado.activas);
      const filas = [1, 2, 3, 4]
        .map((i) => {
          const celdas = [1, 2, 3, 4]
            .map((j) => {
              if (j < i) return `<td class="celda-bloqueada">—</td>`;
              const val = estado.matriz[i - 1][j - 1];
              const clave = `${i},${j}`;
              let cls = "";
              if (estado.consultaCelda === clave) cls = "celda-optima";
              else if (setActivas.has(clave)) cls = "celda-calculada";
              return `<td class="${cls}">${val === null ? "·" : val}</td>`;
            })
            .join("");
          return `<tr><th class="encabezado-fila">i = ${i} (x=${ARREGLO_X[i - 1]})</th>${celdas}</tr>`;
        })
        .join("");

      cuerpo.innerHTML = `
        <div class="lienzo-pila">
          <div class="tabla-dp-contenedor">
            <div class="subtitulo-bloque">Matriz triangular superior M[i][j] = min(x[i..j])</div>
            <table class="tabla-dp tabla-triangular">
              <thead>
                <tr>
                  <th class="encabezado-fila">i \\ j</th>
                  <th>j = 1</th><th>j = 2</th><th>j = 3</th><th>j = 4</th>
                </tr>
              </thead>
              <tbody>${filas}</tbody>
            </table>
          </div>

          <div class="arreglo-banda">
            <div class="subtitulo-bloque">Arreglo base x[1..4] — Consulta [2, 4]</div>
            <div class="arreglo-grid">${arregloHtml}</div>
          </div>
        </div>
      `;
    }
  }

  function montarModo(clave) {
    modoActivo = clave;
    botonesTab.forEach((btn) => {
      const activo = btn.getAttribute("data-modo") === clave;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-selected", activo ? "true" : "false");
    });

    const esPd = clave === "tablapd";
    return crearStepper({
      contenedorControles: controles,
      contenedorExplicacion: explicacion,
      contenedorPseudocodigo: pseudocodigo,
      lineasPseudocodigo: esPd ? LINEAS_TABLA_PD : LINEAS_SEGTREE,
      pasos: esPd ? generarPasosTablaPdT5E7() : generarPasosSegTreeT5E7(),
      alRenderizarEstado: renderizarEstado
    });
  }

  botonesTab.forEach((btn) => {
    btn.addEventListener("click", () => {
      const destino = btn.getAttribute("data-modo");
      if (destino && destino !== modoActivo) {
        montarModo(destino);
      }
    });
  });

  return montarModo("segtree");
}

export const configuracionT5E7 = {
  lineasSegTree: LINEAS_SEGTREE,
  lineasTablaPd: LINEAS_TABLA_PD,
  generarPasosSegTree: generarPasosSegTreeT5E7,
  generarPasosTablaPd: generarPasosTablaPdT5E7
};
