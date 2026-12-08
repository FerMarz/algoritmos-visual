// ==========================================================================
// T4-E2.js — Knuth-Morris-Pratt (KMP): tabla de prefijos pi y busqueda lineal
//            Instancia del micro-ejemplo: S = "ABAB", T = "ABACABAB"
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const PATRON_S = "ABAB";
const TEXTO_T = "ABACABAB";

const LINEAS_PSEUDOCODIGO = [
  "// Fase 1: Construir tabla de prefijos π[1..m] sobre S",
  "π[1] ← 0; k ← 0",
  "para q ← 2 hasta m hacer",
  "    mientras k > 0 y S[k + 1] ≠ S[q] hacer k ← π[k]",
  "    si S[k + 1] == S[q] entonces k ← k + 1",
  "    π[q] ← k",
  "// Fase 2: Buscar S en T sin retroceder i",
  "q ← 0",
  "para i ← 1 hasta n hacer",
  "    mientras q > 0 y S[q + 1] ≠ T[i] hacer q ← π[q]",
  "    si S[q + 1] == T[i] entonces q ← q + 1",
  "    si q == m retornar i - m + 1",
  "retornar -1"
];

export function generarPasosT4E2() {
  return [
    // Fase 1: tabla pi
    {
      titulo: "Fase 1: caso base π[1] = 0",
      explicacionHtml: `
        <p>Construimos la tabla de prefijos <code>π[1..4]</code> de <code>S = "ABAB"</code>.</p>
        <p>El prefijo <code>"A"</code> de longitud 1 no tiene prefijo propio no vacío, así que <strong><code>π[1] = 0</code></strong> y <code>k = 0</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        fase: "Fase 1: Tabla π",
        tipoFase: "primario",
        pi: [0, null, null, null],
        piActivo: 1,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: false,
        i: null,
        q: 0,
        desplazamiento: 0,
        comparacion: null,
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 1: q = 2 ('AB') → π[2] = 0",
      explicacionHtml: `
        <p>Comparamos <code>S[k + 1] = S[1] = 'A'</code> con <code>S[2] = 'B'</code>: no coinciden.</p>
        <p>Como <code>k = 0</code>, queda <strong><code>π[2] = 0</code></strong> (<code>"AB"</code> no tiene borde propio).</p>
      `,
      linea: [3, 4, 6],
      estado: {
        fase: "Fase 1: Tabla π",
        tipoFase: "primario",
        pi: [0, 0, null, null],
        piActivo: 2,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: false,
        i: null,
        q: 0,
        desplazamiento: 0,
        comparacion: null,
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 1: q = 3 ('ABA') → π[3] = 1",
      explicacionHtml: `
        <p>Comparamos <code>S[1] = 'A'</code> con <code>S[3] = 'A'</code>: ¡empatan! Incrementamos <code>k ← 1</code>.</p>
        <p>Guardamos <strong><code>π[3] = 1</code></strong> porque <code>"ABA"</code> tiene borde propio <code>"A"</code>.</p>
      `,
      linea: [3, 5, 6],
      estado: {
        fase: "Fase 1: Tabla π",
        tipoFase: "primario",
        pi: [0, 0, 1, null],
        piActivo: 3,
        prefijoFin: 1,
        sufijoInicio: 3,
        enFase2: false,
        i: null,
        q: 0,
        desplazamiento: 0,
        comparacion: null,
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 1: q = 4 ('ABAB') → π[4] = 2",
      explicacionHtml: `
        <p>Con <code>k = 1</code>, comparamos <code>S[2] = 'B'</code> con <code>S[4] = 'B'</code>: ¡empatan! Incrementamos <code>k ← 2</code>.</p>
        <p>Guardamos <strong><code>π[4] = 2</code></strong> porque <code>"ABAB"</code> tiene borde propio <code>"AB"</code>. Tabla lista: <code>π = [0, 0, 1, 2]</code>.</p>
      `,
      linea: [3, 5, 6],
      estado: {
        fase: "Fase 1 completa: π = [0,0,1,2]",
        tipoFase: "verde",
        pi: [0, 0, 1, 2],
        piActivo: 4,
        prefijoFin: 2,
        sufijoInicio: 3,
        enFase2: false,
        i: null,
        q: 0,
        desplazamiento: 0,
        comparacion: null,
        consultaPi: null,
        encontradoEn: null
      }
    },

    // Fase 2: busqueda en T = "ABACABAB"
    {
      titulo: "Fase 2: i = 1 → T[1] = 'A' empata con S[1]",
      explicacionHtml: `
        <p>Iniciamos la búsqueda con <code>q = 0</code> e <code>i = 1</code>. Como <code>T[1] = 'A' == S[1]</code>, avanzamos <code>q ← 1</code>.</p>
      `,
      linea: [7, 8, 9, 11],
      estado: {
        fase: "Fase 2: Búsqueda en T",
        tipoFase: "ambar",
        pi: [0, 0, 1, 2],
        piActivo: null,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 1,
        q: 1,
        desplazamiento: 0,
        comparacion: { col: 1, tipo: "empate", texto: "T[1]='A' == S[1]='A' → q ← 1" },
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 2 → T[2] = 'B' empata con S[2]",
      explicacionHtml: `
        <p>Avanzamos a <code>i = 2</code>: <code>T[2] = 'B' == S[2]</code>, por lo que <code>q ← 2</code> (prefijo <code>"AB"</code> empatado).</p>
      `,
      linea: [9, 11],
      estado: {
        fase: "Fase 2: Búsqueda en T",
        tipoFase: "ambar",
        pi: [0, 0, 1, 2],
        piActivo: null,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 2,
        q: 2,
        desplazamiento: 0,
        comparacion: { col: 2, tipo: "empate", texto: "T[2]='B' == S[2]='B' → q ← 2" },
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 3 → T[3] = 'A' empata con S[3]",
      explicacionHtml: `
        <p>En <code>i = 3</code>, <code>T[3] = 'A' == S[3]</code> → <code>q ← 3</code> (llevamos <code>"ABA"</code> empatado).</p>
      `,
      linea: [9, 11],
      estado: {
        fase: "Fase 2: Búsqueda en T",
        tipoFase: "ambar",
        pi: [0, 0, 1, 2],
        piActivo: null,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 3,
        q: 3,
        desplazamiento: 0,
        comparacion: { col: 3, tipo: "empate", texto: "T[3]='A' == S[3]='A' → q ← 3" },
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 4 falla ('C' ≠ 'B') → salta q ← π[3] = 1",
      explicacionHtml: `
        <p>En <code>i = 4</code> ocurre fallo: <code>T[4] = 'C' ≠ S[4] = 'B'</code>. <strong>El índice <code>i</code> NO retrocede</strong>.</p>
        <p>Consultamos <code>π[3] = 1</code> y deslizamos el patrón <code>S</code> hacia la derecha para alinear <code>S[2]</code> con <code>T[4]</code> (aprovechando que <code>T[3] = 'A'</code> ya empata con <code>S[1]</code>).</p>
      `,
      linea: 10,
      estado: {
        fase: "Fallo en i=4: q ← π[3] = 1",
        tipoFase: "rojo",
        pi: [0, 0, 1, 2],
        piActivo: 3,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 4,
        q: 1,
        desplazamiento: 2,
        comparacion: { col: 4, tipo: "fallo", texto: "T[4]='C' ≠ S[4]='B' → consulta π[3] = 1" },
        consultaPi: "q: 3 → π[3] = 1 (S se desliza +2)",
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 4 vuelve a fallar → q ← π[1] = 0",
      explicacionHtml: `
        <p>Aún en <code>i = 4</code>, <code>T[4] = 'C' ≠ S[2] = 'B'</code>: retrocedemos <code>q ← π[1] = 0</code>.</p>
        <p>Finalmente <code>T[4] = 'C' ≠ S[1] = 'A'</code> con <code>q = 0</code>, así que <code>i</code> avanza a <code>5</code> con el patrón alineado desde la columna 5.</p>
      `,
      linea: 10,
      estado: {
        fase: "Fallo en i=4: q ← π[1] = 0",
        tipoFase: "rojo",
        pi: [0, 0, 1, 2],
        piActivo: 1,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 4,
        q: 0,
        desplazamiento: 3,
        comparacion: { col: 4, tipo: "fallo", texto: "T[4]='C' ≠ S[2]='B' → π[1] = 0; 'C' ≠ 'A'" },
        consultaPi: "q: 1 → π[1] = 0 (i sigue en 4 sin retroceder)",
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 5 → T[5] = 'A' empata con S[1]",
      explicacionHtml: `
        <p>En <code>i = 5</code> el patrón comienza en la columna 5: <code>T[5] = 'A' == S[1]</code> → <code>q ← 1</code>.</p>
      `,
      linea: [9, 11],
      estado: {
        fase: "Fase 2: Búsqueda en T",
        tipoFase: "ambar",
        pi: [0, 0, 1, 2],
        piActivo: null,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 5,
        q: 1,
        desplazamiento: 4,
        comparacion: { col: 5, tipo: "empate", texto: "T[5]='A' == S[1]='A' → q ← 1" },
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 6 → T[6] = 'B' empata con S[2]",
      explicacionHtml: `
        <p>En <code>i = 6</code>, <code>T[6] = 'B' == S[2]</code> → <code>q ← 2</code>.</p>
      `,
      linea: [9, 11],
      estado: {
        fase: "Fase 2: Búsqueda en T",
        tipoFase: "ambar",
        pi: [0, 0, 1, 2],
        piActivo: null,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 6,
        q: 2,
        desplazamiento: 4,
        comparacion: { col: 6, tipo: "empate", texto: "T[6]='B' == S[2]='B' → q ← 2" },
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 7 → T[7] = 'A' empata con S[3]",
      explicacionHtml: `
        <p>En <code>i = 7</code>, <code>T[7] = 'A' == S[3]</code> → <code>q ← 3</code> (solo falta una letra).</p>
      `,
      linea: [9, 11],
      estado: {
        fase: "Fase 2: Búsqueda en T",
        tipoFase: "ambar",
        pi: [0, 0, 1, 2],
        piActivo: null,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 7,
        q: 3,
        desplazamiento: 4,
        comparacion: { col: 7, tipo: "empate", texto: "T[7]='A' == S[3]='A' → q ← 3" },
        consultaPi: null,
        encontradoEn: null
      }
    },
    {
      titulo: "Fase 2: i = 8 → ¡ocurrencia encontrada en posición 5!",
      explicacionHtml: `
        <p>En <code>i = 8</code>, <code>T[8] = 'B' == S[4]</code> → <code>q = 4 = m</code>.</p>
        <p>Devolvemos el índice de inicio <strong><code>i − m + 1 = 8 − 4 + 1 = 5</code></strong> en tiempo lineal O(|<var>S</var>| + |<var>T</var>|).</p>
      `,
      linea: [11, 12],
      estado: {
        fase: "¡Match en posición 5!",
        tipoFase: "verde",
        pi: [0, 0, 1, 2],
        piActivo: null,
        prefijoFin: 0,
        sufijoInicio: null,
        enFase2: true,
        i: 8,
        q: 4,
        desplazamiento: 4,
        comparacion: { col: 8, tipo: "empate", texto: "q = 4 = m → retorna 8 − 4 + 1 = 5" },
        consultaPi: null,
        encontradoEn: 5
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
  const pasos = generarPasosT4E2();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : estado.tipoFase === "rojo"
            ? "pildora-fase pildora-fase--rojo"
            : "pildora-fase";

    // Bloque A: Tabla pi
    const filasS = Array.from(PATRON_S)
      .map((ch, idx0) => {
        const idx = idx0 + 1;
        const clases = [];
        if (estado.piActivo === idx && !estado.enFase2) clases.push("celda-calculada");
        else if (estado.prefijoFin > 0 && idx <= estado.prefijoFin) clases.push("celda-consultada");
        else if (estado.sufijoInicio !== null && idx >= estado.sufijoInicio && idx <= estado.piActivo) {
          clases.push("celda-optima");
        }
        return `<td class="${clases.join(" ")}">${ch}</td>`;
      })
      .join("");

    const filasPi = estado.pi
      .map((val, idx0) => {
        const idx = idx0 + 1;
        const cls = estado.piActivo === idx ? "celda-calculada" : "";
        return `<td class="${cls}">${val === null ? "·" : val}</td>`;
      })
      .join("");

    // Bloque B: Alineacion dinamica T[1..8] vs S[1..4]
    const celdasT = Array.from(TEXTO_T)
      .map((ch, idx0) => {
        const col = idx0 + 1;
        const clases = ["kmp-celda"];
        if (estado.encontradoEn && col >= estado.encontradoEn && col < estado.encontradoEn + PATRON_S.length) {
          clases.push("kmp-celda--empate");
        } else if (estado.comparacion && estado.comparacion.col === col) {
          clases.push(estado.comparacion.tipo === "empate" ? "kmp-celda--empate" : "kmp-celda--fallo");
        } else if (estado.enFase2 && col > estado.desplazamiento && col <= estado.desplazamiento + estado.q) {
          clases.push("kmp-celda--prefijo");
        }
        return `<div class="${clases.join(" ")}"><span>${ch}</span><span class="ficha-char__idx">${col}</span></div>`;
      })
      .join("");

    let celdasS = "";
    for (let col = 1; col <= TEXTO_T.length; col += 1) {
      const idxS = col - estado.desplazamiento; // 1..4 si cae dentro del patron
      if (idxS < 1 || idxS > PATRON_S.length || !estado.enFase2) {
        celdasS += `<div class="kmp-celda kmp-celda--vacia"></div>`;
      } else {
        const clases = ["kmp-celda"];
        if (estado.encontradoEn) {
          clases.push("kmp-celda--empate");
        } else if (estado.comparacion && estado.comparacion.col === col) {
          clases.push(estado.comparacion.tipo === "empate" ? "kmp-celda--empate" : "kmp-celda--fallo");
        } else if (idxS <= estado.q) {
          clases.push("kmp-celda--prefijo");
        }
        celdasS += `<div class="${clases.join(" ")}"><span>${PATRON_S[idxS - 1]}</span><span class="ficha-char__idx">S[${idxS}]</span></div>`;
      }
    }

    const bannerComparacion = estado.comparacion
      ? `
        <div class="caja-oraculo">
          <div>
            <div class="subtitulo-bloque" style="margin-bottom: 0.12rem;">Comparación activa (i = ${estado.i}, q = ${estado.q})</div>
            <div class="caja-oraculo__consulta">${estado.comparacion.texto}</div>
          </div>
          ${
            estado.consultaPi
              ? `<span class="caja-oraculo__respuesta">${estado.consultaPi}</span>`
              : `<span class="caja-oraculo__respuesta caja-oraculo__respuesta--gratis">i avanza monótonamente</span>`
          }
        </div>
      `
      : "";

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">KMP — Buscar S = "ABAB" en T = "ABACABAB"</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="tabla-dp-contenedor">
            <div class="subtitulo-bloque">Bloque A — Patrón S y tabla de prefijos π[1..4] (referencia permanente)</div>
            <table class="tabla-dp">
              <thead>
                <tr>
                  <th class="encabezado-fila">Posición q</th>
                  <th>1</th><th>2</th><th>3</th><th>4</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th class="encabezado-fila">S[q]</th>
                  ${filasS}
                </tr>
                <tr>
                  <th class="encabezado-fila">π[q]</th>
                  ${filasPi}
                </tr>
              </tbody>
            </table>
          </div>

          <div class="arreglo-banda">
            <div class="subtitulo-bloque">Bloque B — Alineación dinámica de S debajo de T (desplazamiento = ${estado.desplazamiento})</div>
            <div class="kmp-rejilla-alineada" style="margin-bottom: 0.35rem;">
              <span class="kmp-etiqueta-fila">Texto T:</span>
              ${celdasT}
            </div>
            <div class="kmp-rejilla-alineada">
              <span class="kmp-etiqueta-fila">Patrón S:</span>
              ${celdasS}
            </div>
          </div>

          ${bannerComparacion}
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

export const configuracionT4E2 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT4E2
};
