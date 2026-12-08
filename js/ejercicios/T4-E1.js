// ==========================================================================
// T4-E1.js — Patron en matriz 5x5 con 8 vecinos (Backtracking con marca #)
//            Instancia del enunciado: buscar "MICROSOFT" en matriz 5x5
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

export const MATRIZ_T4E1 = [
  ["A", "C", "P", "R", "C"],
  ["X", "S", "O", "P", "C"],
  ["V", "O", "V", "N", "I"],
  ["W", "G", "F", "M", "N"],
  ["Q", "A", "T", "I", "T"]
];

export const PATRON_T4E1 = "MICROSOFT";

export const RUTA_GANADORA_T4E1 = [
  [3, 3], // M
  [2, 4], // I
  [1, 4], // C
  [0, 3], // R
  [1, 2], // O
  [1, 1], // S
  [2, 1], // O
  [3, 2], // F
  [4, 2]  // T
];

const LINEAS_PSEUDOCODIGO = [
  "para cada casilla (r, c) en M hacer",
  "    si M[r][c] == P[1] y buscar(r, c, 1) retornar Verdadero",
  "funcion buscar(r, c, k):",
  "    si k == |P| retornar Verdadero",
  "    temp ← M[r][c]; M[r][c] ← '#'  // marcar casilla ocupada",
  "    para cada uno de los 8 vecinos (nr, nc) validos hacer",
  "        si M[nr][nc] == P[k + 1] y buscar(nr, nc, k + 1) entonces",
  "            M[r][c] ← temp; retornar Verdadero",
  "    M[r][c] ← temp  // backtrack: restaurar letra original",
  "    retornar Falso"
];

export function generarPasosT4E1() {
  return [
    {
      titulo: "Escaneo de inicios: única 'M' en (3, 3)",
      explicacionHtml: `
        <p>Buscamos el patrón <code>P = "MICROSOFT"</code> (longitud 9) usando coordenadas 0-indexadas <code>(fila, col)</code>.</p>
        <p>Al recorrer la matriz 5×5, la única casilla con <code>P[1] = 'M'</code> está en <strong><code>(3, 3)</code></strong>; desde ahí lanzamos <code>buscar(3, 3, 1)</code>.</p>
      `,
      linea: [1, 2],
      estado: {
        fase: "Inicio en M(3,3)",
        tipoFase: "primario",
        k: 1,
        camino: [[3, 3]],
        marcadas: [],
        actual: [3, 3],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Rama fallida (1/3): probar vecino inferior I(4, 3)",
      explicacionHtml: `
        <p>Marcamos <code>(3, 3) ← '#'</code> y probamos primero el vecino inferior <strong><code>(4, 3) = 'I'</code></strong> para <code>P[2] = 'I'</code>.</p>
        <p>Ahora <code>k = 2</code> y ambas casillas quedan ocupadas con <code>#</code>.</p>
      `,
      linea: [3, 5, 6, 7],
      estado: {
        fase: "Explorando rama I(4,3)",
        tipoFase: "ambar",
        k: 2,
        camino: [[3, 3], [4, 3]],
        marcadas: [[3, 3], [4, 3]],
        actual: [4, 3],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Rama fallida (2/3): ningún vecino de (4, 3) tiene 'C'",
      explicacionHtml: `
        <p>Desde <code>(4, 3)</code> buscamos <code>P[3] = 'C'</code> entre sus vecinos válidos: <code>(3,2)=F</code>, <code>(3,3)=#</code>, <code>(3,4)=N</code>, <code>(4,2)=T</code>, <code>(4,4)=T</code>.</p>
        <p>Ninguno coincide con <code>'C'</code>: esta rama llega a un callejón sin salida.</p>
      `,
      linea: [6, 10],
      estado: {
        fase: "Callejón sin salida en (4,3)",
        tipoFase: "rojo",
        k: 2,
        camino: [[3, 3], [4, 3]],
        marcadas: [[3, 3], [4, 3]],
        actual: [4, 3],
        bloqueada: null,
        backtrackCelda: [4, 3],
        exito: false
      }
    },
    {
      titulo: "Rama fallida (3/3): Backtrack restaurando (4, 3) ← 'I'",
      explicacionHtml: `
        <p>Ejecutamos <strong>retroceso (backtrack)</strong>: restauramos <code>M[4][3] ← 'I'</code> y devolvemos <code>Falso</code> a <code>(3, 3)</code>.</p>
        <p>Regresamos a <code>M(3, 3)</code> (<code>k = 1</code>) para intentar el siguiente vecino con <code>'I'</code>.</p>
      `,
      linea: [9, 10],
      estado: {
        fase: "Backtrack: restaura (4,3)",
        tipoFase: "rojo",
        k: 1,
        camino: [[3, 3]],
        marcadas: [[3, 3]],
        actual: [3, 3],
        bloqueada: null,
        backtrackCelda: [4, 3],
        exito: false
      }
    },
    {
      titulo: "Camino válido: k = 2 en vecino diagonal I(2, 4)",
      explicacionHtml: `
        <p>Desde <code>M(3, 3)</code> probamos el vecino diagonal superior derecho <strong><code>(2, 4) = 'I'</code></strong>.</p>
        <p>Emparejamos <code>"MI"</code> y marcamos <code>(2, 4) ← '#'</code>.</p>
      `,
      linea: [5, 6, 7],
      estado: {
        fase: "Avanzando: k = 2 (MI)",
        tipoFase: "ambar",
        k: 2,
        camino: RUTA_GANADORA_T4E1.slice(0, 2),
        marcadas: RUTA_GANADORA_T4E1.slice(0, 2),
        actual: [2, 4],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Avance: k = 3 en C(1, 4)",
      explicacionHtml: `
        <p>Desde <code>I(2, 4)</code> subimos al vecino <strong><code>(1, 4) = 'C'</code></strong> para <code>P[3] = 'C'</code> y lo marcamos con <code>#</code>.</p>
      `,
      linea: [5, 6, 7],
      estado: {
        fase: "Avanzando: k = 3 (MIC)",
        tipoFase: "ambar",
        k: 3,
        camino: RUTA_GANADORA_T4E1.slice(0, 3),
        marcadas: RUTA_GANADORA_T4E1.slice(0, 3),
        actual: [1, 4],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Avance: k = 4 en R(0, 3)",
      explicacionHtml: `
        <p>Desde <code>C(1, 4)</code> tomamos el vecino diagonal <strong><code>(0, 3) = 'R'</code></strong> para <code>P[4] = 'R'</code>.</p>
      `,
      linea: [5, 6, 7],
      estado: {
        fase: "Avanzando: k = 4 (MICR)",
        tipoFase: "ambar",
        k: 4,
        camino: RUTA_GANADORA_T4E1.slice(0, 4),
        marcadas: RUTA_GANADORA_T4E1.slice(0, 4),
        actual: [0, 3],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Avance: k = 5 en O(1, 2)",
      explicacionHtml: `
        <p>Desde <code>R(0, 3)</code> bajamos en diagonal a <strong><code>(1, 2) = 'O'</code></strong> para <code>P[5] = 'O'</code> y marcamos <code>(1, 2) ← '#'</code>.</p>
      `,
      linea: [5, 6, 7],
      estado: {
        fase: "Avanzando: k = 5 (MICRO)",
        tipoFase: "ambar",
        k: 5,
        camino: RUTA_GANADORA_T4E1.slice(0, 5),
        marcadas: RUTA_GANADORA_T4E1.slice(0, 5),
        actual: [1, 2],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Avance: k = 6 en S(1, 1)",
      explicacionHtml: `
        <p>Desde <code>O(1, 2)</code> avanzamos a la izquierda a <strong><code>(1, 1) = 'S'</code></strong> para <code>P[6] = 'S'</code>.</p>
        <p>Ahora necesitamos la segunda <code>'O'</code> del patrón (<code>P[7] = 'O'</code>).</p>
      `,
      linea: [5, 6, 7],
      estado: {
        fase: "Avanzando: k = 6 (MICROS)",
        tipoFase: "ambar",
        k: 6,
        camino: RUTA_GANADORA_T4E1.slice(0, 6),
        marcadas: RUTA_GANADORA_T4E1.slice(0, 6),
        actual: [1, 1],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Regla '#': (1, 2) bloqueada → toma O(2, 1)",
      explicacionHtml: `
        <p>Desde <code>S(1, 1)</code> buscamos <code>'O'</code>: el vecino derecho <code>(1, 2)</code> tenía <code>'O'</code>, pero está marcado con <strong><code>#</code></strong> (prohibido reutilizar la misma casilla).</p>
        <p>En su lugar avanzamos al vecino libre <strong><code>(2, 1) = 'O'</code></strong> (<code>k = 7</code>).</p>
      `,
      linea: [6, 7],
      estado: {
        fase: "Evita # en (1,2) → O(2,1)",
        tipoFase: "ambar",
        k: 7,
        camino: RUTA_GANADORA_T4E1.slice(0, 7),
        marcadas: RUTA_GANADORA_T4E1.slice(0, 7),
        actual: [2, 1],
        bloqueada: [1, 2],
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Avance: k = 8 en F(3, 2)",
      explicacionHtml: `
        <p>Desde <code>O(2, 1)</code> descendemos en diagonal al vecino <strong><code>(3, 2) = 'F'</code></strong> para <code>P[8] = 'F'</code>.</p>
      `,
      linea: [5, 6, 7],
      estado: {
        fase: "Avanzando: k = 8 (MICROSOF)",
        tipoFase: "ambar",
        k: 8,
        camino: RUTA_GANADORA_T4E1.slice(0, 8),
        marcadas: RUTA_GANADORA_T4E1.slice(0, 8),
        actual: [3, 2],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Avance: k = 9 en T(4, 2) → ¡patrón completo!",
      explicacionHtml: `
        <p>Desde <code>F(3, 2)</code> bajamos a <strong><code>(4, 2) = 'T'</code></strong> alcanzando <code>k = 9 = |P|</code>.</p>
        <p>Se cumple el caso base <code>k == |P|</code> y la recursión comienza a devolver <code>Verdadero</code>.</p>
      `,
      linea: [4, 7],
      estado: {
        fase: "k = 9 = |P| alcanzado",
        tipoFase: "verde",
        k: 9,
        camino: RUTA_GANADORA_T4E1,
        marcadas: RUTA_GANADORA_T4E1,
        actual: [4, 2],
        bloqueada: null,
        backtrackCelda: null,
        exito: false
      }
    },
    {
      titulo: "Éxito: marcas '#' restauradas y ruta MICROSOFT validada",
      explicacionHtml: `
        <p>Todas las llamadas recursivas restauran sus marcas <code>#</code> originales y devuelven <strong>Verdadero</strong>.</p>
        <p>Ruta válida de 9 casillas distintas (8 vecinos): <code>(3,3)→(2,4)→(1,4)→(0,3)→(1,2)→(1,1)→(2,1)→(3,2)→(4,2)</code>.</p>
      `,
      linea: [2, 8],
      estado: {
        fase: "Éxito: MICROSOFT encontrado",
        tipoFase: "verde",
        k: 9,
        camino: RUTA_GANADORA_T4E1,
        marcadas: [],
        actual: null,
        bloqueada: null,
        backtrackCelda: null,
        exito: true
      }
    }
  ];
}

function renderizarPolilineaSvg(camino, esExito) {
  if (!camino || camino.length < 2) return "";
  // Escenario 310x310 con 5 celdas y gap de 6px: paso = 63.2px, centro inicial = 28.6px
  const centro = (idx) => 28.6 + idx * 63.2;
  const puntos = camino.map(([r, c]) => `${centro(c).toFixed(1)},${centro(r).toFixed(1)}`).join(" ");
  const color = esExito ? "var(--color-normal)" : "var(--color-ambar)";

  return `
    <svg class="matriz-svg-capa" viewBox="0 0 310 310" aria-hidden="true">
      <polyline
        points="${puntos}"
        fill="none"
        stroke="${color}"
        stroke-width="3.4"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.72"
      />
    </svg>
  `;
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  const pasos = generarPasosT4E1();

  function renderizarEstado(estado) {
    const claseFase =
      estado.tipoFase === "ambar"
        ? "pildora-fase pildora-fase--ambar"
        : estado.tipoFase === "verde"
          ? "pildora-fase pildora-fase--verde"
          : estado.tipoFase === "rojo"
            ? "pildora-fase pildora-fase--rojo"
            : "pildora-fase";

    const mapaOrden = new Map(estado.camino.map(([r, c], idx) => [`${r},${c}`, idx + 1]));
    const setMarcadas = new Set(estado.marcadas.map(([r, c]) => `${r},${c}`));
    const claveActual = estado.actual ? `${estado.actual[0]},${estado.actual[1]}` : "";
    const claveBloq = estado.bloqueada ? `${estado.bloqueada[0]},${estado.bloqueada[1]}` : "";
    const claveBack = estado.backtrackCelda
      ? `${estado.backtrackCelda[0]},${estado.backtrackCelda[1]}`
      : "";

    const fichasPatron = Array.from(PATRON_T4E1)
      .map((ch, idx) => {
        const pos = idx + 1;
        let cls = "";
        if (estado.exito || pos < estado.k) cls = "ficha-char--ok";
        else if (pos === estado.k) cls = "ficha-char--activo";
        return `<span class="ficha-char ${cls}"><span>${ch}</span><span class="ficha-char__idx">${pos}</span></span>`;
      })
      .join("");

    let celdasHtml = "";
    for (let r = 0; r < 5; r += 1) {
      for (let c = 0; c < 5; c += 1) {
        const clave = `${r},${c}`;
        const letra = MATRIZ_T4E1[r][c];
        const orden = mapaOrden.get(clave);
        const marcada = setMarcadas.has(clave);
        const clases = ["celda-matriz"];

        if (estado.exito && orden) {
          clases.push("exito");
        } else if (clave === claveBloq) {
          clases.push("bloqueada");
        } else if (clave === claveBack) {
          clases.push("backtrack");
        } else if (clave === claveActual) {
          clases.push("actual");
        } else if (orden) {
          clases.push("en-camino");
        }

        celdasHtml += `
          <div class="${clases.join(" ")}">
            <span class="celda-matriz__coord">${r},${c}</span>
            ${marcada ? '<span class="celda-matriz__marca">#</span>' : ""}
            <span style="${marcada ? "opacity: 0.72;" : ""}">${letra}</span>
            ${orden ? `<span class="celda-matriz__orden">${orden}</span>` : ""}
          </div>
        `;
      }
    }

    const pilaTexto = estado.camino.map(([r, c]) => `${MATRIZ_T4E1[r][c]}(${r},${c})`).join(" → ");

    lienzo.innerHTML = `
      <div class="panel__cabecera">
        <h2 class="panel__titulo">Matriz 5 × 5 — Backtracking con 8 vecinos</h2>
        <span class="${claseFase}">${estado.fase}</span>
      </div>
      <div class="lienzo-cuerpo">
        <div class="lienzo-pila">
          <div class="cadenas-barra">
            <div class="cadena-linea">
              <span class="cadena-etiqueta">Patrón P:</span>
              <div class="cadena-fichas">${fichasPatron}</div>
              <span class="pildora-metrica pildora-metrica--ambar">Profundidad k = ${estado.k} / ${PATRON_T4E1.length}</span>
            </div>
          </div>

          <div class="arreglo-banda matriz-envoltura">
            <div class="subtitulo-bloque">Coordenadas 0-indexadas (fila, col) · '#' indica casilla temporalmente ocupada</div>
            <div class="matriz-escenario">
              ${renderizarPolilineaSvg(estado.camino, estado.exito)}
              <div class="matriz-rejilla">${celdasHtml}</div>
            </div>
            <div class="nota-ventana" style="width: 100%;">
              <span><strong>Pila activa:</strong> <code>${pilaTexto || "∅"}</code></span>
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

export const configuracionT4E1 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasos: generarPasosT4E1
};
