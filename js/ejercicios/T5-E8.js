// ==========================================================================
// T5-E8.js — Busqueda en arreglo ordenado de longitud desconocida
//            Instancia del micro-ejemplo: A = [2, 5, 8, 12, 19], k = 15
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const ARREGLO_OCULTO = [2, 5, 8, 12, 19]; // 1-indexado en la visualizacion (n = 5 oculto)
const CLAVE_OBJETIVO = 15;
const TOTAL_CELDAS_VISIBLES = 8;

const LINEAS_PSEUDOCODIGO = [
  "intentar leer A[1]; si excepcion o A[1] > k retornar -1",
  "si A[1] == k retornar 1; izq ← 1; i ← 2",
  "mientras verdadero hacer  // Fase 1: Doblado exponencial",
  "    intentar leer val ← A[i]; si excepcion → val ← +∞",
  "    si val == k retornar i",
  "    si val < k entonces izq ← i; i ← 2 · i",
  "    si no romper  // val > k o +∞",
  "izq ← izq + 1; der ← i - 1  // Ventana acotada",
  "mientras izq ≤ der hacer  // Fase 2: Busqueda binaria",
  "    m ← ⌊(izq + der) / 2⌋",
  "    intentar leer val ← A[m]; si excepcion → val ← +∞",
  "    si val == k retornar m",
  "    si val < k entonces izq ← m + 1 si no der ← m - 1",
  "retornar -1"
];

export function generarPasosT5E8() {
  return [
    {
      titulo: "Inicio: arreglo ordenado de longitud desconocida",
      explicacionHtml: `
        <p>Buscamos <code>k = ${CLAVE_OBJETIVO}</code> en un arreglo ordenado <code>A</code> cuya longitud <code>n</code> es desconocida para el algoritmo.</p>
        <p>Cualquier acceso fuera de rango (<code>i &gt; n</code>) lanza una excepción que trataremos como <code>+∞</code> virtual.</p>
      `,
      linea: 1,
      estado: {
        fase: "Preparación",
        tipoFase: "primario",
        accesos: 0,
        leidos: [],
        excepciones: [],
        activo: null,
        izq: null,
        der: null,
        punteroI: null,
        punteroM: null,
        ventana: null,
        resultado: null
      }
    },
    {
      titulo: "Fase 1: verificar A[1]",
      explicacionHtml: `
        <p>Consultamos <code>A[1] = 2</code>. Como <code>2 &lt; 15</code>, la clave solo puede estar a la derecha.</p>
        <p>Fijamos <code>izq = 1</code> e iniciamos el doblado exponencial con <code>i = 2</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        fase: "Fase 1: Doblado exponencial",
        tipoFase: "ambar",
        accesos: 1,
        leidos: [1],
        excepciones: [],
        activo: 1,
        izq: 1,
        der: null,
        punteroI: 2,
        punteroM: null,
        ventana: null,
        resultado: null
      }
    },
    {
      titulo: "Fase 1 (doblado): i = 2",
      explicacionHtml: `
        <p>Leemos <code>A[2] = 5</code>. Como <code>5 &lt; 15</code>, avanzamos la cota inferior a <code>izq = 2</code> y duplicamos el salto a <code>i = 4</code>.</p>
      `,
      linea: [3, 4, 6],
      estado: {
        fase: "Fase 1: Doblado exponencial",
        tipoFase: "ambar",
        accesos: 2,
        leidos: [1, 2],
        excepciones: [],
        activo: 2,
        izq: 2,
        der: null,
        punteroI: 4,
        punteroM: null,
        ventana: null,
        resultado: null
      }
    },
    {
      titulo: "Fase 1 (doblado): i = 4",
      explicacionHtml: `
        <p>Leemos <code>A[4] = 12</code>. Como <code>12 &lt; 15</code>, actualizamos <code>izq = 4</code> y volvemos a duplicar: <code>i = 8</code>.</p>
      `,
      linea: [3, 4, 6],
      estado: {
        fase: "Fase 1: Doblado exponencial",
        tipoFase: "ambar",
        accesos: 3,
        leidos: [1, 2, 4],
        excepciones: [],
        activo: 4,
        izq: 4,
        der: null,
        punteroI: 8,
        punteroM: null,
        ventana: null,
        resultado: null
      }
    },
    {
      titulo: "Fase 1 (doblado): i = 8 lanza excepción (+∞)",
      explicacionHtml: `
        <p>Intentamos leer <code>A[8]</code> y el arreglo lanza <strong>excepción fuera de rango</strong>, que interpretamos como <code>+∞ &gt; 15</code>.</p>
        <p>Se detiene el doblado y acotamos la ventana de búsqueda a <code>[izq + 1, i − 1] = [5, 7]</code>.</p>
      `,
      linea: [4, 7, 8],
      estado: {
        fase: "Fase 1 → Ventana acotada [5, 7]",
        tipoFase: "rojo",
        accesos: 4,
        leidos: [1, 2, 4],
        excepciones: [8],
        activo: 8,
        izq: 5,
        der: 7,
        punteroI: 8,
        punteroM: null,
        ventana: [5, 7],
        resultado: null
      }
    },
    {
      titulo: "Fase 2 (binaria en [5, 7]): m = 6 lanza excepción",
      explicacionHtml: `
        <p>Calculamos el punto medio <code>m = ⌊(5 + 7) / 2⌋ = 6</code>. Leer <code>A[6]</code> lanza <strong>excepción (+∞)</strong>.</p>
        <p>Al tratarlo como <code>+∞ &gt; 15</code>, recortamos por la derecha: <code>der ← m − 1 = 5</code>.</p>
      `,
      linea: [9, 10, 11, 13],
      estado: {
        fase: "Fase 2: Búsqueda binaria",
        tipoFase: "primario",
        accesos: 5,
        leidos: [1, 2, 4],
        excepciones: [6, 8],
        activo: 6,
        izq: 5,
        der: 5,
        punteroI: null,
        punteroM: 6,
        ventana: [5, 7],
        resultado: null
      }
    },
    {
      titulo: "Fase 2 (binaria en [5, 5]): m = 5 lee A[5] = 19",
      explicacionHtml: `
        <p>En la ventana <code>[5, 5]</code> calculamos <code>m = 5</code> y leemos <code>A[5] = 19</code>.</p>
        <p>Como <code>19 &gt; 15</code>, recortamos por la derecha a <code>der ← 4</code>, provocando que <code>izq (5) &gt; der (4)</code>.</p>
      `,
      linea: [9, 10, 11, 13],
      estado: {
        fase: "Fase 2: Búsqueda binaria",
        tipoFase: "primario",
        accesos: 6,
        leidos: [1, 2, 4, 5],
        excepciones: [6, 8],
        activo: 5,
        izq: 5,
        der: 4,
        punteroI: null,
        punteroM: 5,
        ventana: [5, 5],
        resultado: null
      }
    },
    {
      titulo: "Resultado: k = 15 no aparece en A (retorna −1)",
      explicacionHtml: `
        <p>La condición <code>izq ≤ der</code> falla (<code>5 &gt; 4</code>). El algoritmo termina devolviendo <strong><code>−1</code></strong>.</p>
        <p>Solo se realizaron <strong>6 accesos</strong> a <code>A[·]</code> sin haber conocido nunca <code>n = 5</code> (complejidad O(log <var>p</var>) ⊆ O(log <var>n</var>)).</p>
      `,
      linea: 14,
      estado: {
        fase: "Finalizado: retorna −1",
        tipoFase: "verde",
        accesos: 6,
        leidos: [1, 2, 4, 5],
        excepciones: [6, 8],
        activo: null,
        izq: 5,
        der: 4,
        punteroI: null,
        punteroM: null,
        ventana: null,
        resultado: -1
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
  const pasos = generarPasosT5E8();

  function renderizarEstado(estado) {
    const setLeidos = new Set(estado.leidos);
    const setExcepciones = new Set(estado.excepciones);

    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : estado.tipoFase === "rojo"
            ? "pildora-fase pildora-fase--rojo"
            : "pildora-fase";

    let celdasHtml = "";
    for (let idx = 1; idx <= TOTAL_CELDAS_VISIBLES; idx += 1) {
      const esFuera = idx > ARREGLO_OCULTO.length;
      const fueExcepcion = setExcepciones.has(idx);
      const fueLeido = setLeidos.has(idx);
      const esActivo = estado.activo === idx;
      const enVentana =
        estado.ventana !== null && idx >= estado.ventana[0] && idx <= estado.ventana[1];

      const clases = ["celda-arreglo"];
      let contenido = "?";
      let subtexto = esFuera ? "fuera" : "oculto";

      if (esFuera) {
        clases.push("fuera-rango");
        if (fueExcepcion) {
          clases.push("excepcion");
          contenido = "⚡ Excep.";
          subtexto = "+∞ virtual";
        }
      } else if (fueLeido) {
        clases.push("revelada");
        contenido = String(ARREGLO_OCULTO[idx - 1]);
        subtexto = `A[${idx}]`;
      } else {
        clases.push("oculta");
      }

      if (enVentana && !fueExcepcion) {
        clases.push("en-ventana");
      }
      if (esActivo && !fueExcepcion) {
        clases.push("activa");
      }

      const punteros = [];
      if (estado.izq === idx) punteros.push('<span class="puntero-tag puntero-tag--izq">izq</span>');
      if (estado.der === idx) punteros.push('<span class="puntero-tag puntero-tag--der">der</span>');
      if (estado.punteroI === idx) punteros.push('<span class="puntero-tag puntero-tag--i">i</span>');
      if (estado.punteroM === idx) punteros.push('<span class="puntero-tag puntero-tag--m">m</span>');

      celdasHtml += `
        <div class="celda-col">
          <span class="celda-indice">i = ${idx}</span>
          <div class="${clases.join(" ")}">
            <span>${contenido}</span>
            <span class="celda-subtexto">${subtexto}</span>
          </div>
          <div class="punteros-celda">${punteros.join("")}</div>
        </div>
      `;
    }

    const textoVentana =
      estado.ventana !== null
        ? `Ventana activa: <code>[${estado.ventana[0]}, ${estado.ventana[1]}]</code>`
        : estado.resultado !== null
          ? `Retorno final: <strong><code>${estado.resultado}</code></strong> (<code>izq = ${estado.izq} &gt; der = ${estado.der}</code>)`
          : "Ventana aún no acotada (buscando límite superior por potencias de 2)";

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Arreglo A[1..?] — Búsqueda Exponencial + Binaria</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="lienzo-cabecera-meta">
            <div class="grupo-metricas">
              <span class="pildora-metrica pildora-metrica--ambar">Objetivo: k = ${CLAVE_OBJETIVO}</span>
              <span class="pildora-metrica">Accesos a A[·]: ${estado.accesos}</span>
              <span class="pildora-metrica">Longitud real n = 5 (oculta)</span>
            </div>
            ${
              estado.resultado !== null
                ? `<span class="pildora-metrica pildora-metrica--verde">Salida: ${estado.resultado}</span>`
                : ""
            }
          </div>

          <div class="arreglo-banda">
            <div class="subtitulo-bloque">Memoria 1-indexada (posiciones 6..8 fuera de rango con borde punteado)</div>
            <div class="arreglo-grid">${celdasHtml}</div>
            <div class="nota-ventana">
              <span>${textoVentana}</span>
              <span>Celdas reveladas: <code>${estado.leidos.length}</code> · Excepciones: <code>${estado.excepciones.length}</code></span>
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

export const configuracionT5E8 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT5E8
};
