// ==========================================================================
// T4-E4.js — Dos hijos del profesor Lopez (Flujo maximo / caminos disjuntos
//            en aristas con esquina compartida x sin limite de capacidad)
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarGrafoSvg } from "../core/grafo_svg.js";

const NODOS_BASE = [
  { id: "s", etiqueta: "s", x: 56, y: 112 },
  { id: "a", etiqueta: "a", x: 162, y: 46 },
  { id: "b", etiqueta: "b", x: 162, y: 178 },
  { id: "x", etiqueta: "x", x: 270, y: 112 },
  { id: "c", etiqueta: "c", x: 378, y: 46 },
  { id: "d", etiqueta: "d", x: 378, y: 178 },
  { id: "t", etiqueta: "t", x: 484, y: 112 }
];

// 8 aceras fisicas exactas del micro-ejemplo
const ACERAS_FISICAS = [
  { id: "s-a", desde: "s", hasta: "a" },
  { id: "s-b", desde: "s", hasta: "b" },
  { id: "a-x", desde: "a", hasta: "x" },
  { id: "b-x", desde: "b", hasta: "x" },
  { id: "x-c", desde: "x", hasta: "c" },
  { id: "x-d", desde: "x", hasta: "d" },
  { id: "c-t", desde: "c", hasta: "t" },
  { id: "d-t", desde: "d", hasta: "t" }
];

const RUTA_HIJO_1 = ["s", "a", "x", "c", "t"];
const RUTA_HIJO_2 = ["s", "b", "x", "d", "t"];
const ARISTAS_RUTA_1 = ["s-a", "a-x", "x-c", "c-t"];
const ARISTAS_RUTA_2 = ["s-b", "b-x", "x-d", "d-t"];

const LINEAS_PSEUDOCODIGO = [
  "// Construccion de la red N = (V, E', s, t, c)",
  "por cada acera fisica {u, v} agregar (u, v) y (v, u) con c = 1",
  "// Sin capacidad en vertices: los hermanos SI pueden coincidir en esquinas",
  "f ← 0; iter ← 0",
  "mientras iter < 2 hacer  // bastan a lo mas 2 iteraciones de Ford-Fulkerson",
  "    P ← BFS(G_f, s, t)  // buscar camino aumentante en la red residual",
  "    si no existe P romper",
  "    enviar Δ = 1 unidad de flujo por P y actualizar G_f; iter ← iter + 1",
  "cancelar pares de flujo opuesto (u,v) y (v,u) si existieran",
  "si |f| ≥ 2 entonces extraer 2 rutas disjuntas en aristas (retornar SI) si no NO"
];

function construirFlujoMapa(aristasSaturadas) {
  const mapa = {};
  const setSat = new Set(aristasSaturadas);
  ACERAS_FISICAS.forEach((ac) => {
    mapa[ac.id] = setSat.has(ac.id) ? 1 : 0;
  });
  return mapa;
}

export function generarPasosT4E4() {
  return [
    {
      titulo: "1. Planteamiento físico: esquinas y 8 aceras",
      explicacionHtml: `
        <p>Los dos hijos parten de la casa <strong><code>s</code></strong> hacia la escuela <strong><code>t</code></strong>. No pueden compartir ninguna <strong>acera</strong> (arista), pero sí pueden cruzarse en una <strong>esquina</strong> (vértice) como <code>x</code>.</p>
        <p>Aunque <code>x</code> parece un cuello de botella, no tiene restricción de capacidad de vértice.</p>
      `,
      linea: [1, 3],
      estado: {
        fase: "Mapa físico de aceras",
        tipoFase: "primario",
        iteracion: 0,
        flujoTotal: 0,
        veredicto: "Pendiente",
        esMapaFisico: true,
        flujoPorArista: construirFlujoMapa([]),
        caminoBfs: [],
        rutasConfirmadas: [],
        mostrarNotaCancelacion: false
      }
    },
    {
      titulo: "2. Modelado como red de flujo (capacidades unitarias)",
      explicacionHtml: `
        <p>Por cada acera física <code>{u, v}</code> definimos capacidad unitaria en ambos sentidos <code>c(u, v) = c(v, u) = 1</code>, sin capacidad en vértices.</p>
        <p>Iniciamos con flujo nulo <code>|f| = 0</code>. En la red residual <code>G<sub>f</sub></code> (derecha) todas las aristas tienen capacidad residual <code>1</code>.</p>
      `,
      linea: [1, 2, 3, 4],
      estado: {
        fase: "Red N inicial (|f| = 0)",
        tipoFase: "primario",
        iteracion: 0,
        flujoTotal: 0,
        veredicto: "Pendiente",
        esMapaFisico: false,
        flujoPorArista: construirFlujoMapa([]),
        caminoBfs: [],
        rutasConfirmadas: [],
        mostrarNotaCancelacion: false
      }
    },
    {
      titulo: "3. Iteración 1 — BFS en G_f halla P₁ = s → a → x → c → t",
      explicacionHtml: `
        <p>Ejecutamos la 1ª búsqueda BFS sobre la red residual <code>G<sub>f</sub></code> desde <code>s</code> hasta <code>t</code>.</p>
        <p>Encontramos el primer camino de aumento <strong><code>P₁ = s → a → x → c → t</code></strong> con cuello de botella <code>Δ = 1</code>.</p>
      `,
      linea: [5, 6],
      estado: {
        fase: "Iteración 1: BFS halla P₁",
        tipoFase: "ambar",
        iteracion: 1,
        flujoTotal: 0,
        veredicto: "Pendiente",
        esMapaFisico: false,
        flujoPorArista: construirFlujoMapa([]),
        caminoBfs: ARISTAS_RUTA_1,
        rutasConfirmadas: [],
        mostrarNotaCancelacion: false
      }
    },
    {
      titulo: "4. Aumento 1 (|f| = 1): se satura P₁ y surgen aristas inversas",
      explicacionHtml: `
        <p>Enviamos <code>Δ = 1</code> unidad por <code>P₁</code>: las aristas <code>(s,a), (a,x), (x,c), (c,t)</code> pasan a <strong><code>1/1</code></strong>.</p>
        <p>En <code>G<sub>f</sub></code> (derecha), esas 4 aristas quedan bloqueadas en sentido directo y aparecen sus <strong>aristas residuales inversas</strong> (punteadas en azul) que permitirían deshacer flujo si fuera necesario.</p>
      `,
      linea: 8,
      estado: {
        fase: "Flujo actualizado: |f| = 1",
        tipoFase: "primario",
        iteracion: 1,
        flujoTotal: 1,
        veredicto: "Pendiente (1/2)",
        esMapaFisico: false,
        flujoPorArista: construirFlujoMapa(ARISTAS_RUTA_1),
        caminoBfs: [],
        rutasConfirmadas: [1],
        mostrarNotaCancelacion: false
      }
    },
    {
      titulo: "5. Iteración 2 — BFS en G_f halla P₂ = s → b → x → d → t",
      explicacionHtml: `
        <p>En la 2ª búsqueda BFS sobre <code>G<sub>f</sub></code>, las aceras de <code>P₁</code> están saturadas y no pueden usarse hacia adelante.</p>
        <p>Como la esquina <strong><code>x</code> no tiene límite de capacidad</strong>, BFS atraviesa <code>x</code> sin problema y encuentra <strong><code>P₂ = s → b → x → d → t</code></strong> (<code>Δ = 1</code>).</p>
      `,
      linea: [5, 6],
      estado: {
        fase: "Iteración 2: BFS halla P₂",
        tipoFase: "ambar",
        iteracion: 2,
        flujoTotal: 1,
        veredicto: "Pendiente (1/2)",
        esMapaFisico: false,
        flujoPorArista: construirFlujoMapa(ARISTAS_RUTA_1),
        caminoBfs: ARISTAS_RUTA_2,
        rutasConfirmadas: [1],
        mostrarNotaCancelacion: false
      }
    },
    {
      titulo: "6. Aumento 2 (|f| = 2): ¡meta alcanzada en 2 iteraciones!",
      explicacionHtml: `
        <p>Enviamos <code>Δ = 1</code> unidad por <code>P₂</code>: las aristas <code>(s,b), (b,x), (x,d), (d,t)</code> se saturan a <strong><code>1/1</code></strong> y el flujo alcanza <strong><code>|f| = 2</code></strong>.</p>
        <p>No hace falta seguir: con 2 iteraciones BFS ya certificamos <code>|f*| ≥ 2</code> en tiempo O(|<var>V</var>| + |<var>E</var>|).</p>
      `,
      linea: [5, 8],
      estado: {
        fase: "Flujo máximo alcanzado: |f| = 2",
        tipoFase: "verde",
        iteracion: 2,
        flujoTotal: 2,
        veredicto: "SÍ: |f*| ≥ 2",
        esMapaFisico: false,
        flujoPorArista: construirFlujoMapa([...ARISTAS_RUTA_1, ...ARISTAS_RUTA_2]),
        caminoBfs: [],
        rutasConfirmadas: [1, 2],
        mostrarNotaCancelacion: false
      }
    },
    {
      titulo: "7. Extracción de rutas y veredicto: SÍ pueden ir a la misma escuela",
      explicacionHtml: `
        <p>Por el <strong>Teorema de Integralidad</strong>, el flujo es entero en <code>{0, 1}</code> y no hay pares opuestos que cancelar.</p>
        <p>Descomponemos <code>f</code> en 2 caminos disjuntos en aceras: <strong>Hijo 1</strong> (<code>s→a→x→c→t</code>) e <strong>Hijo 2</strong> (<code>s→b→x→d→t</code>). Coinciden únicamente en la esquina <code>x</code> (permitido) y comparten <strong>0 aceras</strong>.</p>
      `,
      linea: [9, 10],
      estado: {
        fase: "Veredicto: SÍ (0 aceras en común)",
        tipoFase: "verde",
        iteracion: 2,
        flujoTotal: 2,
        veredicto: "SÍ: |f*| ≥ 2",
        esMapaFisico: false,
        flujoPorArista: construirFlujoMapa([...ARISTAS_RUTA_1, ...ARISTAS_RUTA_2]),
        caminoBfs: [],
        rutasConfirmadas: [1, 2],
        mostrarNotaCancelacion: true,
        rutasFinales: {
          hijo1: RUTA_HIJO_1,
          hijo2: RUTA_HIJO_2
        }
      }
    }
  ];
}

function construirNodosSvg(esMapaFisico) {
  return NODOS_BASE.map((n) => {
    let estado = "normal";
    let subetiqueta = "";
    if (n.id === "s") {
      estado = "primario";
      subetiqueta = "Casa";
    } else if (n.id === "t") {
      estado = "verde";
      subetiqueta = "Escuela";
    } else if (n.id === "x") {
      estado = "ambar";
      subetiqueta = esMapaFisico ? "esquina sin límite" : "sin límite";
    }
    return { ...n, estado, subetiqueta };
  });
}

function renderizarRedFlujoSvg(estado) {
  const nodos = construirNodosSvg(estado.esMapaFisico);

  if (estado.esMapaFisico) {
    const aristas = ACERAS_FISICAS.map((ac) => ({
      desde: ac.desde,
      hasta: ac.hasta,
      etiqueta: "acera",
      estado: "normal"
    }));
    return renderizarGrafoSvg({
      anchoViewBox: 540,
      altoViewBox: 230,
      radioNodo: 19,
      dirigido: false,
      idPrefijo: "t4e4-fisico",
      nodos,
      aristas,
      descripcionAria: "Mapa físico de 8 aceras conectando Casa s y Escuela t por la esquina x"
    });
  }

  const setR1 = new Set(ARISTAS_RUTA_1);
  const setR2 = new Set(ARISTAS_RUTA_2);
  const setBfs = new Set(estado.caminoBfs);

  const aristas = ACERAS_FISICAS.map((ac) => {
    const f = estado.flujoPorArista[ac.id] || 0;
    let est = "normal";
    if (f === 1) {
      est = setR1.has(ac.id) ? "primario" : setR2.has(ac.id) ? "verde" : "ambar";
    } else if (setBfs.has(ac.id)) {
      est = "ambar";
    }
    return {
      desde: ac.desde,
      hasta: ac.hasta,
      etiqueta: `${f}/1`,
      estado: est
    };
  });

  return renderizarGrafoSvg({
    anchoViewBox: 540,
    altoViewBox: 230,
    radioNodo: 19,
    dirigido: true,
    idPrefijo: "t4e4-red",
    nodos,
    aristas,
    descripcionAria: "Red de flujo N con capacidades 1 y flujos actuales f/c"
  });
}

function renderizarRedResidualSvg(estado) {
  const nodos = construirNodosSvg(false);
  const setBfs = new Set(estado.caminoBfs);

  const aristasResiduales = ACERAS_FISICAS.map((ac) => {
    const f = estado.flujoPorArista[ac.id] || 0;
    if (f === 0) {
      // Capacidad residual directa = 1
      return {
        desde: ac.desde,
        hasta: ac.hasta,
        etiqueta: "1",
        estado: setBfs.has(ac.id) ? "ambar" : "normal",
        punteada: false
      };
    }
    // Arista saturada: aparece arista residual inversa (v -> u) con capacidad 1
    return {
      desde: ac.hasta,
      hasta: ac.desde,
      etiqueta: "inv:1",
      estado: "primario",
      punteada: true
    };
  });

  return renderizarGrafoSvg({
    anchoViewBox: 540,
    altoViewBox: 230,
    radioNodo: 19,
    dirigido: true,
    idPrefijo: "t4e4-res",
    nodos,
    aristas: aristasResiduales,
    descripcionAria: "Red residual G_f mostrando aristas directas disponibles e inversas tras saturación"
  });
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT4E4();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const tieneR1 = estado.rutasConfirmadas.includes(1);
    const tieneR2 = estado.rutasConfirmadas.includes(2);

    const vistaGrafosHtml = estado.esMapaFisico
      ? `
        <div class="svg-caja">
          <div class="subtitulo-bloque">Grafo físico no dirigido (cada acera admite a lo más 1 hermano; la esquina x no tiene límite)</div>
          ${renderizarRedFlujoSvg(estado)}
        </div>
      `
      : `
        <div class="rejilla-flujo-dual">
          <div class="svg-caja">
            <div class="subtitulo-bloque">Red de flujo N (etiquetas f/c; cada acera tiene c = 1 en ambos sentidos)</div>
            ${renderizarRedFlujoSvg(estado)}
          </div>
          <div class="svg-caja">
            <div class="subtitulo-bloque">Red residual G<sub>f</sub> (sólida: directa disponible · punteada: inversa tras saturar)</div>
            ${renderizarRedResidualSvg(estado)}
          </div>
        </div>
      `;

    const notaCancelacionHtml = estado.mostrarNotaCancelacion
      ? `
        <div class="nota-flujo">
          <strong>Regla de cancelación de flujos opuestos:</strong> si un flujo enviara <code>1</code> por <code>(u, v)</code> y <code>1</code> por <code>(v, u)</code> sobre la misma acera física, ambos se cancelan a <code>0</code> sin alterar <code>|f|</code> ni la conservación en <code>u, v</code>. Así, tras cancelar, ninguna acera es pisada por los dos hermanos.
        </div>
      `
      : "";

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Flujo Máximo — Caminos Disjuntos en Aristas (Prof. López)</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica">Iteración FF: ${estado.iteracion} / 2</span>
              <span class="pildora-metrica pildora-metrica--ambar">Flujo |f| = ${estado.flujoTotal}</span>
              <span class="pildora-metrica ${estado.flujoTotal >= 2 ? "pildora-metrica--verde" : ""}">Veredicto: ${estado.veredicto}</span>
            </div>
            <div class="grupo-metricas">
              <span class="pildora-metrica pildora-metrica--verde">Aceras compartidas: 0</span>
              <span class="pildora-metrica">Esquinas compartidas: ${tieneR1 && tieneR2 ? "{x} (permitido)" : "∅"}</span>
            </div>
          </div>

          ${vistaGrafosHtml}

          <div class="rutas-flujo-grid">
            <div class="tarjeta-ruta ${tieneR1 ? "tarjeta-ruta--azul" : ""}">
              <div class="tarjeta-ruta__cabecera">
                <span>Hijo 1 (azul)</span>
                <span>${tieneR1 ? "Flujo 1 · 4 aceras" : "Pendiente"}</span>
              </div>
              <div class="tarjeta-ruta__camino">${tieneR1 ? "s → a → x → c → t" : "—"}</div>
            </div>

            <div class="tarjeta-ruta ${tieneR2 ? "tarjeta-ruta--verde" : ""}">
              <div class="tarjeta-ruta__cabecera">
                <span>Hijo 2 (verde)</span>
                <span>${tieneR2 ? "Flujo 1 · 4 aceras" : "Pendiente"}</span>
              </div>
              <div class="tarjeta-ruta__camino">${tieneR2 ? "s → b → x → d → t" : "—"}</div>
            </div>
          </div>

          ${notaCancelacionHtml}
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

export const configuracionT4E4 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT4E4,
  acerasFisicas: ACERAS_FISICAS
};
