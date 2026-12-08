// ==========================================================================
// T3-E3.js — Shuffle de dos cadenas (tabla booleana 2D DP[i][j])
//            Caso 1: "cchocohilaptes" (SI) | Caso 2: "chocochilatspe" (NO)
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const CADENA_X = "chocolate";
const CADENA_Y = "chips";
const CASOS = {
  valido: {
    clave: "valido",
    etiquetaTab: 'Caso 1: "cchocohilaptes" (SÍ es shuffle)',
    z: "cchocohilaptes"
  },
  invalido: {
    clave: "invalido",
    etiquetaTab: 'Caso 2: "chocochilatspe" (NO es shuffle)',
    z: "chocochilatspe"
  }
};

const LINEAS_PSEUDOCODIGO = [
  "si |Z| ≠ |X| + |Y| retornar Falso",
  "DP[0][0] ← Verdadero",
  "para j ← 1 hasta m hacer DP[0][j] ← DP[0][j - 1] y (Y[j] == Z[j])",
  "para i ← 1 hasta n hacer",
  "    DP[i][0] ← DP[i - 1][0] y (X[i] == Z[i])",
  "    para j ← 1 hasta m hacer",
  "        desdeX ← DP[i - 1][j] y (X[i] == Z[i + j])",
  "        desdeY ← DP[i][j - 1] y (Y[j] == Z[i + j])",
  "        DP[i][j] ← desdeX o desdeY",
  "retornar DP[n][m]"
];

function calcularTablaYCamino(x, y, z) {
  const n = x.length;
  const m = y.length;
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(false));
  const origen = Array.from({ length: n + 1 }, () => Array(m + 1).fill(""));

  dp[0][0] = true;
  origen[0][0] = "inicio";

  for (let j = 1; j <= m; j += 1) {
    if (dp[0][j - 1] && y[j - 1] === z[j - 1]) {
      dp[0][j] = true;
      origen[0][j] = "Y";
    }
  }

  for (let i = 1; i <= n; i += 1) {
    if (dp[i - 1][0] && x[i - 1] === z[i - 1]) {
      dp[i][0] = true;
      origen[i][0] = "X";
    }
    for (let j = 1; j <= m; j += 1) {
      const desdeX = dp[i - 1][j] && x[i - 1] === z[i + j - 1];
      const desdeY = dp[i][j - 1] && y[j - 1] === z[i + j - 1];
      dp[i][j] = desdeX || desdeY;
      if (desdeX && desdeY) origen[i][j] = "XY";
      else if (desdeX) origen[i][j] = "X";
      else if (desdeY) origen[i][j] = "Y";
    }
  }

  // Reconstruir camino si DP[n][m] es verdadero
  const camino = [];
  const coloresZ = Array(z.length).fill("");
  if (dp[n][m]) {
    let i = n;
    let j = m;
    camino.push([i, j]);
    while (i > 0 || j > 0) {
      const orig = origen[i][j];
      if (i > 0 && (orig === "X" || orig === "XY") && dp[i - 1][j] && x[i - 1] === z[i + j - 1]) {
        coloresZ[i + j - 1] = "X";
        i -= 1;
      } else {
        coloresZ[i + j - 1] = "Y";
        j -= 1;
      }
      camino.push([i, j]);
    }
    camino.reverse();
  }

  // Ultima frontera viva (maximo i + j con DP[i][j] = true)
  let maxSuma = 0;
  const frontera = [];
  for (let i = 0; i <= n; i += 1) {
    for (let j = 0; j <= m; j += 1) {
      if (dp[i][j] && i + j > maxSuma) {
        maxSuma = i + j;
      }
    }
  }
  for (let i = 0; i <= n; i += 1) {
    for (let j = 0; j <= m; j += 1) {
      if (dp[i][j] && i + j === maxSuma) {
        frontera.push([i, j]);
      }
    }
  }

  return { dp, origen, camino, coloresZ, frontera, maxSuma };
}

function clonarMatrizParcial(dp, filaMaxima) {
  return dp.map((fila, idx) => (idx <= filaMaxima ? [...fila] : fila.map(() => null)));
}

export function generarPasosT3E3(claveCaso = "valido") {
  const caso = CASOS[claveCaso] || CASOS.valido;
  const z = caso.z;
  const n = CADENA_X.length;
  const m = CADENA_Y.length;
  const { dp, origen, camino, coloresZ, frontera, maxSuma } = calcularTablaYCamino(
    CADENA_X,
    CADENA_Y,
    z
  );

  const pasos = [];

  // Paso 1: Fila base i = 0
  const verdaderasFila0 = [];
  for (let j = 0; j <= m; j += 1) {
    if (dp[0][j]) verdaderasFila0.push(`(0,${j})`);
  }
  pasos.push({
    titulo: "Inicialización: DP[0][0] = V y fila base i = 0",
    explicacionHtml: `
      <p>Marcamos <code>DP[0][0] = V</code> (dos cadenas vacías forman <code>ε</code>) y llenamos la fila <code>i = 0</code> usando solo prefijos de <code>Y = "${CADENA_Y}"</code>.</p>
      <p>Celdas verdaderas en la fila 0: <strong>${verdaderasFila0.join(", ")}</strong>.</p>
    `,
    linea: [1, 2, 3],
    estado: {
      caso: caso.clave,
      z,
      filaActiva: 0,
      dpParcial: clonarMatrizParcial(dp, 0),
      camino: [],
      frontera: [],
      coloresZ: Array(z.length).fill(""),
      conflictoIndices: [],
      fase: "Fila base i = 0",
      tipoFase: "primario"
    }
  });

  // Pasos 2..10: Llenado fila por fila i = 1..9
  for (let i = 1; i <= n; i += 1) {
    const detalles = [];
    for (let j = 0; j <= m; j += 1) {
      if (dp[i][j]) {
        const orig = origen[i][j];
        const via =
          orig === "XY"
            ? `↑ X[${i}]='${CADENA_X[i - 1]}' o ← Y[${j}]='${CADENA_Y[j - 1]}'`
            : orig === "X"
              ? `↑ X[${i}]='${CADENA_X[i - 1]}' = Z[${i + j}]`
              : `← Y[${j}]='${CADENA_Y[j - 1]}' = Z[${i + j}]`;
        detalles.push(`<code>DP[${i}][${j}]=V</code> (${via})`);
      }
    }

    const textoDetalles =
      detalles.length > 0
        ? `<p>Celdas <strong>V</strong> en la fila <code>i = ${i}</code> (carácter <code>X[${i}] = '${CADENA_X[i - 1]}'</code>):</p><ul>${detalles
            .map((d) => `<li>${d}</li>`)
            .join("")}</ul>`
        : `<p>En la fila <code>i = ${i}</code> (<code>X[${i}] = '${CADENA_X[i - 1]}'</code>) <strong>ninguna celda resultó verdadera</strong>: todas las ramas válidas quedaron bloqueadas antes de completar <code>Z</code>.</p>`;

    pasos.push({
      titulo: `Fila i = ${i} (prefijo X[1..${i}] = "${CADENA_X.slice(0, i)}")`,
      explicacionHtml: textoDetalles,
      linea: [4, 5, 6, 7, 8, 9],
      estado: {
        caso: caso.clave,
        z,
        filaActiva: i,
        dpParcial: clonarMatrizParcial(dp, i),
        camino: [],
        frontera: [],
        coloresZ: Array(z.length).fill(""),
        conflictoIndices: [],
        fase: `Llenando fila i = ${i} / ${n}`,
        tipoFase: "ambar"
      }
    });
  }

  // Paso 11: Resultado final y reconstruccion / conflicto
  if (dp[n][m]) {
    pasos.push({
      titulo: `Resultado: DP[${n}][${m}] = V → "${z}" SÍ es shuffle`,
      explicacionHtml: `
        <p>Como <strong><code>DP[9][5] = V</code></strong>, existe un camino válido desde <code>(0,0)</code> hasta <code>(9,5)</code> (resaltado en azul sobre la tabla).</p>
        <p>Arriba se muestra <code>Z</code> coloreada por origen: <strong style="color:var(--color-primario-texto)">azul = X ("chocolate")</strong> y <strong style="color:var(--color-ambar-texto)">ámbar = Y ("chips")</strong>, conservando el orden relativo de ambas.</p>
      `,
      linea: 10,
      estado: {
        caso: caso.clave,
        z,
        filaActiva: null,
        dpParcial: clonarMatrizParcial(dp, n),
        camino,
        frontera: [],
        coloresZ,
        conflictoIndices: [],
        fase: "DP[9][5] = V (SÍ es shuffle)",
        tipoFase: "verde"
      }
    });
  } else {
    const idxS = z.indexOf("s");
    const idxP = z.indexOf("p");
    const fronteraTexto = frontera.map(([fi, fj]) => `(${fi},${fj})`).join(", ");
    pasos.push({
      titulo: `Resultado: DP[${n}][${m}] = F → "${z}" NO es shuffle`,
      explicacionHtml: `
        <p>Como <strong><code>DP[9][5] = F</code></strong>, no existe ningún camino hasta <code>(9,5)</code>. La última frontera viva alcanza solo longitud <code>${maxSuma}</code> en <code>${fronteraTexto}</code>.</p>
        <p><strong>Conflicto en <code>Z</code>:</strong> las letras <code>'s'</code> (pos. ${idxS + 1}) y <code>'p'</code> (pos. ${idxP + 1}) solo existen en <code>Y = "chips"</code>, pero aparecen invertidas (<code>sp</code> en vez de <code>ps</code>).</p>
      `,
      linea: 10,
      estado: {
        caso: caso.clave,
        z,
        filaActiva: null,
        dpParcial: clonarMatrizParcial(dp, n),
        camino: [],
        frontera,
        coloresZ: Array(z.length).fill(""),
        conflictoIndices: [idxS, idxP],
        fase: "DP[9][5] = F (NO es shuffle)",
        tipoFase: "rojo"
      }
    });
  }

  return pasos;
}

function renderizarFichasCadena(texto, claseFija, coloresPorIndice = null, conflictos = []) {
  const setConflicto = new Set(conflictos);
  return Array.from(texto)
    .map((ch, idx) => {
      let claseExtra = claseFija;
      if (setConflicto.has(idx)) {
        claseExtra = "ficha-char--error";
      } else if (coloresPorIndice && coloresPorIndice[idx] === "X") {
        claseExtra = "ficha-char--x";
      } else if (coloresPorIndice && coloresPorIndice[idx] === "Y") {
        claseExtra = "ficha-char--y";
      }
      return `<span class="ficha-char ${claseExtra}"><span>${ch}</span><span class="ficha-char__idx">${idx + 1}</span></span>`;
    })
    .join("");
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  let casoActivo = "valido";

  lienzo.innerHTML = `
    <div class="panel__cabecera">
      <h2 class="panel__titulo">Shuffle de Cadenas — Tabla Booleana 2D (10 × 6)</h2>
      <span class="pildora-fase" data-rol="badge-fase">Inicializando</span>
    </div>
    <div class="tabs-escenario" role="tablist" aria-label="Selector de caso de shuffle">
      <button type="button" class="tab-escenario activo" data-caso="valido" role="tab" aria-selected="true">
        ${CASOS.valido.etiquetaTab}
      </button>
      <button type="button" class="tab-escenario" data-caso="invalido" role="tab" aria-selected="false">
        ${CASOS.invalido.etiquetaTab}
      </button>
    </div>
    <div class="lienzo-cuerpo" data-rol="cuerpo-shuffle"></div>
  `;

  const badgeFase = lienzo.querySelector('[data-rol="badge-fase"]');
  const cuerpo = lienzo.querySelector('[data-rol="cuerpo-shuffle"]');
  const botonesTab = Array.from(lienzo.querySelectorAll(".tab-escenario[data-caso]"));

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

    const setCamino = new Set(estado.camino.map(([i, j]) => `${i},${j}`));
    const setFrontera = new Set(estado.frontera.map(([i, j]) => `${i},${j}`));

    const colsHeader = ["ε", ...Array.from(CADENA_Y)]
      .map((ch, j) => `<th>${j === 0 ? "0 (ε)" : `${j} (${ch})`}</th>`)
      .join("");

    const filasHtml = ["ε", ...Array.from(CADENA_X)]
      .map((ch, i) => {
        const esFilaActiva = estado.filaActiva === i;
        const celdas = Array.from({ length: CADENA_Y.length + 1 }, (_v, j) => {
          const valor = estado.dpParcial[i][j];
          const clave = `${i},${j}`;
          const clases = [];
          let texto = "·";

          if (valor === true) {
            clases.push("celda-v");
            texto = "V";
          } else if (valor === false) {
            clases.push("celda-f");
            texto = "F";
          }

          if (esFilaActiva) clases.push("celda-fila-activa");
          if (setCamino.has(clave)) clases.push("celda-camino");
          if (setFrontera.has(clave)) clases.push("celda-frontera");

          return `<td class="${clases.join(" ")}">${texto}</td>`;
        }).join("");

        return `
          <tr class="${esFilaActiva ? "fila-activa" : ""}">
            <th>${i === 0 ? "0 (ε)" : `${i} (${ch})`}</th>
            ${celdas}
          </tr>
        `;
      })
      .join("");

    cuerpo.innerHTML = `
      <div class="lienzo-pila">
        <div class="cadenas-barra">
          <div class="cadena-linea">
            <span class="cadena-etiqueta">X (9):</span>
            <div class="cadena-fichas">${renderizarFichasCadena(CADENA_X, "ficha-char--x")}</div>
          </div>
          <div class="cadena-linea">
            <span class="cadena-etiqueta">Y (5):</span>
            <div class="cadena-fichas">${renderizarFichasCadena(CADENA_Y, "ficha-char--y")}</div>
          </div>
          <div class="cadena-linea">
            <span class="cadena-etiqueta">Z (14):</span>
            <div class="cadena-fichas">${renderizarFichasCadena(estado.z, "", estado.coloresZ, estado.conflictoIndices)}</div>
          </div>
        </div>

        <div class="tabla-dp-contenedor">
          <div class="subtitulo-bloque">Matriz booleana DP[i][j] (filas = prefijos de X · columnas = prefijos de Y)</div>
          <table class="tabla-booleana">
            <thead>
              <tr>
                <th>X \\ Y</th>
                ${colsHeader}
              </tr>
            </thead>
            <tbody>${filasHtml}</tbody>
          </table>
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
      pasos: generarPasosT3E3(clave),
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

  return montarCaso("valido");
}

export const configuracionT3E3 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasosValido: () => generarPasosT3E3("valido"),
  generarPasosInvalido: () => generarPasosT3E3("invalido")
};
