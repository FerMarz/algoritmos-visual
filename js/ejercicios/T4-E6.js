// ==========================================================================
// T4-E6.js — Subarbol inducido de un MST (demostracion "cortar y pegar")
//            Instancia: V={a,b,c,d}, V'={a,b,c}, w(T)=6, w(T')=5, w(S)=4 -> 5<6
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarGrafoSvg } from "../core/grafo_svg.js";

const NODOS_T4E6 = [
  { id: "a", x: 115, y: 66 },
  { id: "b", x: 115, y: 184 },
  { id: "c", x: 285, y: 125 },
  { id: "d", x: 455, y: 125 }
];

const REGION_V_PRIMA_SVG = `
  <rect x="64" y="24" width="262" height="202" rx="18"
        fill="var(--color-primario-fondo)" stroke="var(--color-primario)"
        stroke-width="1.6" stroke-dasharray="6 4" opacity="0.65" />
  <text x="78" y="42" font-size="10.5" font-weight="800" fill="var(--color-primario-texto)">Región inducida V' = {a, b, c}</text>
  <text x="455" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="var(--texto-tenue)">fuera de V'</text>
`;

const LINEAS_PSEUDOCODIGO = [
  "Hipotesis: T es MST de G y T' (inducido por V') es un arbol",
  "Supongamos por contradiccion que existe arbol S de G' con w(S) < w(T')",
  "// Cortar y pegar sobre T:",
  "E(T_nuevo) ← (E(T) ∖ E(T')) ∪ E(S)",
  "1) Conteo: |E(T_nuevo)| = |E(T)| - (|V'|-1) + (|V'|-1) = |V| - 1",
  "2) Conectividad: cada arista de T' se sustituye por su camino en S",
  "3) Peso: w(T_nuevo) = w(T) - w(T') + w(S) < w(T)  // ¡Contradiccion!",
  "Conclusion: T' es necesariamente un MST de G'"
];

export function generarPasosT4E6() {
  return [
    {
      titulo: "1. Partimos del MST T sobre V = {a, b, c, d}",
      explicacionHtml: `
        <p>Sea <code>T = {(a,b):2, (b,c):3, (c,d):1}</code> un árbol generador mínimo de <code>G</code> con peso total <strong><code>w(T) = 6</code></strong>.</p>
      `,
      linea: 1,
      estado: {
        fase: "MST T inicial (w = 6)",
        tipoFase: "primario",
        mostrarRegion: false,
        aristas: [
          { desde: "a", hasta: "b", etiqueta: 2, estado: "primario" },
          { desde: "b", hasta: "c", etiqueta: 3, estado: "primario" },
          { desde: "c", hasta: "d", etiqueta: 1, estado: "primario" }
        ],
        nodosEstado: { a: "primario", b: "primario", c: "primario", d: "primario" },
        balances: {
          aristas: { valor: "|E(T)| = 3 = |V|−1", detalle: "Árbol generador válido de G", tipo: "ok" },
          conectividad: { valor: "Conexo sobre V", detalle: "b → c → d conectado en T", tipo: "ok" },
          peso: { valor: "w(T) = 6", detalle: "2 + 3 + 1 = 6 (mínimo en G)", tipo: "ok" }
        },
        metricas: { wT: 6, wTPrima: 5, wS: 4, wTNuevo: null },
        aristasTNuevo: null
      }
    },
    {
      titulo: "2. Región V' = {a, b, c} y subárbol inducido T'",
      explicacionHtml: `
        <p>Consideramos el subconjunto <code>V' = {a, b, c}</code>. La subgráfica inducida <code>T' = {(a,b):2, (b,c):3}</code> es un árbol sobre <code>V'</code> de peso <strong><code>w(T') = 5</code></strong>.</p>
        <p>La arista puente <code>(c, d): 1</code> tiene un extremo fuera de <code>V'</code>.</p>
      `,
      linea: 1,
      estado: {
        fase: "Subárbol inducido T' (w = 5)",
        tipoFase: "primario",
        mostrarRegion: true,
        aristas: [
          { desde: "a", hasta: "b", etiqueta: "2 (T')", estado: "ambar" },
          { desde: "b", hasta: "c", etiqueta: "3 (T')", estado: "ambar" },
          { desde: "c", hasta: "d", etiqueta: "1 (puente)", estado: "primario" }
        ],
        nodosEstado: { a: "ambar", b: "ambar", c: "ambar", d: "primario" },
        balances: {
          aristas: { valor: "|E(T')| = 2 = |V'|−1", detalle: "1 arista fuera de T': (c,d)", tipo: "ambar" },
          conectividad: { valor: "T' conexo en V'", detalle: "Conecta {a, b, c} sin ciclos", tipo: "ok" },
          peso: { valor: "w(T') = 5", detalle: "2 + 3 = 5 dentro de V'", tipo: "ambar" }
        },
        metricas: { wT: 6, wTPrima: 5, wS: 4, wTNuevo: null },
        aristasTNuevo: null
      }
    },
    {
      titulo: "3. Hipótesis de contradicción: existe S más barato (w(S) = 4)",
      explicacionHtml: `
        <p>Supongamos que <code>T'</code> no fuera MST de <code>G'</code>: entonces existiría otro árbol generador <code>S = {(a,b):2, (a,c):2}</code> en <code>G'</code> con peso <strong><code>w(S) = 4 &lt; 5 = w(T')</code></strong>.</p>
      `,
      linea: 2,
      estado: {
        fase: "Hipótesis: w(S) = 4 < w(T') = 5",
        tipoFase: "ambar",
        mostrarRegion: true,
        aristas: [
          { desde: "a", hasta: "b", etiqueta: 2, estado: "verde" },
          { desde: "b", hasta: "c", etiqueta: "3 (T')", estado: "ambar", punteada: true },
          { desde: "a", hasta: "c", etiqueta: "2 (S)", estado: "verde", punteada: true },
          { desde: "c", hasta: "d", etiqueta: 1, estado: "primario" }
        ],
        nodosEstado: { a: "verde", b: "verde", c: "verde", d: "primario" },
        balances: {
          aristas: { valor: "|E(S)| = 2 = |V'|−1", detalle: "Mismo número de aristas que T'", tipo: "ok" },
          conectividad: { valor: "S conexo en V'", detalle: "También conecta {a, b, c}", tipo: "ok" },
          peso: { valor: "w(S) = 4 < 5", detalle: "2 + 2 = 4 < w(T') = 5", tipo: "ambar" }
        },
        metricas: { wT: 6, wTPrima: 5, wS: 4, wTNuevo: null },
        aristasTNuevo: null
      }
    },
    {
      titulo: "4. Cortar: arrancar E(T') de T",
      explicacionHtml: `
        <p>Quitamos de <code>T</code> todas las aristas de <code>T'</code> (<code>(a,b)</code> y <code>(b,c)</code>).</p>
        <p>Solo sobreviven las aristas de <code>E(T) ∖ E(T')</code>, es decir <code>(c, d): 1</code>, que tiene al menos un extremo fuera de <code>V'</code> (por lo que es disjunta de <code>E(S)</code>).</p>
      `,
      linea: [3, 4],
      estado: {
        fase: "Cortar: E(T) ∖ E(T')",
        tipoFase: "rojo",
        mostrarRegion: true,
        aristas: [
          { desde: "a", hasta: "b", etiqueta: "2 (corte)", estado: "rojo", punteada: true },
          { desde: "b", hasta: "c", etiqueta: "3 (corte)", estado: "rojo", punteada: true },
          { desde: "c", hasta: "d", etiqueta: "1 (queda)", estado: "primario" }
        ],
        nodosEstado: { a: "atenuado", b: "atenuado", c: "primario", d: "primario" },
        balances: {
          aristas: { valor: "3 − 2 = 1 arista", detalle: "Queda solo puente (c,d)", tipo: "ambar" },
          conectividad: { valor: "Temporalmente cortado", detalle: "a y b aislados al cortar T'", tipo: "ambar" },
          peso: { valor: "6 − 5 = 1", detalle: "Peso restante fuera de V'", tipo: "ambar" }
        },
        metricas: { wT: 6, wTPrima: 5, wS: 4, wTNuevo: null },
        aristasTNuevo: null
      }
    },
    {
      titulo: "5. Pegar (soldar): insertar E(S) formando T_nuevo",
      explicacionHtml: `
        <p>Soldamos <code>E(S) = {(a,b):2, (a,c):2}</code> con <code>(c,d):1</code> para obtener <strong><code>T<sub>nuevo</sub></code></strong>.</p>
        <p>Como los conjuntos son disjuntos, <code>|E(T<sub>nuevo</sub>)| = 3 − 2 + 2 = 3 = |V| − 1</code>.</p>
      `,
      linea: [4, 5],
      estado: {
        fase: "Pegar: T_nuevo = (T∖T') ∪ S",
        tipoFase: "verde",
        mostrarRegion: true,
        aristas: [
          { desde: "a", hasta: "b", etiqueta: "2 (S)", estado: "verde" },
          { desde: "a", hasta: "c", etiqueta: "2 (S)", estado: "verde" },
          { desde: "c", hasta: "d", etiqueta: 1, estado: "primario" }
        ],
        nodosEstado: { a: "verde", b: "verde", c: "verde", d: "primario" },
        balances: {
          aristas: { valor: "|E(T_nuevo)| = 3", detalle: "3 − 2 + 2 = |V| − 1 ✓", tipo: "ok" },
          conectividad: { valor: "Por verificar", detalle: "Comprobando rutas en T_nuevo", tipo: "ambar" },
          peso: { valor: "w(T_nuevo) = 5", detalle: "6 − 5 + 4 = 5", tipo: "ambar" }
        },
        metricas: { wT: 6, wTPrima: 5, wS: 4, wTNuevo: 5 },
        aristasTNuevo: [["a", "b"], ["a", "c"], ["c", "d"]]
      }
    },
    {
      titulo: "6. Verificar conectividad: re-enrutamiento b → a → c → d",
      explicacionHtml: `
        <p>Cualquier camino en <code>T</code> (como <code>b → c → d</code>) sigue existiendo en <code>T<sub>nuevo</sub></code>: la arista <code>(b, c) ∈ T'</code> se sustituye por el camino <code>b — a — c</code> dentro de <code>S</code>.</p>
        <p>Al ser conexo sobre <code>V</code> y tener <code>|V| − 1 = 3</code> aristas, <code>T<sub>nuevo</sub></code> es un <strong>árbol generador válido de todo G</strong>.</p>
      `,
      linea: 6,
      estado: {
        fase: "Conectividad garantizada ✓",
        tipoFase: "verde",
        mostrarRegion: true,
        aristas: [
          { desde: "a", hasta: "b", etiqueta: "2 (ruta)", estado: "ambar" },
          { desde: "a", hasta: "c", etiqueta: "2 (ruta)", estado: "ambar" },
          { desde: "b", hasta: "c", etiqueta: "antes", estado: "atenuado", punteada: true },
          { desde: "c", hasta: "d", etiqueta: "1 (ruta)", estado: "ambar" }
        ],
        nodosEstado: { a: "ambar", b: "ambar", c: "ambar", d: "ambar" },
        balances: {
          aristas: { valor: "|E(T_nuevo)| = 3", detalle: "Exactamente |V| − 1 ✓", tipo: "ok" },
          conectividad: { valor: "b → a → c → d ✓", detalle: "Todo par en V sigue conectado", tipo: "ok" },
          peso: { valor: "w(T_nuevo) = 5", detalle: "Árbol generador válido de G", tipo: "ambar" }
        },
        metricas: { wT: 6, wTPrima: 5, wS: 4, wTNuevo: 5 },
        aristasTNuevo: [["a", "b"], ["a", "c"], ["c", "d"]]
      }
    },
    {
      titulo: "7. ¡Contradicción! w(T_nuevo) = 5 < 6 = w(T)",
      explicacionHtml: `
        <p>Obtuvimos un árbol generador de todo <code>G</code> con peso <strong><code>w(T<sub>nuevo</sub>) = 6 − 5 + 4 = 5 &lt; 6 = w(T)</code></strong>, lo cual contradice que <code>T</code> era un MST de <code>G</code>.</p>
        <p><strong>Conclusión:</strong> no puede existir ningún <code>S</code> más barato; <code>T'</code> es necesariamente un MST de <code>G'</code>.</p>
      `,
      linea: [7, 8],
      estado: {
        fase: "¡Contradicción! 5 < 6 ⇒ T' es MST",
        tipoFase: "rojo",
        mostrarRegion: true,
        aristas: [
          { desde: "a", hasta: "b", etiqueta: 2, estado: "verde" },
          { desde: "a", hasta: "c", etiqueta: 2, estado: "verde" },
          { desde: "c", hasta: "d", etiqueta: 1, estado: "primario" }
        ],
        nodosEstado: { a: "verde", b: "verde", c: "verde", d: "primario" },
        balances: {
          aristas: { valor: "|E(T_nuevo)| = 3 ✓", detalle: "Árbol generador válido", tipo: "ok" },
          conectividad: { valor: "Conexo sobre V ✓", detalle: "Todos los vértices unidos", tipo: "ok" },
          peso: { valor: "5 < 6 ¡Contradicción!", detalle: "T era MST de G (w = 6)", tipo: "rojo" }
        },
        metricas: { wT: 6, wTPrima: 5, wS: 4, wTNuevo: 5 },
        aristasTNuevo: [["a", "b"], ["a", "c"], ["c", "d"]]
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
  const pasos = generarPasosT4E6();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : estado.tipoFase === "rojo"
            ? "pildora-fase pildora-fase--rojo"
            : "pildora-fase";

    const nodosSvg = NODOS_T4E6.map((n) => ({
      ...n,
      estado: estado.nodosEstado[n.id] || "normal"
    }));

    const tarjeta = (titulo, b) => `
      <div class="tarjeta-balance tarjeta-balance--${b.tipo}">
        <span class="tarjeta-balance__titulo">${titulo}</span>
        <span class="tarjeta-balance__valor">${b.valor}</span>
        <span class="tarjeta-balance__detalle">${b.detalle}</span>
      </div>
    `;

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Demostración "Cortar y Pegar" — Subárbol Inducido de MST</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="svg-caja">
            ${renderizarGrafoSvg({
              anchoViewBox: 540,
              altoViewBox: 244,
              radioNodo: 21,
              dirigido: false,
              idPrefijo: "cortar-pegar",
              nodos: nodosSvg,
              aristas: estado.aristas,
              fondoExtraSvg: estado.mostrarRegion ? REGION_V_PRIMA_SVG : "",
              descripcionAria: "Grafo de 4 vértices demostrando cortar y pegar sobre V'"
            })}
          </div>

          <div class="rejilla-balances">
            ${tarjeta("1. Conteo de aristas", estado.balances.aristas)}
            ${tarjeta("2. Conectividad", estado.balances.conectividad)}
            ${tarjeta("3. Peso total", estado.balances.peso)}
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

export const configuracionT4E6 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT4E6
};
