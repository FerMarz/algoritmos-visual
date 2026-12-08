// ==========================================================================
// T5-E10.js — Triangulo de area maxima en poligono convexo (dos punteros O(n^2))
//             Instancia: pentagono antihorario v0(0,0), v1(4,0), v2(5,2),
//                        v3(2,5), v4(-1,2) -> area maxima global = 10.5
// ==========================================================================

import { crearStepper } from "../core/stepper.js";
import { renderizarPlanoSvg } from "../core/plano_svg.js";

export const VERTICES_T5E10 = [
  { id: 0, nombre: "v₀", x: 0, y: 0, dx: -18, dy: 16 },
  { id: 1, nombre: "v₁", x: 4, y: 0, dx: 18, dy: 16 },
  { id: 2, nombre: "v₂", x: 5, y: 2, dx: 18, dy: -6 },
  { id: 3, nombre: "v₃", x: 2, y: 5, dx: 0, dy: -12 },
  { id: 4, nombre: "v₄", x: -1, y: 2, dx: -18, dy: -6 }
];

const PUNTO_INTERIOR_HINT = { x: 2, y: 2 };

export function calcularAreaTriangulo(a, b, c) {
  return 0.5 * Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
}

function proyectarSobreRecta(a, b, p) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy || 1;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
  return { x: a.x + t * dx, y: a.y + t * dy, t };
}

function construirSegmentosAltura(a, b, p, etiqueta = "h") {
  const pie = proyectarSobreRecta(a, b, p);
  const segs = [];
  // Si el pie cae fuera del segmento [a, b], extendemos la recta base sutilmente
  if (pie.t < 0) {
    segs.push({ desde: [a.x, a.y], hasta: [pie.x, pie.y], estado: "atenuado", punteado: true });
  } else if (pie.t > 1) {
    segs.push({ desde: [b.x, b.y], hasta: [pie.x, pie.y], estado: "atenuado", punteado: true });
  }
  segs.push({
    desde: [p.x, p.y],
    hasta: [pie.x, pie.y],
    estado: "ambar",
    punteado: true,
    etiqueta
  });
  return segs;
}

const LINEAS_PSEUDOCODIGO = [
  "V[0..h-1] ← cierreConvexo(P_n) en orden antihorario  // O(n log n)",
  "mejorArea ← 0",
  "para i ← 0 hasta h - 1 hacer  // O(h) vueltas -> total O(h^2) ⊆ O(n^2)",
  "    j ← (i + 1) mód h;  k ← (i + 2) mód h",
  "    mientras j ≠ (i - 1 + h) mód h hacer",
  "        si k == j entonces k ← (k + 1) mód h",
  "        mientras (k + 1) mód h ≠ i y Area(i, j, k + 1) > Area(i, j, k) hacer",
  "            k ← (k + 1) mód h  // k solo avanza, nunca retrocede",
  "        actualizar mejorArea con Area(i, j, k)",
  "        j ← (j + 1) mód h  // SIN reiniciar k",
  "retornar triangulo con mejorArea"
];

const RESUMEN_RONDAS_FINAL = [
  { i: 0, tri: "Δ(v₀, v₂, v₃)", area: 10.5 },
  { i: 1, tri: "Δ(v₁, v₃, v₄)", area: 10.5 },
  { i: 2, tri: "Δ(v₂, v₃, v₀)", area: 10.5 },
  { i: 3, tri: "Δ(v₃, v₄, v₁)", area: 10.5 },
  { i: 4, tri: "Δ(v₄, v₁, v₃)", area: 10.5 }
];

export function generarPasosT5E10() {
  return [
    {
      titulo: "1. Hint: reducción al cierre convexo CH(P_n)",
      explicacionHtml: `
        <p>Antes de buscar triángulos calculamos el <strong>cierre convexo</strong> en O(<var>n</var> log <var>n</var>), obteniendo el pentágono antihorario <code>v₀..v₄</code> (<code>h = 5</code>).</p>
        <p>Un punto interior como <code>q = (2, 2)</code> nunca puede ser vértice del óptimo: sobre la base <code>v₀v₁</code> su altura <code>h = 2</code> (área 4) es superada estrictamente por el vértice exterior <code>v₃ = (2, 5)</code> con <code>h = 5</code> (área 10).</p>
      `,
      linea: [1, 2],
      estado: {
        fase: "Paso 1: Reducción a CH(P_n)",
        tipoFase: "primario",
        mostrarInterior: true,
        i: 0,
        j: 1,
        k: 3,
        kCandidato: null,
        areaActual: 10.0,
        mejorGlobal: 0,
        avancesJ: 0,
        avancesK: 0,
        evaluacion: {
          actual: "Con interior q(2,2): altura h = 2 → Área = 4.0",
          candidato: "Con vértice v₃(2,5): altura h = 5 → Área = 10.0",
          veredicto: "Todo vértice óptimo pertenece a CH(P_n)",
          sube: true
        },
        registroRonda: [],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "2. Inicio de ronda i = 0: fijar j = 1, k = 2",
      explicacionHtml: `
        <p>Fijamos <code>i = 0</code> (<code>v₀=(0,0)</code>) e inicializamos <code>j = 1</code> (<code>v₁=(4,0)</code>) y <code>k = 2</code> (<code>v₂=(5,2)</code>).</p>
        <p><code>Área(v₀, v₁, v₂) = ½ · |4(2) − 0(5)| = <strong>4.0</strong></code>. Mejor global: <code>4.0</code>.</p>
      `,
      linea: [3, 4],
      estado: {
        fase: "i = 0: inicio (j = 1, k = 2)",
        tipoFase: "primario",
        mostrarInterior: false,
        i: 0,
        j: 1,
        k: 2,
        kCandidato: null,
        areaActual: 4.0,
        mejorGlobal: 4.0,
        avancesJ: 0,
        avancesK: 0,
        evaluacion: {
          actual: "Área(v₀, v₁, v₂) = ½ |4·2 − 0·5| = 4.0",
          candidato: "Siguiente a probar: k + 1 = 3 (v₃)",
          veredicto: "Base inicial (v₀, v₁), altura h = 2.0",
          sube: false
        },
        registroRonda: [{ j: 1, k: 2, area: 4.0, estado: "en curso" }],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "3. i = 0, j = 1: probar k + 1 = 3 → sube de 4.0 a 10.0",
      explicacionHtml: `
        <p>Evaluamos avanzar <code>k</code> a <code>3</code> (<code>v₃=(2,5)</code>): <code>Área(v₀, v₁, v₃) = ½ · |4(5) − 0(2)| = <strong>10.0 &gt; 4.0</strong></code>.</p>
        <p>Como el área aumenta, avanzamos <strong><code>k ← 3</code></strong> y actualizamos el mejor global a <code>10.0</code>.</p>
      `,
      linea: [7, 8],
      estado: {
        fase: "i = 0, j = 1: avanza k ← 3",
        tipoFase: "ambar",
        mostrarInterior: false,
        i: 0,
        j: 1,
        k: 3,
        kCandidato: 2,
        areaActual: 10.0,
        mejorGlobal: 10.0,
        avancesJ: 0,
        avancesK: 1,
        evaluacion: {
          actual: "Anterior k = 2: Área(v₀, v₁, v₂) = 4.0",
          candidato: "Nuevo k = 3: Área(v₀, v₁, v₃) = 10.0",
          veredicto: "10.0 > 4.0 (sube) ⇒ k ← 3",
          sube: true
        },
        registroRonda: [{ j: 1, k: 3, area: 10.0, estado: "sube" }],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "4. i = 0, j = 1: probar k + 1 = 4 → baja a 4.0 (k frena en 3)",
      explicacionHtml: `
        <p>Probamos <code>k + 1 = 4</code> (<code>v₄=(−1,2)</code>): <code>Área(v₀, v₁, v₄) = <strong>4.0 &lt; 10.0</strong></code>.</p>
        <p>Por unimodalidad sobre el polígono convexo, <code>k</code> se detiene en <strong><code>3</code></strong>. Mejor triángulo con base <code>(v₀, v₁)</code>: <code>Δ(v₀, v₁, v₃) = 10.0</code>.</p>
      `,
      linea: [7, 9],
      estado: {
        fase: "i = 0, j = 1: k se detiene en 3",
        tipoFase: "primario",
        mostrarInterior: false,
        i: 0,
        j: 1,
        k: 3,
        kCandidato: 4,
        areaActual: 10.0,
        areaCandidato: 4.0,
        mejorGlobal: 10.0,
        avancesJ: 0,
        avancesK: 1,
        evaluacion: {
          actual: "Actual k = 3: Área(v₀, v₁, v₃) = 10.0",
          candidato: "Candidato k + 1 = 4: Área(v₀, v₁, v₄) = 4.0",
          veredicto: "4.0 < 10.0 (baja) ⇒ k se detiene en 3",
          sube: false
        },
        registroRonda: [{ j: 1, k: 3, area: 10.0, estado: "óptimo j=1" }],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "5. ¡Clave! Avance monótono j ← 2 SIN reiniciar k (arranca en k = 3)",
      explicacionHtml: `
        <p>Avanzamos <strong><code>j ← 2</code></strong> (<code>v₂=(5,2)</code>) <strong>sin reiniciar <code>k</code></strong>: la base gira en sentido antihorario y <code>k</code> arranca directo en <code>3</code> (<code>v₃=(2,5)</code>).</p>
        <p><code>Área(v₀, v₂, v₃) = ½ · |5(5) − 2(2)| = ½ · 21 = <strong>10.5</strong></code>. ¡Nuevo máximo global!</p>
      `,
      linea: [5, 9, 10],
      estado: {
        fase: "¡Nuevo máximo! Δ(v₀,v₂,v₃) = 10.5",
        tipoFase: "verde",
        mostrarInterior: false,
        i: 0,
        j: 2,
        k: 3,
        kCandidato: null,
        areaActual: 10.5,
        mejorGlobal: 10.5,
        avancesJ: 1,
        avancesK: 1,
        evaluacion: {
          actual: "Área(v₀, v₂, v₃) = ½ |5·5 − 2·2| = 10.5",
          candidato: "k NO se reinició (siguió en k = 3)",
          veredicto: "¡Nuevo mejor global = 10.5!",
          sube: true
        },
        registroRonda: [
          { j: 1, k: 3, area: 10.0, estado: "listo" },
          { j: 2, k: 3, area: 10.5, estado: "máximo" }
        ],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "6. i = 0, j = 2: probar k + 1 = 4 → baja a 6.0",
      explicacionHtml: `
        <p>Probamos <code>k + 1 = 4</code> (<code>v₄=(−1,2)</code>): <code>Área(v₀, v₂, v₄) = ½ · |5(2) − 2(−1)| = <strong>6.0 &lt; 10.5</strong></code>.</p>
        <p>El área baja, así que <code>k</code> permanece en <strong><code>3</code></strong> y guardamos <code>10.5</code> para <code>j = 2</code>.</p>
      `,
      linea: [7, 9],
      estado: {
        fase: "i = 0, j = 2: k permanece en 3",
        tipoFase: "primario",
        mostrarInterior: false,
        i: 0,
        j: 2,
        k: 3,
        kCandidato: 4,
        areaActual: 10.5,
        areaCandidato: 6.0,
        mejorGlobal: 10.5,
        avancesJ: 1,
        avancesK: 1,
        evaluacion: {
          actual: "Actual k = 3: Área(v₀, v₂, v₃) = 10.5",
          candidato: "Candidato k + 1 = 4: Área(v₀, v₂, v₄) = 6.0",
          veredicto: "6.0 < 10.5 (baja) ⇒ k sigue en 3",
          sube: false
        },
        registroRonda: [
          { j: 1, k: 3, area: 10.0, estado: "listo" },
          { j: 2, k: 3, area: 10.5, estado: "óptimo j=2" }
        ],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "7. Avance j ← 3 y desempate k == j ⇒ k ← 4",
      explicacionHtml: `
        <p>Avanzamos <code>j ← 3</code> (<code>v₃=(2,5)</code>), alcanzando al puntero <code>k = 3</code>.</p>
        <p>La guarda <code>si k == j</code> empuja automáticamente a <strong><code>k ← (3 + 1) mód 5 = 4</code></strong> (<code>v₄=(−1,2)</code>) para mantener un triángulo no degenerado.</p>
      `,
      linea: [6, 10],
      estado: {
        fase: "i = 0, j = 3: desempate k ← 4",
        tipoFase: "ambar",
        mostrarInterior: false,
        i: 0,
        j: 3,
        k: 4,
        kCandidato: null,
        areaActual: 4.5,
        mejorGlobal: 10.5,
        avancesJ: 2,
        avancesK: 2,
        evaluacion: {
          actual: "k alcanzó a j = 3 ⇒ k ← (3 + 1) mód 5 = 4",
          candidato: "Triángulo Δ(v₀, v₃, v₄)",
          veredicto: "Puntero k sigue avanzando sin retroceder",
          sube: false
        },
        registroRonda: [
          { j: 1, k: 3, area: 10.0, estado: "listo" },
          { j: 2, k: 3, area: 10.5, estado: "listo" },
          { j: 3, k: 4, area: 4.5, estado: "en curso" }
        ],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "8. Fin de ronda i = 0: Área(v₀, v₃, v₄) = 4.5 (total O(h))",
      explicacionHtml: `
        <p>Calculamos <code>Área(v₀, v₃, v₄) = ½ · |2(2) − 5(−1)| = <strong>4.5</strong></code>. Como <code>(k + 1) mód 5 = 0 = i</code>, termina el ciclo interno y concluye la vuelta de <code>i = 0</code>.</p>
        <p>En toda esta ronda, <code>j</code> solo avanzó 2 veces y <code>k</code> solo 2 veces (nunca retrocedió) ⇒ <strong>O(<var>h</var>) por cada <code>i</code></strong>.</p>
      `,
      linea: [7, 9],
      estado: {
        fase: "Fin vuelta i = 0 (2 + 2 avances)",
        tipoFase: "primario",
        mostrarInterior: false,
        i: 0,
        j: 3,
        k: 4,
        kCandidato: null,
        areaActual: 4.5,
        mejorGlobal: 10.5,
        avancesJ: 2,
        avancesK: 2,
        evaluacion: {
          actual: "Área(v₀, v₃, v₄) = ½ |2·2 − 5·(−1)| = 4.5",
          candidato: "(k + 1) mód 5 = 0 == i → fin del ciclo",
          veredicto: "Vuelta i = 0 completada en O(h)",
          sube: false
        },
        registroRonda: [
          { j: 1, k: 3, area: 10.0, estado: "listo" },
          { j: 2, k: 3, area: 10.5, estado: "máximo" },
          { j: 3, k: 4, area: 4.5, estado: "listo" }
        ],
        mostrarTablaResumen: false
      }
    },
    {
      titulo: "9. Barrido completo i = 0..4 y resultado global: Área = 10.5",
      explicacionHtml: `
        <p>Repetir el barrido de dos punteros para <code>i = 0, 1, 2, 3, 4</code> cuesta <strong>O(<var>n</var> log <var>n</var>) + O(<var>h</var>²) = O(<var>n</var>²)</strong> (estrictamente mejor que O(<var>n</var>³)).</p>
        <p>El área máxima global es <strong><code>10.5</code></strong>, alcanzada por <strong><code>Δ(v₀, v₂, v₃)</code></strong> (y empatada geométricamente por <code>Δ(v₁, v₃, v₄)</code>).</p>
      `,
      linea: [3, 11],
      estado: {
        fase: "Óptimo global: Área = 10.5",
        tipoFase: "verde",
        mostrarInterior: false,
        i: 0,
        j: 2,
        k: 3,
        kCandidato: null,
        areaActual: 10.5,
        mejorGlobal: 10.5,
        avancesJ: 2,
        avancesK: 2,
        evaluacion: {
          actual: "Triángulo óptimo: Δ(v₀, v₂, v₃) = 10.5",
          candidato: "Empate geométrico: Δ(v₁, v₃, v₄) = 10.5",
          veredicto: "Máximo global verificado en O(n²)",
          sube: true
        },
        registroRonda: [],
        mostrarTablaResumen: true,
        resumenGlobal: {
          areaMaxima: 10.5,
          trianguloOptimo: [0, 2, 3],
          empate: [1, 3, 4]
        }
      }
    }
  ];
}

function construirCapaPlano(estado) {
  const vI = VERTICES_T5E10[estado.i];
  const vJ = VERTICES_T5E10[estado.j];
  const vK = VERTICES_T5E10[estado.k];

  const poligonos = [
    {
      puntos: VERTICES_T5E10.map((v) => [v.x, v.y]),
      estado: "primario",
      opacidad: 0.08,
      borde: true
    }
  ];

  const segmentos = [];
  const puntos = VERTICES_T5E10.map((v) => {
    let est = "normal";
    let sub = "";
    if (v.id === estado.i) {
      est = "primario";
      sub = "i";
    } else if (v.id === estado.j) {
      est = "verde";
      sub = "j";
    } else if (v.id === estado.k) {
      est = "ambar";
      sub = "k";
    }
    return {
      x: v.x,
      y: v.y,
      etiqueta: `${v.nombre}(${v.x},${v.y})`,
      subetiqueta: sub,
      estado: est,
      dx: v.dx,
      dy: v.dy
    };
  });

  if (estado.mostrarInterior) {
    // Mostrar triangulo interior vs exterior sobre base v0-v1
    poligonos.push({
      puntos: [[vI.x, vI.y], [vJ.x, vJ.y], [vK.x, vK.y]],
      estado: "verde",
      opacidad: 0.16,
      borde: true
    });
    poligonos.push({
      puntos: [[vI.x, vI.y], [vJ.x, vJ.y], [PUNTO_INTERIOR_HINT.x, PUNTO_INTERIOR_HINT.y]],
      estado: "rojo",
      opacidad: 0.2,
      borde: true
    });
    segmentos.push(
      { desde: [vI.x, vI.y], hasta: [vJ.x, vJ.y], estado: "primario" },
      { desde: [vK.x, vK.y], hasta: [2, 0], estado: "verde", punteado: true, etiqueta: "h=5" },
      { desde: [2, 2], hasta: [2, 0], estado: "rojo", punteado: true, etiqueta: "h=2" }
    );
    puntos.push({
      x: PUNTO_INTERIOR_HINT.x,
      y: PUNTO_INTERIOR_HINT.y,
      etiqueta: "q(2,2)",
      subetiqueta: "interior",
      estado: "rojo",
      dx: 28,
      dy: -4
    });
  } else {
    // Triangulo activo Delta(v_i, v_j, v_k)
    const esOptimo = estado.areaActual >= 10.5;
    poligonos.push({
      puntos: [[vI.x, vI.y], [vJ.x, vJ.y], [vK.x, vK.y]],
      estado: esOptimo ? "verde" : "ambar",
      opacidad: 0.24,
      borde: true
    });

    // Base activa (v_i, v_j) resaltada
    segmentos.push({
      desde: [vI.x, vI.y],
      hasta: [vJ.x, vJ.y],
      estado: "primario"
    });

    // Altura perpendicular desde v_k sobre la recta v_i v_j
    segmentos.push(...construirSegmentosAltura(vI, vJ, vK, "h⊥"));

    // Triangulo candidato (k+1 o k anterior) en trazos punteados
    if (estado.kCandidato !== null) {
      const vCand = VERTICES_T5E10[estado.kCandidato];
      segmentos.push(
        { desde: [vI.x, vI.y], hasta: [vCand.x, vCand.y], estado: "rojo", punteado: true },
        { desde: [vJ.x, vJ.y], hasta: [vCand.x, vCand.y], estado: "rojo", punteado: true }
      );
    }
  }

  return { poligonos, segmentos, puntos };
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT5E10();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const { poligonos, segmentos, puntos } = construirCapaPlano(estado);

    let tablaSecundariaHtml = "";
    if (estado.mostrarTablaResumen) {
      const filas = RESUMEN_RONDAS_FINAL.map(
        (r) => `
          <tr>
            <th>i = ${r.i}</th>
            <td>${r.tri}</td>
            <td class="celda-optima">${r.area.toFixed(1)}</td>
          </tr>
        `
      ).join("");
      tablaSecundariaHtml = `
        <div>
          <div class="subtitulo-bloque">Resumen completo de rondas i = 0..4 (O(h²))</div>
          <table class="tabla-dp">
            <thead>
              <tr><th>Vuelta</th><th>Mejor triángulo</th><th>Área</th></tr>
            </thead>
            <tbody>${filas}</tbody>
          </table>
        </div>
      `;
    } else if (estado.registroRonda.length > 0) {
      const filas = estado.registroRonda
        .map(
          (r) => `
          <tr>
            <td>j = ${r.j}</td>
            <td>k = ${r.k}</td>
            <td class="${r.area >= 10.5 ? "celda-optima" : "celda-calculada"}">${r.area.toFixed(1)}</td>
            <td>${r.estado}</td>
          </tr>
        `
        )
        .join("");
      tablaSecundariaHtml = `
        <div>
          <div class="subtitulo-bloque">Registro ronda i = 0 (al pasar j=1→2, k arranca en 3)</div>
          <table class="tabla-dp">
            <thead>
              <tr><th>j</th><th>k</th><th>Área</th><th>Estado</th></tr>
            </thead>
            <tbody>${filas}</tbody>
          </table>
        </div>
      `;
    }

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Triángulo de Área Máxima — Dos Punteros Monótonos</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="badge-puntero badge-puntero--i">i = ${estado.i} (${VERTICES_T5E10[estado.i].nombre})</span>
              <span class="badge-puntero badge-puntero--j">j = ${estado.j} (${VERTICES_T5E10[estado.j].nombre})</span>
              <span class="badge-puntero badge-puntero--k">k = ${estado.k} (${VERTICES_T5E10[estado.k].nombre})</span>
            </div>
            <div class="grupo-metricas">
              <span class="pildora-metrica pildora-metrica--ambar">Área actual: ${estado.areaActual.toFixed(1)}</span>
              <span class="pildora-metrica pildora-metrica--verde">Mejor global: ${estado.mejorGlobal.toFixed(1)}</span>
              <span class="pildora-metrica">Avances (i=0): j=${estado.avancesJ}, k=${estado.avancesK}</span>
            </div>
          </div>

          <div class="layout-geometria">
            <div class="svg-caja">
              <div class="subtitulo-bloque">Pentágono convexo antihorario (h⊥ = altura perpendicular sobre base vᵢvⱼ)</div>
              ${renderizarPlanoSvg({
                anchoViewBox: 420,
                altoViewBox: 310,
                xMin: -1.8,
                xMax: 5.8,
                yMin: -0.8,
                yMax: 5.8,
                pasoRejillaX: 1,
                pasoRejillaY: 1,
                idPrefijo: "t5e10-plano",
                poligonos,
                segmentos,
                puntos,
                descripcionAria: "Pentágono convexo antihorario con triángulo activo y altura perpendicular"
              })}
            </div>

            <div class="panel-lateral-lienzo">
              <div class="tarjeta-cruz ${estado.evaluacion.sube ? "tarjeta-cruz--izq" : ""}">
                <span class="subtitulo-bloque" style="margin-bottom: 0;">Evaluación de área: ½ · |(vⱼ − vᵢ) × (vₖ − vᵢ)|</span>
                <span class="tarjeta-cruz__formula">${estado.evaluacion.actual}</span>
                <span class="tarjeta-cruz__formula" style="color:var(--texto-secundario);">${estado.evaluacion.candidato}</span>
                <span class="tarjeta-cruz__veredicto">${estado.evaluacion.veredicto}</span>
              </div>

              ${tablaSecundariaHtml}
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

export const configuracionT5E10 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT5E10
};
