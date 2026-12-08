// ==========================================================================
// T3-E5.js — Puentes en el rio sin cruces (reduccion a LIS en O(n log n))
//            Instancia: A = [3, 1, 4, 2], B = [1, 2, 3, 4] -> optimo {1, 2}
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

export const ORILLA_IZQ_T3E5 = [3, 1, 4, 2];
export const ORILLA_DER_T3E5 = [1, 2, 3, 4];

const LINEAS_PSEUDOCODIGO = [
  "para j ← 1 hasta n hacer pos[B[j]] ← j  // ubicar ciudades en orilla derecha",
  "para i ← 1 hasta n hacer P[i] ← pos[A[i]]  // arreglo de destinos",
  "colas ← []; pred ← {}",
  "para i ← 1 hasta n hacer",
  "    L ← busquedaBinaria(colas, P[i])  // primer elemento > P[i]",
  "    si L > |colas| entonces agregar P[i] al final de colas",
  "    si no colas[L] ← P[i]  // terminar mas al norte",
  "    si L > 1 entonces pred[P[i]] ← colas[L - 1]",
  "reconstruir puentes desde el ultimo de colas usando pred"
];

export function generarPasosT3E5() {
  return [
    {
      titulo: "Paso 1: mapear orilla derecha y construir destinos P",
      explicacionHtml: `
        <p>Como la orilla derecha es <code>B = [1, 2, 3, 4]</code>, cada ciudad <code>c</code> está en <code>pos[c] = c</code>.</p>
        <p>Sustituyendo cada ciudad de la orilla izquierda <code>A = [3, 1, 4, 2]</code> por su destino obtenemos <strong><code>P = [3, 1, 4, 2]</code></strong>. Dos puentes no se cruzan si y solo si sus destinos crecen estrictamente (LIS).</p>
      `,
      linea: [1, 2, 3],
      estado: {
        fase: "Reducción a LIS: P = [3,1,4,2]",
        tipoFase: "primario",
        punteroI: null,
        colas: [],
        colaModificada: null,
        pred: {},
        puentesActivos: [],
        puenteCruce: null,
        puentesFinales: []
      }
    },
    {
      titulo: "Paso 2: i = 1 (P[1] = 3) → extiende colas = [3]",
      explicacionHtml: `
        <p><code>colas</code> está vacía: agregamos <strong><code>3</code></strong> al final → <code>colas = [3]</code>.</p>
        <p>Con 1 puente (<code>3—3</code>), la mejor posición final conocida en la orilla derecha es la 3.</p>
      `,
      linea: [4, 5, 6],
      estado: {
        fase: "i = 1: extiende colas",
        tipoFase: "ambar",
        punteroI: 1,
        colas: [3],
        colaModificada: 1,
        pred: {},
        puentesActivos: [3],
        puenteCruce: null,
        puentesFinales: []
      }
    },
    {
      titulo: "Paso 3: i = 2 (P[2] = 1) → reemplaza 3 por 1 en L = 1",
      explicacionHtml: `
        <p>La búsqueda binaria halla <code>L = 1</code> (<code>colas[1] = 3 &gt; 1</code>) y reemplaza: <strong><code>colas = [1]</code></strong>.</p>
        <p>En el río, el puente <code>1—1</code> se cruzaría con <code>3—3</code> (rojo punteado), pero termina <strong>más al norte</strong>, dejando más espacio al sur para añadir futuros puentes.</p>
      `,
      linea: [4, 5, 7],
      estado: {
        fase: "i = 2: reemplaza colas[1] ← 1",
        tipoFase: "ambar",
        punteroI: 2,
        colas: [1],
        colaModificada: 1,
        pred: {},
        puentesActivos: [1],
        puenteCruce: 3,
        puentesFinales: []
      }
    },
    {
      titulo: "Paso 4: i = 3 (P[3] = 4) → extiende colas = [1, 4]",
      explicacionHtml: `
        <p><code>4</code> es mayor que todos los elementos de <code>colas = [1]</code>: se extiende al final → <strong><code>colas = [1, 4]</code></strong> y anotamos <code>pred[4] = 1</code>.</p>
        <p>Ahora logramos 2 puentes sin cruces (<code>1—1</code> y <code>4—4</code>).</p>
      `,
      linea: [4, 5, 6, 8],
      estado: {
        fase: "i = 3: extiende colas = [1, 4]",
        tipoFase: "ambar",
        punteroI: 3,
        colas: [1, 4],
        colaModificada: 2,
        pred: { 4: 1 },
        puentesActivos: [1, 4],
        puenteCruce: null,
        puentesFinales: []
      }
    },
    {
      titulo: "Paso 5: i = 4 (P[4] = 2) → reemplaza 4 por 2 en L = 2",
      explicacionHtml: `
        <p>La búsqueda binaria encuentra <code>L = 2</code> (<code>colas[2] = 4 &gt; 2</code>) y reemplaza: <strong><code>colas = [1, 2]</code></strong> con <code>pred[2] = 1</code>.</p>
        <p>El puente <code>2—2</code> se cruza con <code>4—4</code>, pero mantiene longitud 2 terminando más al norte.</p>
      `,
      linea: [4, 5, 7, 8],
      estado: {
        fase: "i = 4: reemplaza colas[2] ← 2",
        tipoFase: "ambar",
        punteroI: 4,
        colas: [1, 2],
        colaModificada: 2,
        pred: { 4: 1, 2: 1 },
        puentesActivos: [1, 2],
        puenteCruce: 4,
        puentesFinales: []
      }
    },
    {
      titulo: "Resultado óptimo: 2 puentes sin cruces {1—1, 2—2}",
      explicacionHtml: `
        <p>El tamaño final es <strong><code>|colas| = 2</code></strong>. Reconstruyendo desde el último elemento (<code>2 → pred[2] = 1</code>) obtenemos los puentes sin cruces <strong><code>{1—1, 2—2}</code></strong>.</p>
        <p><em>Nota:</em> la pareja <code>{1—1, 4—4}</code> también es una solución óptima válida de 2 puentes.</p>
      `,
      linea: 9,
      estado: {
        fase: "Óptimo: 2 puentes {1—1, 2—2}",
        tipoFase: "verde",
        punteroI: null,
        colas: [1, 2],
        colaModificada: null,
        pred: { 4: 1, 2: 1 },
        puentesActivos: [],
        puenteCruce: null,
        puentesFinales: [1, 2]
      }
    }
  ];
}

function renderizarRioSvg(estado) {
  const ys = [48, 102, 156, 210];
  const xIzq = 52;
  const xDer = 228;

  const posIzq = new Map(ORILLA_IZQ_T3E5.map((c, idx) => [c, ys[idx]]));
  const posDer = new Map(ORILLA_DER_T3E5.map((c, idx) => [c, ys[idx]]));

  const setActivos = new Set(estado.puentesActivos);
  const setFinales = new Set(estado.puentesFinales);

  let puentesSvg = "";

  // Puente en conflicto/reemplazado (rojo punteado)
  if (estado.puenteCruce !== null) {
    const c = estado.puenteCruce;
    puentesSvg += `
      <line x1="${xIzq + 15}" y1="${posIzq.get(c)}" x2="${xDer - 15}" y2="${posDer.get(c)}"
            stroke="var(--color-peligro)" stroke-width="2.4" stroke-dasharray="6 4" opacity="0.85" />
    `;
  }

  // Puentes activos o finales
  ORILLA_IZQ_T3E5.forEach((c) => {
    const esFinal = setFinales.has(c);
    const esActivo = setActivos.has(c);
    if (!esFinal && !esActivo) return;
    const color = esFinal ? "var(--color-normal)" : "var(--color-ambar)";
    puentesSvg += `
      <line x1="${xIzq + 15}" y1="${posIzq.get(c)}" x2="${xDer - 15}" y2="${posDer.get(c)}"
            stroke="${color}" stroke-width="${esFinal ? 3.5 : 2.8}" stroke-linecap="round" />
    `;
  });

  const nodosIzq = ORILLA_IZQ_T3E5.map((c, idx) => {
    const y = ys[idx];
    const seleccionado = setFinales.has(c) || setActivos.has(c);
    const borde = setFinales.has(c)
      ? "var(--color-normal)"
      : setActivos.has(c)
        ? "var(--color-ambar)"
        : "var(--svg-nodo-borde)";
    return `
      <circle cx="${xIzq}" cy="${y}" r="15" fill="${seleccionado ? "var(--fondo-superficie)" : "var(--svg-nodo-fondo)"}" stroke="${borde}" stroke-width="2.4" />
      <text x="${xIzq}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-texto)">${c}</text>
      <text x="16" y="${y + 4}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--texto-tenue)">i=${idx + 1}</text>
    `;
  }).join("");

  const nodosDer = ORILLA_DER_T3E5.map((c, idx) => {
    const y = ys[idx];
    const borde = setFinales.has(c)
      ? "var(--color-normal)"
      : setActivos.has(c)
        ? "var(--color-ambar)"
        : "var(--svg-nodo-borde)";
    return `
      <circle cx="${xDer}" cy="${y}" r="15" fill="var(--svg-nodo-fondo)" stroke="${borde}" stroke-width="2.4" />
      <text x="${xDer}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-texto)">${c}</text>
      <text x="263" y="${y + 4}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--texto-tenue)">j=${idx + 1}</text>
    `;
  }).join("");

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 280 242" role="img" aria-label="Río con orilla izquierda [3,1,4,2] y orilla derecha [1,2,3,4]">
      <rect x="86" y="18" width="108" height="214" rx="12" fill="var(--color-primario-fondo)" stroke="var(--color-primario-borde)" stroke-width="1.4" />
      <text x="140" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--color-primario-texto)">↓ RÍO (Norte → Sur) ↓</text>
      <text x="${xIzq}" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--texto-secundario)">Orilla A</text>
      <text x="${xDer}" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--texto-secundario)">Orilla B</text>
      ${puentesSvg}
      ${nodosIzq}
      ${nodosDer}
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT3E5();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const celdasP = ORILLA_IZQ_T3E5.map((val, idx0) => {
      const idx = idx0 + 1;
      const esActual = estado.punteroI === idx;
      const esFinal = estado.puentesFinales.includes(val);
      const cls = esFinal ? "elegida" : esActual ? "activa" : "revelada";
      return `
        <div class="celda-col" style="min-width: 56px;">
          <span class="celda-indice">P[${idx}]</span>
          <div class="celda-arreglo ${cls}" style="width: 56px; min-height: 44px;">${val}</div>
          <div class="punteros-celda">${esActual ? '<span class="puntero-tag puntero-tag--i">i</span>' : ""}</div>
        </div>
      `;
    }).join("");

    const celdasColas =
      estado.colas.length > 0
        ? estado.colas
            .map((val, idx0) => {
              const L = idx0 + 1;
              const mod = estado.colaModificada === L;
              const cls = estado.puentesFinales.length > 0 ? "elegida" : mod ? "activa" : "en-ventana";
              return `
                <div class="celda-col" style="min-width: 58px;">
                  <span class="celda-indice">L = ${L}</span>
                  <div class="celda-arreglo ${cls}" style="width: 58px; min-height: 44px;">${val}</div>
                </div>
              `;
            })
            .join("")
        : `<span class="ficha-elemento--vacio">colas = [] (vacío)</span>`;

    const entradasPred = Object.entries(estado.pred);
    const predHtml =
      entradasPred.length > 0
        ? entradasPred.map(([k, v]) => `<span class="ficha-elemento">pred[${k}] = ${v}</span>`).join("")
        : `<span class="ficha-elemento--vacio">Sin predecesores registrados aún</span>`;

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Puentes Sin Cruces — Reducción a LIS</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="layout-rio">
          <div class="svg-caja">
            ${renderizarRioSvg(estado)}
            <div class="leyenda-svg">
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--ambar"></span>En colas</span>
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--rojo"></span>Cruce (reemplazado)</span>
              <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--verde"></span>Óptimo</span>
            </div>
          </div>

          <div class="lienzo-pila">
            <div class="arreglo-banda">
              <div class="subtitulo-bloque">Arreglo de destinos P[i] = pos[A[i]]</div>
              <div class="arreglo-grid">${celdasP}</div>
            </div>

            <div class="arreglo-banda">
              <div class="subtitulo-bloque">Arreglo colas[L] (menor destino para L puentes)</div>
              <div class="arreglo-grid">${celdasColas}</div>
            </div>

            <div class="heap-panel">
              <div class="subtitulo-bloque" style="margin-bottom: 0;">Predecesores (pred) para reconstrucción</div>
              <div class="heap-nodos">${predHtml}</div>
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

export const configuracionT3E5 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT3E5
};
