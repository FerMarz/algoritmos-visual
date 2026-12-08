// ==========================================================================
// T4-E3.js — Actualizar flujo maximo al cambiar una capacidad en ±1 en O(n+E)
//            Modo 1: Decrementar c(u,v) en 1 (Caso B: arista saturada)
//            Modo 2: Incrementar c(u,v) en 1 (BFS unico en G_f)
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarGrafoSvg } from "../core/grafo_svg.js";

const NODOS_T4E3 = [
  { id: "s", etiqueta: "s", x: 58, y: 112 },
  { id: "u", etiqueta: "u", x: 210, y: 46 },
  { id: "v", etiqueta: "v", x: 210, y: 178 },
  { id: "t", etiqueta: "t", x: 362, y: 112 }
];

export const ARISTAS_T4E3 = [
  { id: "s-u", desde: "s", hasta: "u" },
  { id: "u-v", desde: "u", hasta: "v" },
  { id: "v-t", desde: "v", hasta: "t" },
  { id: "s-v", desde: "s", hasta: "v" }
];

const LINEAS_DECREMENTO = [
  "c'(u, v) ← c(u, v) - 1",
  "si f(u, v) ≤ c'(u, v) retornar f  // Caso A: no saturada, sigue optimo",
  "// Caso B: arista saturada (f(u,v) > c'(u,v)) -> 1) Reparar flujo",
  "si existe camino C: v → u en aristas con f > 0 entonces",
  "    restar 1 a e y a C; retornar f  // ciclo positivo, |f*| no cambia",
  "hallar P1: s → u y P2: v → t con BFS/DFS sobre aristas con f > 0",
  "restar 1 a P1, a e = (u, v) y a P2  // flujo valido f' con |f'| = |f*| - 1",
  "// 2) Intentar recuperar la unidad perdida en G_{f'}",
  "si BFS(G_{f'}, s, t) halla camino P entonces aumentar f' en 1 por P",
  "retornar flujo optimo actualizado  // O(n + E)"
];

const LINEAS_INCREMENTO = [
  "c'(u, v) ← c(u, v) + 1  // f sigue siendo valido",
  "sumar +1 a la capacidad residual directa de (u, v) en G_f",
  "P ← BFS(G_f, s, t)  // una sola busqueda en O(n + E)",
  "si existe P entonces aumentar f en Δ = 1 a lo largo de P",
  "retornar f  // por Flujo Max-Corte Min, |f*| sube a lo mas 1"
];

export function generarPasosDecrementoT4E3() {
  const capIni = { "s-u": 1, "u-v": 1, "v-t": 1, "s-v": 1 };
  const capBaj = { "s-u": 1, "u-v": 0, "v-t": 1, "s-v": 1 };

  const fIni = { "s-u": 1, "u-v": 1, "v-t": 1, "s-v": 0 };
  const fRep = { "s-u": 0, "u-v": 0, "v-t": 0, "s-v": 0 };
  const fFin = { "s-u": 0, "u-v": 0, "v-t": 1, "s-v": 1 };

  return [
    {
      titulo: "1. Flujo óptimo inicial f (|f*| = 1) saturando (u, v)",
      explicacionHtml: `
        <p>Partimos del flujo óptimo <code>f</code> de valor <strong><code>|f*| = 1</code></strong> por la ruta <code>s → u → v → t</code> (saturando <code>(u, v)</code> en <code>1/1</code>), con la vía alterna <code>(s, v)</code> libre (<code>0/1</code>).</p>
      `,
      linea: 1,
      estado: {
        modo: "decremento",
        fase: "Flujo inicial (|f*| = 1)",
        tipoFase: "primario",
        operacion: "c(u,v): 1 → 0",
        flujoTotal: 1,
        validez: { texto: "Válido", tipo: "verde" },
        busquedas: 0,
        capacidades: capIni,
        flujo: fIni,
        panelDerecho: "residual",
        destacadasRed: { "s-u": "primario", "u-v": "primario", "v-t": "primario" },
        destacadasAux: {},
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "2. Decremento c'(u, v) = 0 (Caso B — violación 1/0)",
      explicacionHtml: `
        <p>Al reducir <code>c(u, v)</code> de <code>1</code> a <code>0</code>, la arista <code>(u, v)</code> queda en <strong><code>1/0</code></strong> (<code>f &gt; c'</code>).</p>
        <p>No podemos restar <code>1</code> únicamente a <code>(u, v)</code> porque romperíamos la conservación de flujo en <code>u</code> y en <code>v</code>.</p>
      `,
      linea: [1, 3],
      estado: {
        modo: "decremento",
        fase: "Exceso en (u,v): 1/0",
        tipoFase: "rojo",
        operacion: "c(u,v): 1 → 0",
        flujoTotal: 1,
        validez: { texto: "Violación f > c'", tipo: "rojo" },
        busquedas: 0,
        capacidades: capBaj,
        flujo: fIni,
        panelDerecho: "positivo",
        destacadasRed: { "s-u": "primario", "u-v": "rojo", "v-t": "primario" },
        destacadasAux: { "u-v": "rojo" },
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "3. Reparar (1/3): buscar ciclo positivo C: v → u en G₊ (f > 0)",
      explicacionHtml: `
        <p>En el subgrafo de flujo positivo <code>G<sub>+</sub></code> (derecha, solo aristas con <code>f &gt; 0</code>), lanzamos un BFS desde <code>v</code> buscando llegar a <code>u</code>.</p>
        <p>Desde <code>v</code> solo podemos salir por <code>(v, t)</code> hacia <code>t</code> y no alcanzamos <code>u</code>: <strong>no existe ciclo positivo</strong> (<code>1</code> búsqueda).</p>
      `,
      linea: [4, 5],
      estado: {
        modo: "decremento",
        fase: "Reparar: sin ciclo v → u",
        tipoFase: "ambar",
        operacion: "c(u,v): 1 → 0",
        flujoTotal: 1,
        validez: { texto: "Violación f > c'", tipo: "rojo" },
        busquedas: 1,
        capacidades: capBaj,
        flujo: fIni,
        panelDerecho: "positivo",
        destacadasRed: { "s-u": "primario", "u-v": "rojo", "v-t": "ambar" },
        destacadasAux: { "v-t": "ambar", "u-v": "rojo" },
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "4. Reparar (2/3): hallar P₁: s → u y P₂: v → t en G₊",
      explicacionHtml: `
        <p>Al descartar el ciclo <code>v → u</code>, garantizamos que existen dos caminos disjuntos con flujo positivo: <strong><code>P₁ = (s → u)</code></strong> y <strong><code>P₂ = (v → t)</code></strong> (<code>3</code> búsquedas acumuladas).</p>
      `,
      linea: 6,
      estado: {
        modo: "decremento",
        fase: "Reparar: P₁=(s→u) y P₂=(v→t)",
        tipoFase: "ambar",
        operacion: "c(u,v): 1 → 0",
        flujoTotal: 1,
        validez: { texto: "Violación f > c'", tipo: "rojo" },
        busquedas: 3,
        capacidades: capBaj,
        flujo: fIni,
        panelDerecho: "positivo",
        destacadasRed: { "s-u": "ambar", "u-v": "rojo", "v-t": "ambar" },
        destacadasAux: { "s-u": "ambar", "u-v": "rojo", "v-t": "ambar" },
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "5. Reparar (3/3): restar 1 a P₁ ∪ {e} ∪ P₂ → flujo válido f' (|f'| = 0)",
      explicacionHtml: `
        <p>Restamos <code>1</code> unidad a lo largo de <code>s → u → v → t</code>. Obtenemos un flujo <strong>válido</strong> <code>f'</code> que respeta <code>c'(u,v) = 0</code> y la conservación en todos los nodos, con valor <strong><code>|f'| = 0</code></strong>.</p>
      `,
      linea: 7,
      estado: {
        modo: "decremento",
        fase: "Reparado: flujo válido |f'| = 0",
        tipoFase: "primario",
        operacion: "c(u,v): 1 → 0",
        flujoTotal: 0,
        validez: { texto: "Reparado (válido)", tipo: "primario" },
        busquedas: 3,
        capacidades: capBaj,
        flujo: fRep,
        panelDerecho: "residual",
        destacadasRed: { "u-v": "rojo" },
        destacadasAux: {},
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "6. Recuperar: BFS en G_{f'} halla la vía alterna s → v → t",
      explicacionHtml: `
        <p>Construimos la nueva red residual <code>G<sub>f'</sub></code> con <code>c'(u, v) = 0</code> (la arista <code>(u, v)</code> desaparece de <code>G<sub>f'</sub></code>).</p>
        <p>Un único BFS de <code>s</code> a <code>t</code> encuentra el camino de aumento <strong><code>s → v → t</code></strong> con cuello de botella <code>Δ = 1</code> (<code>4</code> búsquedas totales).</p>
      `,
      linea: [8, 9],
      estado: {
        modo: "decremento",
        fase: "Recuperar: BFS halla s → v → t",
        tipoFase: "ambar",
        operacion: "c(u,v): 1 → 0",
        flujoTotal: 0,
        validez: { texto: "Reparado (válido)", tipo: "primario" },
        busquedas: 4,
        capacidades: capBaj,
        flujo: fRep,
        panelDerecho: "residual",
        destacadasRed: { "u-v": "rojo", "s-v": "ambar", "v-t": "ambar" },
        destacadasAux: { "s-v": "ambar", "v-t": "ambar" },
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "7. Flujo óptimo recuperado: |f*| = 1 por s → v → t en O(n + E)",
      explicacionHtml: `
        <p>Enviamos <code>1</code> unidad por <code>s → v → t</code>: <code>f''(s,v)=1/1</code>, <code>f''(v,t)=1/1</code>, <code>f''(u,v)=0/0</code>, recuperando el óptimo <strong><code>|f*| = 1</code></strong> con a lo más 4 BFS/DFS → <strong>O(<var>n</var> + <var>E</var>)</strong>.</p>
      `,
      linea: [9, 10],
      estado: {
        modo: "decremento",
        fase: "Óptimo recuperado: |f*| = 1",
        tipoFase: "verde",
        operacion: "c(u,v): 1 → 0",
        flujoTotal: 1,
        validez: { texto: "Válido (óptimo)", tipo: "verde" },
        busquedas: 4,
        capacidades: capBaj,
        flujo: fFin,
        panelDerecho: "residual",
        destacadasRed: { "u-v": "rojo", "s-v": "verde", "v-t": "verde" },
        destacadasAux: {},
        mostrarNotaRapida: true
      }
    }
  ];
}

export function generarPasosIncrementoT4E3() {
  const capIni = { "s-u": 2, "u-v": 1, "v-t": 3, "s-v": 1 };
  const capSub = { "s-u": 2, "u-v": 2, "v-t": 3, "s-v": 1 };

  const fIni = { "s-u": 1, "u-v": 1, "v-t": 2, "s-v": 1 };
  const fFin = { "s-u": 2, "u-v": 2, "v-t": 3, "s-v": 1 };

  return [
    {
      titulo: "1. Flujo óptimo inicial f (|f*| = 2) con corte mínimo saturado",
      explicacionHtml: `
        <p>Con capacidades <code>(s,u):2, (u,v):1, (s,v):1, (v,t):3</code>, el flujo <code>|f*| = 2</code> es óptimo porque el corte <code>{s, u} | {v, t}</code> tiene capacidad exactamente <code>1 + 1 = 2</code> (no existe camino <code>s → t</code> en <code>G<sub>f</sub></code>).</p>
      `,
      linea: 1,
      estado: {
        modo: "incremento",
        fase: "Flujo inicial (|f*| = 2)",
        tipoFase: "primario",
        operacion: "c(u,v): 1 → 2",
        flujoTotal: 2,
        validez: { texto: "Válido (óptimo)", tipo: "verde" },
        busquedas: 0,
        capacidades: capIni,
        flujo: fIni,
        panelDerecho: "residual",
        destacadasRed: { "s-u": "primario", "u-v": "primario", "s-v": "primario", "v-t": "primario" },
        destacadasAux: {},
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "2. Incremento c'(u, v) = 2: f sigue válido y se abre (u, v) en G_f",
      explicacionHtml: `
        <p>Al subir <code>c(u, v)</code> de <code>1</code> a <code>2</code>, el flujo actual <code>f</code> sigue respetando todas las capacidades.</p>
        <p>En la red residual <code>G<sub>f</sub></code> (derecha) se habilita ahora la arista directa <strong><code>(u, v)</code> con capacidad residual <code>+1</code></strong>.</p>
      `,
      linea: [1, 2],
      estado: {
        modo: "incremento",
        fase: "c'(u,v) = 2 (+1 residual)",
        tipoFase: "ambar",
        operacion: "c(u,v): 1 → 2",
        flujoTotal: 2,
        validez: { texto: "Válido", tipo: "verde" },
        busquedas: 0,
        capacidades: capSub,
        flujo: fIni,
        panelDerecho: "residual",
        destacadasRed: { "u-v": "ambar" },
        destacadasAux: { "u-v": "ambar" },
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "3. Único BFS en G_f halla P = s → u → v → t (Δ = 1)",
      explicacionHtml: `
        <p>Ejecutamos <strong>una sola búsqueda BFS</strong> de <code>s</code> a <code>t</code> en <code>G<sub>f</sub></code>: encuentra el camino de aumento <strong><code>s → u → v → t</code></strong> con cuello de botella <code>Δ = min(1, 1, 1) = 1</code> (<code>1</code> búsqueda).</p>
      `,
      linea: 3,
      estado: {
        modo: "incremento",
        fase: "BFS halla s → u → v → t",
        tipoFase: "ambar",
        operacion: "c(u,v): 1 → 2",
        flujoTotal: 2,
        validez: { texto: "Válido", tipo: "verde" },
        busquedas: 1,
        capacidades: capSub,
        flujo: fIni,
        panelDerecho: "residual",
        destacadasRed: { "s-u": "ambar", "u-v": "ambar", "v-t": "ambar" },
        destacadasAux: { "s-u": "ambar", "u-v": "ambar", "v-t": "ambar" },
        mostrarNotaRapida: false
      }
    },
    {
      titulo: "4. Aumento en +1 → nuevo flujo óptimo |f*| = 3 en O(n + E)",
      explicacionHtml: `
        <p>Aumentamos <code>1</code> unidad por <code>s → u → v → t</code>: <code>f'(s,u)=2/2, f'(u,v)=2/2, f'(s,v)=1/1, f'(v,t)=3/3</code>, alcanzando <strong><code>|f*| = 3</code></strong>.</p>
        <p>Por Flujo Máximo–Corte Mínimo, subir una arista en <code>+1</code> incrementa cualquier corte en a lo más <code>1</code>, así que tras 1 aumento <code>f'</code> es garantizadamente óptimo en <strong>O(<var>n</var> + <var>E</var>)</strong>.</p>
      `,
      linea: [4, 5],
      estado: {
        modo: "incremento",
        fase: "Nuevo óptimo: |f*| = 3",
        tipoFase: "verde",
        operacion: "c(u,v): 1 → 2",
        flujoTotal: 3,
        validez: { texto: "Válido (óptimo)", tipo: "verde" },
        busquedas: 1,
        capacidades: capSub,
        flujo: fFin,
        panelDerecho: "residual",
        destacadasRed: { "s-u": "verde", "u-v": "verde", "v-t": "verde", "s-v": "primario" },
        destacadasAux: {},
        mostrarNotaRapida: false
      }
    }
  ];
}

function construirNodosSvg() {
  return NODOS_T4E3.map((n) => ({
    ...n,
    estado: n.id === "s" ? "primario" : n.id === "t" ? "verde" : "normal"
  }));
}

function renderizarRedPrincipalSvg(estado) {
  const aristas = ARISTAS_T4E3.map((ar) => {
    const f = estado.flujo[ar.id];
    const c = estado.capacidades[ar.id];
    const esRota = ar.id === "u-v" && c === 0;
    return {
      desde: ar.desde,
      hasta: ar.hasta,
      etiqueta: `${f}/${c}`,
      estado: estado.destacadasRed[ar.id] || (f > 0 ? "primario" : "normal"),
      punteada: esRota
    };
  });

  return renderizarGrafoSvg({
    anchoViewBox: 420,
    altoViewBox: 224,
    radioNodo: 19,
    dirigido: true,
    idPrefijo: "t4e3-red",
    nodos: construirNodosSvg(),
    aristas,
    descripcionAria: "Red de flujo N de 4 nodos con etiquetas f/c"
  });
}

function renderizarPanelDerechoSvg(estado) {
  if (estado.panelDerecho === "positivo") {
    // Subgrafo G_+ con solo aristas que llevan f > 0
    const aristasPos = ARISTAS_T4E3.filter((ar) => estado.flujo[ar.id] > 0).map((ar) => ({
      desde: ar.desde,
      hasta: ar.hasta,
      etiqueta: `f=${estado.flujo[ar.id]}`,
      estado: estado.destacadasAux[ar.id] || "primario",
      punteada: ar.id === "u-v"
    }));
    return renderizarGrafoSvg({
      anchoViewBox: 420,
      altoViewBox: 224,
      radioNodo: 19,
      dirigido: true,
      idPrefijo: "t4e3-aux",
      nodos: construirNodosSvg(),
      aristas: aristasPos,
      descripcionAria: "Subgrafo de flujo positivo G+ (f > 0) para reparar flujo"
    });
  }

  // Red residual G_f (aristas directas con c - f > 0 e inversas con f > 0)
  const aristasRes = [];
  ARISTAS_T4E3.forEach((ar) => {
    const f = estado.flujo[ar.id];
    const c = estado.capacidades[ar.id];
    const capDir = c - f;
    const tieneAmbas = capDir > 0 && f > 0;
    const curva = tieneAmbas ? 24 : 0;

    if (capDir > 0) {
      aristasRes.push({
        desde: ar.desde,
        hasta: ar.hasta,
        etiqueta: `+${capDir}`,
        estado: estado.destacadasAux[ar.id] || "normal",
        punteada: false,
        curva
      });
    }
    if (f > 0) {
      aristasRes.push({
        desde: ar.hasta,
        hasta: ar.desde,
        etiqueta: `inv:${f}`,
        estado: "primario",
        punteada: true,
        curva
      });
    }
    if (c === 0 && f === 0) {
      aristasRes.push({
        desde: ar.desde,
        hasta: ar.hasta,
        etiqueta: "0 (elim.)",
        estado: "atenuado",
        punteada: true
      });
    }
  });

  return renderizarGrafoSvg({
    anchoViewBox: 420,
    altoViewBox: 224,
    radioNodo: 19,
    dirigido: true,
    idPrefijo: "t4e3-aux",
    nodos: construirNodosSvg(),
    aristas: aristasRes,
    descripcionAria: "Red residual G_f con aristas directas e inversas"
  });
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  let modoActivo = "decremento";

  lienzo.innerHTML = `
    <div class="panel__cabecera">
      <h2 class="panel__titulo">Actualizar Flujo Máximo ante Cambio ±1 en O(n + E)</h2>
      <span class="pildora-fase" data-rol="badge-fase">Decremento −1</span>
    </div>
    <div class="tabs-escenario" role="tablist" aria-label="Selector de cambio de capacidad">
      <button type="button" class="tab-escenario activo" data-modo="decremento" role="tab" aria-selected="true">
        Modo 1: Decrementar c(u,v) en 1 (Caso B saturada)
      </button>
      <button type="button" class="tab-escenario" data-modo="incremento" role="tab" aria-selected="false">
        Modo 2: Incrementar c(u,v) en 1 (BFS único)
      </button>
    </div>
    <div class="lienzo-cuerpo" data-rol="cuerpo-t4e3"></div>
  `;

  const badgeFase = lienzo.querySelector('[data-rol="badge-fase"]');
  const cuerpo = lienzo.querySelector('[data-rol="cuerpo-t4e3"]');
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

    const claseValidez =
      estado.validez.tipo === "verde"
        ? "pildora-metrica pildora-metrica--verde"
        : estado.validez.tipo === "rojo"
          ? "pildora-metrica pildora-metrica--rojo"
          : "pildora-metrica pildora-metrica--ambar";

    const tituloDer =
      estado.panelDerecho === "positivo"
        ? "Subgrafo de flujo positivo G₊ (solo aristas con f > 0)"
        : "Red residual G_f (sólida: directa disponible · punteada: inversa)";

    const notaRapidaHtml = estado.mostrarNotaRapida
      ? `
        <div class="nota-flujo">
          <strong>Casos rápidos del decremento −1:</strong>
          (1) <em>Caso A (no saturada, <code>f(e) &lt; c(e)</code>):</em> <code>f</code> sigue válido y óptimo sin ejecutar ningún BFS.
          (2) <em>Si existiera ciclo positivo <code>C: v → u</code>:</em> restar <code>1</code> a <code>C ∪ {e}</code> repara el exceso dejando <code>|f*|</code> intacto (ya óptimo sin paso de recuperación).
        </div>
      `
      : "";

    cuerpo.innerHTML = `
      <div class="lienzo-pila">
        <div class="lienzo-cabecera-meta">
          <div class="grupo-metricas">
            <span class="pildora-metrica pildora-metrica--ambar">${estado.operacion}</span>
            <span class="pildora-metrica">Flujo |f| = ${estado.flujoTotal}</span>
            <span class="${claseValidez}">Estado: ${estado.validez.texto}</span>
            <span class="pildora-metrica">BFS/DFS usados: ${estado.busquedas}</span>
          </div>
        </div>

        <div class="rejilla-flujo-dual">
          <div class="svg-caja">
            <div class="subtitulo-bloque">Red de flujo N (etiquetas f/c)</div>
            ${renderizarRedPrincipalSvg(estado)}
          </div>
          <div class="svg-caja">
            <div class="subtitulo-bloque">${tituloDer}</div>
            ${renderizarPanelDerechoSvg(estado)}
          </div>
        </div>

        ${notaRapidaHtml}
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

    const esInc = clave === "incremento";
    return crearStepper({
      contenedorControles: controles,
      contenedorExplicacion: explicacion,
      contenedorPseudocodigo: pseudocodigo,
      lineasPseudocodigo: esInc ? LINEAS_INCREMENTO : LINEAS_DECREMENTO,
      pasos: esInc ? generarPasosIncrementoT4E3() : generarPasosDecrementoT4E3(),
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

  return montarModo("decremento");
}

export const configuracionT4E3 = {
  lineasDecremento: LINEAS_DECREMENTO,
  lineasIncremento: LINEAS_INCREMENTO,
  generarPasosDecremento: generarPasosDecrementoT4E3,
  generarPasosIncremento: generarPasosIncrementoT4E3
};
