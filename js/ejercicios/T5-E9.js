// ==========================================================================
// T5-E9.js — Coloracion minima (Min-Heap) e intervalos disjuntos maximos
//            Instancia del enunciado: 10 intervalos en [1, 20]
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

export const INTERVALOS_T5E9 = [
  { id: 1, s: 1, f: 10 },
  { id: 2, s: 2, f: 14 },
  { id: 3, s: 3, f: 8 },
  { id: 4, s: 4, f: 5 },
  { id: 5, s: 6, f: 7 },
  { id: 6, s: 9, f: 17 },
  { id: 7, s: 11, f: 13 },
  { id: 8, s: 12, f: 20 },
  { id: 9, s: 15, f: 18 },
  { id: 10, s: 16, f: 19 }
];

const PALETA_COLORES = {
  1: { nombre: "C1", hex: "#008ECC" },
  2: { nombre: "C2", hex: "#A855F7" },
  3: { nombre: "C3", hex: "#28B463" },
  4: { nombre: "C4", hex: "#D97706" }
};

const LINEAS_COLORACION = [
  "ordenar intervalos por inicio creciente s[i]",
  "heap ← Min-Heap vacio  // guarda (fin, color)",
  "para cada intervalo [s, f] hacer",
  "    si heap no vacio y min(heap).fin < s entonces",
  "        c ← extraerMin(heap).color  // reutilizar color libre",
  "        insertar(heap, (f, c))",
  "    si no",
  "        c ← nuevoColor(); insertar(heap, (f, c))",
  "retornar asignacion de colores (optimo = profundidad maxima)"
];

const LINEAS_DISJUNTOS = [
  "ordenar intervalos por fin creciente f[i]",
  "elegidos ← []; ultimoFin ← -∞",
  "para cada intervalo [s, f] hacer",
  "    si s > ultimoFin entonces",
  "        agregar [s, f] a elegidos; ultimoFin ← f",
  "    si no descartar [s, f] por traslape",
  "retornar elegidos (optimo certificado por Principio del Palomar)"
];

export function generarPasosColoracionT5E9() {
  const ordenados = [...INTERVALOS_T5E9].sort((a, b) => a.s - b.s);
  const pasos = [];
  const asignacion = {}; // id -> colorNum
  let heap = []; // [{ color, fin }]
  let numColores = 0;

  pasos.push({
    titulo: "Modo 1: 10 intervalos ordenados por inicio sᵢ",
    explicacionHtml: `
      <p>Los 10 intervalos ya están ordenados por extremo izquierdo <code>s<sub>i</sub></code>.</p>
      <p>Mantendremos un <strong>Min-Heap</strong> con el tiempo de fin <code>f</code> de cada color activo para consultar en O(1) cuál se libera más temprano.</p>
    `,
    linea: [1, 2],
    estado: {
      modo: "coloracion",
      intervalos: ordenados,
      asignacion: {},
      heap: [],
      activoId: null,
      lineaGuiaX: null,
      testigosX: [],
      fase: "Inicio: Min-Heap vacío",
      tipoFase: "primario"
    }
  });

  ordenados.forEach((iv) => {
    heap.sort((a, b) => a.fin - b.fin || a.color - b.color);
    const raiz = heap.length > 0 ? heap[0] : null;
    let explicacionHtml = "";
    let linea = [3, 7, 8];

    if (raiz && raiz.fin < iv.s) {
      const viejoFin = raiz.fin;
      const color = raiz.color;
      asignacion[iv.id] = color;
      raiz.fin = iv.f;
      heap.sort((a, b) => a.fin - b.fin || a.color - b.color);
      linea = [3, 4, 5, 6];
      explicacionHtml = `
        <p>Evaluamos <code>[${iv.s}, ${iv.f}]</code>. La raíz del Min-Heap es <strong>C${color}</strong> con fin <code>${viejoFin} &lt; ${iv.s}</code> (¡ya quedó libre!).</p>
        <p>Reutilizamos <strong>C${color}</strong> y actualizamos su fin a <code>${iv.f}</code>.</p>
      `;
    } else {
      numColores += 1;
      const color = numColores;
      asignacion[iv.id] = color;
      heap.push({ color, fin: iv.f });
      heap.sort((a, b) => a.fin - b.fin || a.color - b.color);
      const motivo = raiz
        ? `el mínimo del heap es <code>f = ${raiz.fin} ≥ ${iv.s}</code> (todos ocupados)`
        : "el heap está vacío";
      explicacionHtml = `
        <p>Evaluamos <code>[${iv.s}, ${iv.f}]</code>: como ${motivo}, abrimos un nuevo color <strong>C${color}</strong> con fin <code>${iv.f}</code>.</p>
      `;
    }

    pasos.push({
      titulo: `Intervalo [${iv.s}, ${iv.f}] → asignado a C${asignacion[iv.id]}`,
      explicacionHtml,
      linea,
      estado: {
        modo: "coloracion",
        intervalos: ordenados,
        asignacion: { ...asignacion },
        heap: heap.map((h) => ({ ...h })),
        activoId: iv.id,
        lineaGuiaX: iv.s,
        testigosX: [],
        fase: `Colores usados: ${numColores}`,
        tipoFase: "ambar"
      }
    });
  });

  pasos.push({
    titulo: "Óptimo: 4 colores (certificado en x = 4.5)",
    explicacionHtml: `
      <p>Coloración final con <strong>4 colores</strong> sin traslapes internos:</p>
      <ul>
        <li><strong>C1:</strong> [1,10], [12,20] · <strong>C2:</strong> [2,14], [16,19]</li>
        <li><strong>C3:</strong> [3,8], [11,13], [15,18] · <strong>C4:</strong> [4,5], [6,7], [9,17]</li>
      </ul>
      <p>La línea testigo en <strong><code>x = 4.5</code></strong> cruza simultáneamente 4 intervalos (<code>[1,10], [2,14], [3,8], [4,5]</code>), demostrando que 4 es el mínimo posible.</p>
    `,
    linea: 9,
    estado: {
      modo: "coloracion",
      intervalos: ordenados,
      asignacion: { ...asignacion },
      heap: heap.map((h) => ({ ...h })),
      activoId: null,
      lineaGuiaX: null,
      testigosX: [4.5],
      fase: "Óptimo: 4 colores (x = 4.5)",
      tipoFase: "verde"
    }
  });

  return pasos;
}

export function generarPasosDisjuntosT5E9() {
  const ordenados = [...INTERVALOS_T5E9].sort((a, b) => a.f - b.f || a.s - b.s);
  const pasos = [];
  const elegidos = [];
  const descartados = [];
  let ultimoFin = -Infinity;

  pasos.push({
    titulo: "Modo 2: 10 intervalos ordenados por fin fᵢ",
    explicacionHtml: `
      <p>Ordenamos los 10 intervalos por extremo derecho creciente <code>f<sub>i</sub></code> para elegir siempre el siguiente compatible que libere la recta lo más temprano posible.</p>
    `,
    linea: [1, 2],
    estado: {
      modo: "disjuntos",
      intervalos: ordenados,
      elegidos: [],
      descartados: [],
      activoId: null,
      ultimoFin: null,
      testigosX: [],
      fase: "Inicio: orden por fin fᵢ",
      tipoFase: "primario"
    }
  });

  ordenados.forEach((iv) => {
    let explicacionHtml = "";
    let linea = [3, 6];
    let accion = "descartado";

    if (iv.s > ultimoFin) {
      elegidos.push(iv.id);
      const previo = ultimoFin === -Infinity ? "−∞" : ultimoFin;
      ultimoFin = iv.f;
      linea = [3, 4, 5];
      accion = "elegido";
      explicacionHtml = `
        <p>Evaluamos <code>[${iv.s}, ${iv.f}]</code>: como <code>s = ${iv.s} &gt; ultimoFin (${previo})</code>, es compatible.</p>
        <p>Lo <strong>elegimos</strong> y actualizamos <code>ultimoFin ← ${iv.f}</code>.</p>
      `;
    } else {
      descartados.push(iv.id);
      explicacionHtml = `
        <p>Evaluamos <code>[${iv.s}, ${iv.f}]</code>: como <code>s = ${iv.s} ≤ ultimoFin (${ultimoFin})</code>, se traslapa con el último elegido y se <strong>descarta</strong>.</p>
      `;
    }

    pasos.push({
      titulo: `Intervalo [${iv.s}, ${iv.f}] → ${accion === "elegido" ? "Elegido ✓" : "Descartado ×"}`,
      explicacionHtml,
      linea,
      estado: {
        modo: "disjuntos",
        intervalos: ordenados,
        elegidos: [...elegidos],
        descartados: [...descartados],
        activoId: iv.id,
        ultimoFin: ultimoFin === -Infinity ? null : ultimoFin,
        testigosX: [],
        fase: `Elegidos: ${elegidos.length}`,
        tipoFase: accion === "elegido" ? "verde" : "ambar"
      }
    });
  });

  pasos.push({
    titulo: "Óptimo: 4 intervalos disjuntos (Palomar en {5, 7, 13, 18})",
    explicacionHtml: `
      <p>Selección óptima de <strong>4 intervalos disjuntos</strong>: <code>{[4, 5], [6, 7], [11, 13], [15, 18]}</code>.</p>
      <p><strong>Principio del Palomar:</strong> cada uno de los 10 intervalos contiene al menos uno de los 4 puntos testigo <strong><code>P = {5, 7, 13, 18}</code></strong> (líneas punteadas verticales), por lo que es imposible elegir 5 sin traslape.</p>
    `,
    linea: 7,
    estado: {
      modo: "disjuntos",
      intervalos: ordenados,
      elegidos: [...elegidos],
      descartados: [...descartados],
      activoId: null,
      ultimoFin,
      testigosX: [5, 7, 13, 18],
      fase: "Óptimo: 4 disjuntos (P = {5,7,13,18})",
      tipoFase: "verde"
    }
  });

  return pasos;
}

function renderizarIntervalosSvg(estado) {
  const xIzq = 38;
  const xDer = 568;
  const ancho = xDer - xIzq;
  const escalaX = (v) => xIzq + (v / 20) * ancho;
  const altoFila = 22;
  const yInicio = 28;
  const yEje = yInicio + estado.intervalos.length * altoFila + 8;

  // Marcas 0..20 cada 2 unidades
  let marcas = "";
  for (let v = 0; v <= 20; v += 2) {
    const x = escalaX(v);
    marcas += `
      <line x1="${x}" y1="20" x2="${x}" y2="${yEje}" stroke="var(--svg-cuadricula)" stroke-width="1" />
      <text x="${x}" y="${yEje + 15}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--texto-tenue)">${v}</text>
    `;
  }

  // Linea guia (s_i en modo coloracion, ultimoFin en modo disjuntos)
  let guia = "";
  const xGuiaValor = estado.modo === "coloracion" ? estado.lineaGuiaX : estado.ultimoFin;
  if (xGuiaValor !== null && xGuiaValor !== undefined) {
    const xg = escalaX(xGuiaValor);
    const etiqueta = estado.modo === "coloracion" ? `s=${xGuiaValor}` : `fin=${xGuiaValor}`;
    guia = `
      <line x1="${xg}" y1="16" x2="${xg}" y2="${yEje}" stroke="var(--color-ambar)" stroke-width="2" stroke-dasharray="4 3" />
      <text x="${xg}" y="12" text-anchor="middle" font-size="10" font-weight="800" fill="var(--color-ambar-texto)">${etiqueta}</text>
    `;
  }

  // Lineas testigo (x = 4.5 o P = {5, 7, 13, 18})
  const testigos = (estado.testigosX || [])
    .map((val) => {
      const xt = escalaX(val);
      return `
        <line x1="${xt}" y1="16" x2="${xt}" y2="${yEje}" stroke="var(--color-peligro)" stroke-width="2" stroke-dasharray="5 3" />
        <text x="${xt}" y="12" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--color-peligro)">x=${val}</text>
      `;
    })
    .join("");

  const setElegidos = new Set(estado.elegidos || []);
  const setDescartados = new Set(estado.descartados || []);

  const barras = estado.intervalos
    .map((iv, idx) => {
      const y = yInicio + idx * altoFila;
      const x1 = escalaX(iv.s);
      const x2 = escalaX(iv.f);
      const esActivo = estado.activoId === iv.id;

      let relleno = "var(--fondo-superficie-alt)";
      let borde = "var(--borde-fuerte)";
      let textoColor = "var(--texto-principal)";
      let opacidad = 1;
      let etiqueta = `[${iv.s},${iv.f}]`;

      if (estado.modo === "coloracion") {
        const cNum = estado.asignacion[iv.id];
        if (cNum) {
          const pal = PALETA_COLORES[cNum];
          relleno = pal.hex;
          borde = pal.hex;
          textoColor = "#FFFFFF";
          etiqueta = `${pal.nombre}: [${iv.s},${iv.f}]`;
        }
      } else if (setElegidos.has(iv.id)) {
        relleno = "var(--color-normal)";
        borde = "var(--color-normal)";
        textoColor = "#FFFFFF";
        etiqueta = `✓ [${iv.s},${iv.f}]`;
      } else if (setDescartados.has(iv.id)) {
        opacidad = 0.36;
        etiqueta = `× [${iv.s},${iv.f}]`;
      }

      const anchoBarra = Math.max(26, x2 - x1);
      return `
        <g opacity="${opacidad}">
          <rect x="${x1}" y="${y}" width="${anchoBarra}" height="16" rx="4"
                fill="${relleno}" stroke="${esActivo ? "var(--color-ambar)" : borde}" stroke-width="${esActivo ? 2.6 : 1.3}" />
          <text x="${x1 + anchoBarra / 2}" y="${y + 11.5}" text-anchor="middle" font-size="9.2" font-weight="800" fill="${textoColor}">${etiqueta}</text>
        </g>
      `;
    })
    .join("");

  return `
    <svg class="diagrama-svg" viewBox="0 0 600 ${yEje + 24}" role="img" aria-label="Diagrama de los 10 intervalos en el eje 0 a 20">
      ${marcas}
      <line x1="${xIzq}" y1="${yEje}" x2="${xDer}" y2="${yEje}" stroke="var(--svg-nodo-borde)" stroke-width="2" />
      ${barras}
      ${guia}
      ${testigos}
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  let modoActivo = "coloracion";

  lienzo.innerHTML = `
    <div class="panel__cabecera">
      <h2 class="panel__titulo">Intervalos Voraces — 10 Intervalos en [1, 20]</h2>
      <span class="pildora-fase" data-rol="badge-fase">Modo 1</span>
    </div>
    <div class="tabs-escenario" role="tablist" aria-label="Selector de algoritmo de intervalos">
      <button type="button" class="tab-escenario activo" data-modo="coloracion" role="tab" aria-selected="true">
        Modo 1: Coloración mínima (Min-Heap, 4 colores)
      </button>
      <button type="button" class="tab-escenario" data-modo="disjuntos" role="tab" aria-selected="false">
        Modo 2: Máximo disjuntos (orden por fin, 4 intervalos)
      </button>
    </div>
    <div class="lienzo-cuerpo" data-rol="cuerpo-intervalos"></div>
  `;

  const badgeFase = lienzo.querySelector('[data-rol="badge-fase"]');
  const cuerpo = lienzo.querySelector('[data-rol="cuerpo-intervalos"]');
  const botonesTab = Array.from(lienzo.querySelectorAll(".tab-escenario[data-modo]"));

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    badgeFase.className = claseFase;
    badgeFase.textContent = estado.fase;

    let panelInferior = "";
    if (estado.modo === "coloracion") {
      const nodosHeap =
        estado.heap.length > 0
          ? estado.heap
              .map((h, idx) => {
                const pal = PALETA_COLORES[h.color];
                return `
                  <span class="heap-item ${idx === 0 ? "heap-item--raiz" : ""}">
                    <span class="heap-muestra-color" style="background-color:${pal.hex};"></span>
                    <span>${idx === 0 ? "mín → " : ""}${pal.nombre} (fin = ${h.fin})</span>
                  </span>
                `;
              })
              .join("")
          : `<span class="ficha-elemento--vacio">Min-Heap vacío</span>`;

      panelInferior = `
        <div class="heap-panel">
          <div class="subtitulo-bloque" style="margin-bottom:0;">Min-Heap de colores activos (ordenado por tiempo de fin f)</div>
          <div class="heap-nodos">${nodosHeap}</div>
        </div>
      `;
    } else {
      const listaElegidos = estado.elegidos
        .map((id) => {
          const iv = INTERVALOS_T5E9.find((item) => item.id === id);
          return `<span class="ficha-elemento">[${iv.s}, ${iv.f}]</span>`;
        })
        .join("");

      panelInferior = `
        <div class="heap-panel">
          <div class="subtitulo-bloque" style="margin-bottom:0;">
            Conjunto de intervalos disjuntos elegidos (ultimoFin = ${estado.ultimoFin === null ? "−∞" : estado.ultimoFin})
          </div>
          <div class="heap-nodos">${listaElegidos || '<span class="ficha-elemento--vacio">Ninguno aún</span>'}</div>
        </div>
      `;
    }

    cuerpo.innerHTML = `
      <div class="lienzo-pila">
        <div class="svg-caja">
          <div class="subtitulo-bloque">
            ${
              estado.modo === "coloracion"
                ? "Recta [0, 20] ordenada por inicio sᵢ (línea ámbar: sᵢ actual · roja: testigo x = 4.5)"
                : "Recta [0, 20] ordenada por fin fᵢ (línea ámbar: ultimoFin · rojas: testigos Palomar)"
            }
          </div>
          ${renderizarIntervalosSvg(estado)}
        </div>
        ${panelInferior}
      </div>
    `;
  }

  function montarModo(clave) {
    modoActivo = clave;
    botonesTab.forEach((btn) => {
      const activo = btn.getAttribute("data-modo") === clave;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-selected", activo ? "true" : "false");
    });

    const esDisjuntos = clave === "disjuntos";
    return crearStepper({
      contenedorControles: controles,
      contenedorExplicacion: explicacion,
      contenedorPseudocodigo: pseudocodigo,
      lineasPseudocodigo: esDisjuntos ? LINEAS_DISJUNTOS : LINEAS_COLORACION,
      pasos: esDisjuntos ? generarPasosDisjuntosT5E9() : generarPasosColoracionT5E9(),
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

  return montarModo("coloracion");
}

export const configuracionT5E9 = {
  lineasColoracion: LINEAS_COLORACION,
  lineasDisjuntos: LINEAS_DISJUNTOS,
  generarPasosColoracion: generarPasosColoracionT5E9,
  generarPasosDisjuntos: generarPasosDisjuntosT5E9
};
