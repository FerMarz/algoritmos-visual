// ==========================================================================
// T3-E8.js — Ordenar 0s y 1s en 2n/3 comparaciones promedio (bolsa U)
//            Instancia del micro-ejemplo: Sigma_5 = [1, 1, 0, 0, 1]
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const ENTRADA_REAL = [1, 1, 0, 0, 1]; // x1..x5

const LINEAS_PSEUDOCODIGO = [
  "Ceros ← []; Unos ← []; U ← []  // U guarda incognitas iguales",
  "para i ← 1 hasta n hacer",
  "    si U esta vacia entonces",
  "        agregar x[i] a U  // entra gratis (0 comparaciones)",
  "    si no",
  "        r ← representante(U); resp ← comparar(x[i], r)",
  "        si resp == '=' entonces agregar x[i] a U",
  "        si resp == '<' entonces Ceros ← Ceros + [x[i]]; Unos ← Unos + U; U ← []",
  "        si resp == '>' entonces Ceros ← Ceros + U; Unos ← Unos + [x[i]]; U ← []",
  "si U no vacia y hay conocidos entonces comparar(r, conocido) para ubicar U",
  "retornar Ceros + Unos"
];

export function generarPasosT3E8() {
  return [
    {
      titulo: "Inicio: bolsa de incógnitas U vacía",
      explicacionHtml: `
        <p>Recibimos la serie <code>Σ<sub>5</sub></code> de 5 elementos (cada uno es <code>0</code> o <code>1</code>), accesibles solo mediante comparaciones <code>&lt;, =, &gt;</code>.</p>
        <p>Mantenemos las listas definitivas <strong>Ceros</strong> y <strong>Unos</strong>, más la bolsa <strong>U</strong> de elementos iguales cuyo bit aún desconocemos.</p>
      `,
      linea: 1,
      estado: {
        fase: "Inicialización",
        tipoFase: "primario",
        indiceActivo: null,
        conocidos: [null, null, null, null, null],
        bolsaU: [],
        ceros: [],
        unos: [],
        comparaciones: 0,
        oraculoConsulta: "En espera del primer elemento",
        oraculoRespuesta: "0 comparaciones",
        oraculoGratis: false,
        finalizado: false
      }
    },
    {
      titulo: "Paso i = 1 (x₁): entra gratis a U",
      explicacionHtml: `
        <p>Como la bolsa <code>U</code> está vacía, insertamos <code>x₁</code> directamente en <code>U</code> sin gastar ninguna comparación (<strong>0 comp.</strong>).</p>
        <p>El algoritmo aún no sabe si <code>x₁</code> vale 0 o 1, por eso permanece marcado como <code>?</code>.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Procesando x₁",
        tipoFase: "ambar",
        indiceActivo: 1,
        conocidos: [null, null, null, null, null],
        bolsaU: [1],
        ceros: [],
        unos: [],
        comparaciones: 0,
        oraculoConsulta: "U está vacía → insertar x₁",
        oraculoRespuesta: "Entra gratis a U (0 comp.)",
        oraculoGratis: true,
        finalizado: false
      }
    },
    {
      titulo: "Paso i = 2 (x₂): comparar x₂ vs x₁ → '='",
      explicacionHtml: `
        <p>Como <code>U = [x₁]</code> no está vacía, consultamos al oráculo <code>comparar(x₂, x₁)</code> y responde <strong><code>=</code></strong> (1 comparación).</p>
        <p>Ahora sabemos que <code>x₂</code> tiene el mismo bit que <code>x₁</code> (todavía desconocido), así que agregamos <code>x₂</code> a <code>U = [x₁, x₂]</code>.</p>
      `,
      linea: [2, 5, 6, 7],
      estado: {
        fase: "Procesando x₂",
        tipoFase: "ambar",
        indiceActivo: 2,
        conocidos: [null, null, null, null, null],
        bolsaU: [1, 2],
        ceros: [],
        unos: [],
        comparaciones: 1,
        oraculoConsulta: "comparar(x₂, x₁)",
        oraculoRespuesta: "x₂ = x₁ (mismo bit → sigue en U)",
        oraculoGratis: false,
        finalizado: false
      }
    },
    {
      titulo: "Paso i = 3 (x₃): comparar x₃ vs x₁ → '<' (¡revela toda U!)",
      explicacionHtml: `
        <p>Comparamos <code>x₃</code> contra el representante <code>x₁ ∈ U</code>: el oráculo responde <strong><code>x₃ &lt; x₁</code></strong> (2ª comparación).</p>
        <p>Al instante se revelan ambos valores: <code>x₃ = 0</code> pasa a <strong>Ceros</strong>, toda la bolsa <code>[x₁, x₂] = 1</code> pasa a <strong>Unos</strong>, y <code>U</code> queda vacía (lista para el siguiente elemento gratis).</p>
      `,
      linea: [2, 5, 6, 8],
      estado: {
        fase: "Desigualdad: U se vacía",
        tipoFase: "verde",
        indiceActivo: 3,
        conocidos: [1, 1, 0, null, null],
        bolsaU: [],
        ceros: [3],
        unos: [1, 2],
        comparaciones: 2,
        oraculoConsulta: "comparar(x₃, x₁)",
        oraculoRespuesta: "x₃ < x₁ → x₃=0, U=[x₁,x₂]=1",
        oraculoGratis: false,
        finalizado: false
      }
    },
    {
      titulo: "Paso i = 4 (x₄): U está vacía → entra gratis",
      explicacionHtml: `
        <p>Como <code>U</code> quedó vacía en el paso anterior, <code>x₄</code> entra <strong>gratis</strong> (0 comparaciones nuevas; seguimos en 2).</p>
        <p>Aquí está el secreto del ahorro: cada vez que se vacía <code>U</code>, el siguiente ciclo arranca con un elemento sin costo.</p>
      `,
      linea: [2, 3, 4],
      estado: {
        fase: "Procesando x₄",
        tipoFase: "ambar",
        indiceActivo: 4,
        conocidos: [1, 1, 0, null, null],
        bolsaU: [4],
        ceros: [3],
        unos: [1, 2],
        comparaciones: 2,
        oraculoConsulta: "U está vacía → insertar x₄",
        oraculoRespuesta: "Entra gratis a U (0 comp.)",
        oraculoGratis: true,
        finalizado: false
      }
    },
    {
      titulo: "Paso i = 5 (x₅): comparar x₅ vs x₄ → '>' (¡revela ambos!)",
      explicacionHtml: `
        <p>Comparamos <code>x₅</code> contra <code>x₄ ∈ U</code>: el oráculo responde <strong><code>x₅ &gt; x₄</code></strong> (3ª comparación).</p>
        <p>Se revelan de golpe ambos bits: <code>U = [x₄] = 0</code> va a <strong>Ceros</strong>, <code>x₅ = 1</code> va a <strong>Unos</strong>, y <code>U</code> vuelve a quedar vacía.</p>
      `,
      linea: [2, 5, 6, 9],
      estado: {
        fase: "Desigualdad: U se vacía",
        tipoFase: "verde",
        indiceActivo: 5,
        conocidos: [1, 1, 0, 0, 1],
        bolsaU: [],
        ceros: [3, 4],
        unos: [1, 2, 5],
        comparaciones: 3,
        oraculoConsulta: "comparar(x₅, x₄)",
        oraculoRespuesta: "x₅ > x₄ → U=[x₄]=0, x₅=1",
        oraculoGratis: false,
        finalizado: false
      }
    },
    {
      titulo: "Resultado ordenado en solo 3 comparaciones",
      explicacionHtml: `
        <p>Como <code>U</code> terminó vacía, concatenamos <code>Ceros + Unos</code> obteniendo <strong><code>[0, 0, 1, 1, 1]</code></strong> (elementos <code>[x₃, x₄, x₁, x₂, x₅]</code>).</p>
        <p>Se ordenaron los 5 elementos con solo <strong>3 comparaciones</strong> (frente a <code>n − 1 = 4</code> del algoritmo con pivote fijo), alcanzando la cota óptima promedio de <strong>2<var>n</var>/3</strong>.</p>
      `,
      linea: 11,
      estado: {
        fase: "Ordenado: 3 comp. vs. 4 peor caso",
        tipoFase: "verde",
        indiceActivo: null,
        conocidos: [1, 1, 0, 0, 1],
        bolsaU: [],
        ceros: [3, 4],
        unos: [1, 2, 5],
        comparaciones: 3,
        oraculoConsulta: "Salida: Ceros + Unos = [0, 0, 1, 1, 1]",
        oraculoRespuesta: "3 comp. (ahorro frente a n − 1 = 4)",
        oraculoGratis: true,
        finalizado: true
      }
    }
  ];
}

function renderizarFichasBolsa(indices, valorFijo = null) {
  if (!indices || indices.length === 0) {
    return `<span class="ficha-elemento--vacio">Vacía (∅)</span>`;
  }
  return indices
    .map((idx) => {
      const sufijo = valorFijo === null ? " (?)" : ` = ${valorFijo}`;
      return `<span class="ficha-elemento">x<sub>${idx}</sub>${sufijo}</span>`;
    })
    .join("");
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT3E8();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : "pildora-fase";

    const setU = new Set(estado.bolsaU);
    const setCeros = new Set(estado.ceros);
    const setUnos = new Set(estado.unos);

    const secuenciaHtml = ENTRADA_REAL.map((bitReal, idx0) => {
      const idx = idx0 + 1;
      const bitConocido = estado.conocidos[idx0];
      const esActivo = estado.indiceActivo === idx;
      const clases = ["celda-arreglo"];

      if (esActivo) {
        clases.push("activa");
      } else if (setUnos.has(idx)) {
        clases.push("elegida");
      } else if (setCeros.has(idx)) {
        clases.push("en-ventana");
      } else if (setU.has(idx)) {
        clases.push("revelada");
      } else {
        clases.push("oculta");
      }

      const puntero = esActivo
        ? `<span class="puntero-tag puntero-tag--i">i = ${idx}</span>`
        : "";

      return `
        <div class="celda-col">
          <span class="celda-indice">x<sub>${idx}</sub></span>
          <div class="${clases.join(" ")}">
            <span>${bitConocido === null ? "?" : bitConocido}</span>
            <span class="celda-subtexto">real: ${bitReal}</span>
          </div>
          <div class="punteros-celda">${puntero}</div>
        </div>
      `;
    }).join("");

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Bolsa de Incógnitas U — Ordenar Σ₅ = [1, 1, 0, 0, 1]</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica pildora-metrica--ambar">Comparaciones: ${estado.comparaciones}</span>
              <span class="pildora-metrica">Peor caso (pivote fijo): n − 1 = 4</span>
              ${
                estado.finalizado
                  ? `<span class="pildora-metrica pildora-metrica--verde">3 comp. &lt; 4 (promedio óptimo 2n/3)</span>`
                  : ""
              }
            </div>
          </div>

          <div class="arreglo-banda">
            <div class="subtitulo-bloque">Secuencia de entrada (bit conocido por el algoritmo arriba · bit real oculto debajo)</div>
            <div class="arreglo-grid">${secuenciaHtml}</div>
          </div>

          <div class="caja-oraculo">
            <div>
              <div class="subtitulo-bloque" style="margin-bottom: 0.15rem;">Oráculo de comparación</div>
              <div class="caja-oraculo__consulta">${estado.oraculoConsulta}</div>
            </div>
            <span class="caja-oraculo__respuesta ${estado.oraculoGratis ? "caja-oraculo__respuesta--gratis" : ""}">
              ${estado.oraculoRespuesta}
            </span>
          </div>

          <div class="rejilla-bolsas">
            <div class="bolsa-caja bolsa-caja--u">
              <div class="bolsa-caja__titulo">
                <span>Bolsa U (incógnitas)</span>
                <span>|U| = ${estado.bolsaU.length}</span>
              </div>
              <div class="bolsa-caja__fichas">${renderizarFichasBolsa(estado.bolsaU, null)}</div>
            </div>

            <div class="bolsa-caja bolsa-caja--ceros">
              <div class="bolsa-caja__titulo">
                <span>Lista Ceros</span>
                <span>${estado.ceros.length}</span>
              </div>
              <div class="bolsa-caja__fichas">${renderizarFichasBolsa(estado.ceros, 0)}</div>
            </div>

            <div class="bolsa-caja bolsa-caja--unos">
              <div class="bolsa-caja__titulo">
                <span>Lista Unos</span>
                <span>${estado.unos.length}</span>
              </div>
              <div class="bolsa-caja__fichas">${renderizarFichasBolsa(estado.unos, 1)}</div>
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

export const configuracionT3E8 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT3E8
};
