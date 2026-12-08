// ==========================================================================
// T4-E5.js — Deteccion de ciclos en grafica dirigida (DFS con 3 colores)
//            Caso 1: DAG convergente (sin ciclo) | Caso 2: Ciclo de 3 nodos
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarGrafoSvg } from "../core/grafo_svg.js";

const POSICIONES_NODOS = [
  { id: "1", x: 95, y: 120 },
  { id: "2", x: 265, y: 55 },
  { id: "3", x: 265, y: 185 }
];

const ARISTAS_DAG = [
  { desde: "1", hasta: "2" },
  { desde: "2", hasta: "3" },
  { desde: "1", hasta: "3" }
];

const ARISTAS_CICLO = [
  { desde: "1", hasta: "2" },
  { desde: "2", hasta: "3" },
  { desde: "3", hasta: "1" }
];

const LINEAS_PSEUDOCODIGO = [
  "inicializar color[v] ← Blanco para todo v ∈ V",
  "para cada v ∈ V hacer",
  "    si color[v] == Blanco y dfsCiclo(v) retornar Verdadero",
  "funcion dfsCiclo(u):",
  "    color[u] ← Gris  // entra a la pila activa",
  "    para cada vecino saliente w de u hacer",
  "        si color[w] == Gris retornar Verdadero  // arista de retroceso",
  "        si color[w] == Blanco y dfsCiclo(w) retornar Verdadero",
  "        // si color[w] == Negro, se ignora (rama cerrada sin ciclos)",
  "    color[u] ← Negro  // sale de la pila",
  "    retornar Falso"
];

export function generarPasosDagT4E5() {
  return [
    {
      titulo: "DAG: todos los vértices inician en Blanco",
      explicacionHtml: `
        <p>En la gráfica dirigida convergente (<code>1 → 2</code>, <code>2 → 3</code>, <code>1 → 3</code>) inicializamos todos los nodos en <strong>Blanco</strong>.</p>
      `,
      linea: 1,
      estado: {
        caso: "dag",
        colores: { 1: "Blanco", 2: "Blanco", 3: "Blanco" },
        pila: [],
        aristaActiva: null,
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Inicio (Blanco)",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Entra a 1 → color[1] ← Gris",
      explicacionHtml: `
        <p>Iniciamos <code>dfsCiclo(1)</code>: pintamos <code>1</code> de <strong>Gris</strong> y lo apilamos (<code>pila = [1]</code>).</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        caso: "dag",
        colores: { 1: "Gris", 2: "Blanco", 3: "Blanco" },
        pila: ["1"],
        aristaActiva: null,
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Explorando 1 (Gris)",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Explora 1 → 2: entra a 2 (Gris)",
      explicacionHtml: `
        <p>Desde <code>1</code> seguimos la arista <code>1 → 2</code>. Como <code>2</code> está Blanco, entra a la pila como <strong>Gris</strong> (<code>pila = [1, 2]</code>).</p>
      `,
      linea: [5, 6, 8],
      estado: {
        caso: "dag",
        colores: { 1: "Gris", 2: "Gris", 3: "Blanco" },
        pila: ["1", "2"],
        aristaActiva: "1-2",
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Explorando 2 (Gris)",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Explora 2 → 3: entra a 3 (Gris)",
      explicacionHtml: `
        <p>Desde <code>2</code> seguimos <code>2 → 3</code>. <code>3</code> pasa a <strong>Gris</strong> (<code>pila = [1, 2, 3]</code>).</p>
      `,
      linea: [5, 6, 8],
      estado: {
        caso: "dag",
        colores: { 1: "Gris", 2: "Gris", 3: "Gris" },
        pila: ["1", "2", "3"],
        aristaActiva: "2-3",
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Explorando 3 (Gris)",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Nodo 3 termina sin vecinos → pasa a Negro",
      explicacionHtml: `
        <p><code>3</code> no tiene aristas salientes: lo cerramos pintándolo de <strong>Negro</strong> y sale de la pila (<code>pila = [1, 2]</code>).</p>
      `,
      linea: [10, 11],
      estado: {
        caso: "dag",
        colores: { 1: "Gris", 2: "Gris", 3: "Negro" },
        pila: ["1", "2"],
        aristaActiva: null,
        estadoAristaActiva: "verde",
        resultado: null,
        fase: "3 cerrado (Negro)",
        tipoFase: "verde"
      }
    },
    {
      titulo: "Nodo 2 termina sus vecinos → pasa a Negro",
      explicacionHtml: `
        <p><code>2</code> ya exploró todos sus vecinos sin hallar ciclos: pasa a <strong>Negro</strong> y sale de la pila (<code>pila = [1]</code>).</p>
      `,
      linea: [10, 11],
      estado: {
        caso: "dag",
        colores: { 1: "Gris", 2: "Negro", 3: "Negro" },
        pila: ["1"],
        aristaActiva: null,
        estadoAristaActiva: "verde",
        resultado: null,
        fase: "2 cerrado (Negro)",
        tipoFase: "verde"
      }
    },
    {
      titulo: "1 inspecciona 1 → 3: ¡3 está Negro (NO es ciclo)!",
      explicacionHtml: `
        <p>De vuelta en <code>1</code>, inspeccionamos la arista <code>1 → 3</code>. <code>3</code> ya fue visitado, pero está <strong>Negro</strong> (cerrado), no Gris.</p>
        <p>Por eso se ignora correctamente: un DFS ingenuo de 2 colores (solo booleano <em>visitado</em>) habría reportado un falso ciclo aquí.</p>
      `,
      linea: [6, 9],
      estado: {
        caso: "dag",
        colores: { 1: "Gris", 2: "Negro", 3: "Negro" },
        pila: ["1"],
        aristaActiva: "1-3",
        estadoAristaActiva: "verde",
        resultado: null,
        fase: "1→3 apunta a Negro (OK)",
        tipoFase: "verde"
      }
    },
    {
      titulo: "1 pasa a Negro → retorna Falso (sin ciclos)",
      explicacionHtml: `
        <p><code>1</code> concluye sin detectar aristas hacia nodos Grises y pasa a <strong>Negro</strong>. Todos los nodos terminaron en Negro → retorna <strong><code>Falso</code></strong>.</p>
      `,
      linea: [10, 11],
      estado: {
        caso: "dag",
        colores: { 1: "Negro", 2: "Negro", 3: "Negro" },
        pila: [],
        aristaActiva: null,
        estadoAristaActiva: "verde",
        resultado: false,
        fase: "Resultado: Falso (es DAG)",
        tipoFase: "verde"
      }
    }
  ];
}

export function generarPasosCicloT4E5() {
  return [
    {
      titulo: "Ciclo: todos los vértices inician en Blanco",
      explicacionHtml: `
        <p>En la gráfica con aristas <code>1 → 2</code>, <code>2 → 3</code>, <code>3 → 1</code>, todos los nodos inician en <strong>Blanco</strong>.</p>
      `,
      linea: 1,
      estado: {
        caso: "ciclo",
        colores: { 1: "Blanco", 2: "Blanco", 3: "Blanco" },
        pila: [],
        aristaActiva: null,
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Inicio (Blanco)",
        tipoFase: "primario"
      }
    },
    {
      titulo: "Entra a 1 → color[1] ← Gris",
      explicacionHtml: `
        <p>Iniciamos <code>dfsCiclo(1)</code>: <code>1</code> pasa a <strong>Gris</strong> (<code>pila = [1]</code>).</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        caso: "ciclo",
        colores: { 1: "Gris", 2: "Blanco", 3: "Blanco" },
        pila: ["1"],
        aristaActiva: null,
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Explorando 1 (Gris)",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Explora 1 → 2: entra a 2 (Gris)",
      explicacionHtml: `
        <p>Seguimos <code>1 → 2</code>: <code>2</code> pasa a <strong>Gris</strong> (<code>pila = [1, 2]</code>).</p>
      `,
      linea: [5, 6, 8],
      estado: {
        caso: "ciclo",
        colores: { 1: "Gris", 2: "Gris", 3: "Blanco" },
        pila: ["1", "2"],
        aristaActiva: "1-2",
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Explorando 2 (Gris)",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "Explora 2 → 3: entra a 3 (Gris)",
      explicacionHtml: `
        <p>Seguimos <code>2 → 3</code>: <code>3</code> pasa a <strong>Gris</strong> (<code>pila = [1, 2, 3]</code>).</p>
      `,
      linea: [5, 6, 8],
      estado: {
        caso: "ciclo",
        colores: { 1: "Gris", 2: "Gris", 3: "Gris" },
        pila: ["1", "2", "3"],
        aristaActiva: "2-3",
        estadoAristaActiva: "ambar",
        resultado: null,
        fase: "Explorando 3 (Gris)",
        tipoFase: "ambar"
      }
    },
    {
      titulo: "¡Arista de retroceso 3 → 1 hacia nodo Gris!",
      explicacionHtml: `
        <p>Desde <code>3</code> inspeccionamos <code>3 → 1</code>: el nodo <strong><code>1</code> está Gris</strong> (sigue activo en la pila <code>[1, 2, 3]</code>).</p>
        <p>Eso garantiza la existencia del ciclo dirigido <code>1 → 2 → 3 → 1</code>.</p>
      `,
      linea: [6, 7],
      estado: {
        caso: "ciclo",
        colores: { 1: "Gris", 2: "Gris", 3: "Gris" },
        pila: ["1", "2", "3"],
        aristaActiva: "3-1",
        estadoAristaActiva: "rojo",
        aristaRetroceso: "3-1",
        resultado: null,
        fase: "Arista de retroceso (Ciclo)",
        tipoFase: "rojo"
      }
    },
    {
      titulo: "Resultado: retorna Verdadero (ciclo detectado)",
      explicacionHtml: `
        <p>El algoritmo se detiene de inmediato y devuelve <strong><code>Verdadero</code></strong> al detectar la arista de retroceso <code>3 → 1</code> hacia el ancestro Gris <code>1</code>.</p>
      `,
      linea: [3, 7],
      estado: {
        caso: "ciclo",
        colores: { 1: "Gris", 2: "Gris", 3: "Gris" },
        pila: ["1", "2", "3"],
        aristaActiva: "3-1",
        estadoAristaActiva: "rojo",
        aristaRetroceso: "3-1",
        resultado: true,
        fase: "Resultado: Verdadero (Ciclo)",
        tipoFase: "rojo"
      }
    }
  ];
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  let casoActivo = "dag";

  lienzo.innerHTML = `
    <div class="panel__cabecera">
      <h2 class="panel__titulo">DFS de 3 Colores — Detección de Ciclos</h2>
      <span class="pildora-fase" data-rol="badge-fase">DAG</span>
    </div>
    <div class="tabs-escenario" role="tablist" aria-label="Selector de grafica dirigida">
      <button type="button" class="tab-escenario activo" data-caso="dag" role="tab" aria-selected="true">
        Caso 1: DAG convergente (sin ciclo)
      </button>
      <button type="button" class="tab-escenario" data-caso="ciclo" role="tab" aria-selected="false">
        Caso 2: Ciclo dirigido de 3 nodos
      </button>
    </div>
    <div class="lienzo-cuerpo" data-rol="cuerpo-dfs"></div>
  `;

  const badgeFase = lienzo.querySelector('[data-rol="badge-fase"]');
  const cuerpo = lienzo.querySelector('[data-rol="cuerpo-dfs"]');
  const botonesTab = Array.from(lienzo.querySelectorAll(".tab-escenario[data-caso]"));

  function mapearEstadoNodo(nombreColor) {
    if (nombreColor === "Gris") return "gris";
    if (nombreColor === "Negro") return "negro";
    return "blanco";
  }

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

    const aristasBase = estado.caso === "ciclo" ? ARISTAS_CICLO : ARISTAS_DAG;
    const nodosSvg = POSICIONES_NODOS.map((n) => ({
      ...n,
      estado: mapearEstadoNodo(estado.colores[n.id]),
      subetiqueta: estado.colores[n.id]
    }));

    const aristasSvg = aristasBase.map((ar) => {
      const clave = `${ar.desde}-${ar.hasta}`;
      const esActiva = estado.aristaActiva === clave;
      return {
        ...ar,
        estado: esActiva ? estado.estadoAristaActiva : "normal",
        etiqueta: esActiva && estado.estadoAristaActiva === "rojo" ? "retroceso" : ""
      };
    });

    const pilaHtml =
      estado.pila.length > 0
        ? estado.pila.map((id) => `<span class="ficha-elemento">nodo ${id}</span>`).join("")
        : `<span class="ficha-elemento--vacio">Pila vacía ([])</span>`;

    const filasTabla = ["1", "2", "3"]
      .map((id) => {
        const col = estado.colores[id];
        const cls = col === "Gris" ? "celda-calculada" : col === "Negro" ? "celda-optima" : "";
        return `<tr><th>Nodo ${id}</th><td class="${cls}">${col}</td></tr>`;
      })
      .join("");

    cuerpo.innerHTML = `
      <div class="layout-grafo-doble">
        <div class="svg-caja">
          ${renderizarGrafoSvg({
            anchoViewBox: 360,
            altoViewBox: 245,
            radioNodo: 21,
            dirigido: true,
            idPrefijo: "dfs3",
            nodos: nodosSvg,
            aristas: aristasSvg,
            descripcionAria: "Gráfica dirigida de 3 nodos con DFS de 3 colores"
          })}
          <div class="leyenda-svg">
            <span class="leyenda-item"><span class="leyenda-muestra"></span>Blanco (sin visitar)</span>
            <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--ambar"></span>Gris (en pila)</span>
            <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--verde"></span>Negro (cerrado)</span>
            <span class="leyenda-item"><span class="leyenda-muestra leyenda-muestra--rojo"></span>Retroceso (ciclo)</span>
          </div>
        </div>

        <div class="panel-lateral-lienzo">
          <div>
            <div class="subtitulo-bloque">Pila de recursión activa</div>
            <div class="heap-nodos">${pilaHtml}</div>
          </div>
          <div>
            <div class="subtitulo-bloque">Tabla de colores</div>
            <table class="tabla-dp">
              <tbody>${filasTabla}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function montarCaso(clave) {
    casoActivo = clave;
    botonesTab.forEach((btn) => {
      const activo = btn.getAttribute("data-caso") === clave;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-selected", activo ? "true" : "false");
    });

    return crearStepper({
      contenedorControles: controles,
      contenedorExplicacion: explicacion,
      contenedorPseudocodigo: pseudocodigo,
      lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
      pasos: clave === "ciclo" ? generarPasosCicloT4E5() : generarPasosDagT4E5(),
      alRenderizarEstado: renderizarEstado
    });
  }

  botonesTab.forEach((btn) => {
    btn.addEventListener("click", () => {
      const destino = btn.getAttribute("data-caso");
      if (destino && destino !== casoActivo) {
        montarCaso(destino);
      }
    });
  });

  return montarCaso("dag");
}

export const configuracionT4E5 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasosDag: generarPasosDagT4E5,
  generarPasosCiclo: generarPasosCicloT4E5
};
