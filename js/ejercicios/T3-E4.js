// ==========================================================================
// T3-E4.js — Cambio de monedas Greedy: optimo (Marcianas p=3, n=15)
//            vs. contraejemplo (Inglesas, n=48)
// ==========================================================================

import { crearStepper } from "../core/stepper.js";

const LINEAS_PSEUDOCODIGO = [
  "cambio ← []; restante ← n",
  "mientras restante > 0 hacer",
  "    elegir la mayor denominacion d tal que d ≤ restante",
  "    agregar moneda d a cambio",
  "    restante ← restante - d",
  "retornar cambio  // Comparar |cambio| contra el optimo S*"
];

export function generarPasosEscenarioMarcianas() {
  const denominaciones = [9, 3, 1];
  const objetivo = 15;
  return [
    {
      titulo: "Marcianas (p = 3): objetivo n = 15",
      explicacionHtml: `
        <p>Denominaciones marcianas para <code>p = 3</code>: <code>{9, 3, 1}</code> (potencias <code>p⁰, p¹, p²</code>). Queremos dar cambio de <strong><code>n = 15</code></strong>.</p>
        <p>En cualquier solución óptima <code>S*</code>, caben a lo más <code>p − 1 = 2</code> monedas de 1 y <code>2</code> de 3: suman como máximo <code>2(3) + 2(1) = 8 &lt; 9</code>, obligando a usar al menos una moneda de <code>9</code>.</p>
      `,
      linea: 1,
      estado: {
        escenario: "marcianas",
        denominaciones,
        objetivo,
        restante: 15,
        evaluada: null,
        greedyElegidas: [],
        fase: "Marcianas p = 3 (SÍ óptimo)",
        tipoFase: "verde",
        cotaTitulo: "Propiedad de optimalidad (Marcianas p = 3)",
        cotaHtml: "Máximo con monedas &lt; 9 en <code>S*</code>: <code>2×3 + 2×1 = 8 &lt; 9</code> ⇒ toda <code>S*</code> está obligada a usar la moneda <strong>9</strong>.",
        cotaOk: true
      }
    },
    {
      titulo: "Paso 1: elegir la mayor moneda ≤ 15 → d = 9",
      explicacionHtml: `
        <p>La mayor denominación que no excede <code>15</code> es <strong><code>d = 9</code></strong>.</p>
        <p>Agregamos <code>9</code> al cambio; el residuo baja de <code>15</code> a <code>15 − 9 = 6</code>.</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        escenario: "marcianas",
        denominaciones,
        objetivo,
        restante: 6,
        evaluada: 9,
        greedyElegidas: [9],
        fase: "Greedy toma 9 (resta 6)",
        tipoFase: "ambar",
        cotaTitulo: "Propiedad de optimalidad verificada",
        cotaHtml: "<code>2×3 + 2×1 = 8 &lt; 9</code> ⇒ la elección voraz <strong>9</strong> coincide forzosamente con <code>S*</code>.",
        cotaOk: true
      }
    },
    {
      titulo: "Paso 2: elegir la mayor moneda ≤ 6 → d = 3",
      explicacionHtml: `
        <p>Con residuo <code>6</code>, la moneda <code>9</code> excede el objetivo; elegimos la mayor disponible ≤ 6: <strong><code>d = 3</code></strong>.</p>
        <p>El residuo baja a <code>6 − 3 = 3</code> (y con monedas de 1 nunca llegamos a 3 usando ≤ 2 monedas: <code>2×1 = 2 &lt; 3</code>).</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        escenario: "marcianas",
        denominaciones,
        objetivo,
        restante: 3,
        evaluada: 3,
        greedyElegidas: [9, 3],
        fase: "Greedy toma 3 (resta 3)",
        tipoFase: "ambar",
        cotaTitulo: "Inducción sobre el subproblema n' = 6",
        cotaHtml: "Máximo con monedas &lt; 3 en <code>S*</code>: <code>2×1 = 2 &lt; 3</code> ⇒ obligatorio usar <strong>3</strong>.",
        cotaOk: true
      }
    },
    {
      titulo: "Paso 3: elegir la mayor moneda ≤ 3 → d = 3 (resta 0)",
      explicacionHtml: `
        <p>Con residuo <code>3</code>, volvemos a elegir <strong><code>d = 3</code></strong> y completamos exactamente <code>15</code>.</p>
        <p>El algoritmo Greedy entrega <strong><code>9 + 3 + 3 = 15</code> (3 monedas)</strong>, que coincide con la representación óptima en base 3.</p>
      `,
      linea: [2, 3, 4, 5, 6],
      estado: {
        escenario: "marcianas",
        denominaciones,
        objetivo,
        restante: 0,
        evaluada: 3,
        greedyElegidas: [9, 3, 3],
        fase: "Óptimo: 9 + 3 + 3 (3 monedas)",
        tipoFase: "verde",
        cotaTitulo: "Conclusión: SÍ minimiza el número de monedas",
        cotaHtml: "Para cualquier potencia <code>p<sup>m</sup></code>, <code>Σ(p−1)p<sup>i</sup> = p<sup>m</sup> − 1 &lt; p<sup>m</sup></code>. Greedy entrega <strong>3 monedas</strong> (óptimo).",
        cotaOk: true
      }
    }
  ];
}

export function generarPasosEscenarioInglesas() {
  const denominaciones = [30, 24, 12, 6, 3, 1];
  const objetivo = 48;
  return [
    {
      titulo: "Inglesas (contraejemplo): objetivo n = 48",
      explicacionHtml: `
        <p>Denominaciones inglesas enteras: <code>{30, 24, 12, 6, 3, 1}</code>, con objetivo <strong><code>n = 48</code></strong>.</p>
        <p>Aquí la propiedad de acotación <strong>se rompe</strong>: dos monedas menores a 30 sí rebasan 30 (<code>24 + 24 = 48 &gt; 30</code>).</p>
      `,
      linea: 1,
      estado: {
        escenario: "inglesas",
        denominaciones,
        objetivo,
        restante: 48,
        evaluada: null,
        greedyElegidas: [],
        optimoVisible: [24, 24],
        fase: "Inglesas n = 48 (Contraejemplo)",
        tipoFase: "rojo",
        cotaTitulo: "Ruptura de la propiedad Greedy",
        cotaHtml: "Monedas menores a 30 sí superan 30: <code>24 + 24 = 48 &gt; 30</code>. El óptimo NO está obligado a usar 30.",
        cotaOk: false
      }
    },
    {
      titulo: "Paso 1 (Greedy): forzado a tomar d = 30",
      explicacionHtml: `
        <p>Como <code>30 ≤ 48</code>, el algoritmo Greedy está forzado a tomar la moneda de <strong><code>30</code></strong>, dejando un residuo de <code>48 − 30 = 18</code>.</p>
        <p>Esa decisión miope bloquea la combinación perfecta <code>24 + 24</code>.</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        escenario: "inglesas",
        denominaciones,
        objetivo,
        restante: 18,
        evaluada: 30,
        greedyElegidas: [30],
        optimoVisible: [24, 24],
        fase: "Greedy toma 30 (resta 18)",
        tipoFase: "ambar",
        cotaTitulo: "Error voraz en marcha",
        cotaHtml: "Greedy se compromete con <strong>30</strong> y aún le falta cubrir <code>18</code> (necesitará al menos 2 monedas más).",
        cotaOk: false
      }
    },
    {
      titulo: "Paso 2 (Greedy): toma d = 12 (resta 6)",
      explicacionHtml: `
        <p>Con residuo <code>18</code>, tanto <code>30</code> como <code>24</code> se pasan; la mayor moneda ≤ 18 es <strong><code>12</code></strong>.</p>
        <p>El residuo baja a <code>18 − 12 = 6</code>.</p>
      `,
      linea: [2, 3, 4, 5],
      estado: {
        escenario: "inglesas",
        denominaciones,
        objetivo,
        restante: 6,
        evaluada: 12,
        greedyElegidas: [30, 12],
        optimoVisible: [24, 24],
        fase: "Greedy toma 12 (resta 6)",
        tipoFase: "ambar",
        cotaTitulo: "Greedy ya igualó la cantidad de monedas del óptimo",
        cotaHtml: "Lleva <code>30 + 12 = 42</code> (2 monedas) y todavía le faltan <code>6</code>, mientras <code>S*</code> ya terminó con <code>24 + 24</code>.",
        cotaOk: false
      }
    },
    {
      titulo: "Paso 3 (Greedy): toma d = 6 → pierde 3 monedas vs. 2",
      explicacionHtml: `
        <p>Greedy cierra con <strong><code>d = 6</code></strong>: <strong><code>30 + 12 + 6 = 48</code> (3 monedas)</strong>.</p>
        <p>La solución óptima <code>S*</code> usa solo <strong><code>24 + 24 = 48</code> (2 monedas)</strong>, demostrando que el algoritmo Greedy <strong>NO es óptimo</strong> para monedas inglesas.</p>
      `,
      linea: [2, 3, 4, 5, 6],
      estado: {
        escenario: "inglesas",
        denominaciones,
        objetivo,
        restante: 0,
        evaluada: 6,
        greedyElegidas: [30, 12, 6],
        optimoVisible: [24, 24],
        fase: "Contraejemplo: 3 monedas vs. 2 óptimas",
        tipoFase: "rojo",
        cotaTitulo: "Conclusión: NO minimiza (contraejemplo n = 48)",
        cotaHtml: "Greedy entrega <code>30 + 12 + 6</code> (<strong>3 monedas</strong>) y pierde contra <code>S* = 24 + 24</code> (<strong>2 monedas</strong>) porque <code>24 + 24 &gt; 30</code>.",
        cotaOk: false
      }
    }
  ];
}

function renderizarMonedasCatalogo(denominaciones, restante, evaluada) {
  return denominaciones
    .map((valor) => {
      const clases = ["ficha-moneda"];
      if (evaluada === valor) {
        clases.push("evaluada");
      } else if (valor > restante && restante > 0) {
        clases.push("descartada");
      }
      return `<span class="${clases.join(" ")}" title="Denominación ${valor}">${valor}</span>`;
    })
    .join("");
}

function renderizarMonedasElegidas(lista, claseMoneda) {
  if (!lista || lista.length === 0) {
    return `<span class="ficha-elemento--vacio">Ninguna moneda elegida aún</span>`;
  }
  return lista
    .map((valor) => `<span class="ficha-moneda ${claseMoneda}">${valor}</span>`)
    .join("");
}

export function inicializarEjercicio({
  lienzo,
  controles,
  explicacion,
  pseudocodigo
}) {
  let escenarioActivo = "marcianas";

  lienzo.innerHTML = `
    <div class="panel__cabecera">
      <h2 class="panel__titulo">Cambio de Monedas Greedy — Óptimo vs. Contraejemplo</h2>
      <span class="pildora-fase pildora-fase--verde" data-rol="badge-fase">Marcianas p = 3</span>
    </div>
    <div class="tabs-escenario" role="tablist" aria-label="Selector de escenario de monedas">
      <button type="button" class="tab-escenario activo" data-escenario="marcianas" role="tab" aria-selected="true">
        Escenario A: Marcianas p = 3 (n = 15, SÍ óptimo)
      </button>
      <button type="button" class="tab-escenario" data-escenario="inglesas" role="tab" aria-selected="false">
        Escenario B: Inglesas (n = 48, NO óptimo)
      </button>
    </div>
    <div class="lienzo-cuerpo" data-rol="cuerpo-escenario"></div>
  `;

  const badgeFase = lienzo.querySelector('[data-rol="badge-fase"]');
  const cuerpo = lienzo.querySelector('[data-rol="cuerpo-escenario"]');
  const botonesTab = Array.from(lienzo.querySelectorAll(".tab-escenario[data-escenario]"));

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

    const cubierto = estado.objetivo - estado.restante;
    const porcentaje = Math.round((cubierto / estado.objetivo) * 100);
    const esInglesas = estado.escenario === "inglesas";

    const carrilOptimoHtml = esInglesas
      ? `
        <div class="carril-monedas carril-monedas--optimo">
          <div class="carril-monedas__cabecera">
            <span>Solución óptima S* (referencia)</span>
            <span>24 + 24 = 48 · <strong>2 monedas</strong></span>
          </div>
          <div class="monedas-fila">
            ${renderizarMonedasElegidas(estado.optimoVisible, "optima")}
          </div>
        </div>
      `
      : "";

    const claseCarrilGreedy =
      esInglesas && estado.restante === 0
        ? "carril-monedas carril-monedas--contraejemplo"
        : !esInglesas && estado.restante === 0
          ? "carril-monedas carril-monedas--optimo"
          : "carril-monedas";

    const claseMonedaGreedy =
      esInglesas && estado.restante === 0
        ? "suboptima"
        : !esInglesas && estado.restante === 0
          ? "optima"
          : "elegida";

    cuerpo.innerHTML = `
      <div class="lienzo-pila">
        <div class="barra-residuo-caja">
          <div class="barra-residuo__etiquetas">
            <span>Objetivo: <code>n = ${estado.objetivo}</code> · Cubierto: <code>${cubierto}</code></span>
            <span>Residuo restante: <strong><code>${estado.restante}</code></strong> (${porcentaje}%)</span>
          </div>
          <div class="barra-residuo__pista" role="progressbar" aria-valuenow="${porcentaje}" aria-valuemin="0" aria-valuemax="100">
            <div class="barra-residuo__relleno" style="width: ${porcentaje}%"></div>
          </div>
        </div>

        <div class="arreglo-banda">
          <div class="subtitulo-bloque">Denominaciones disponibles (ámbar: evaluada/elegida en este paso · tenue: excede el residuo)</div>
          <div class="monedas-fila">
            ${renderizarMonedasCatalogo(estado.denominaciones, estado.restante, estado.evaluada)}
          </div>
        </div>

        <div class="${claseCarrilGreedy}">
          <div class="carril-monedas__cabecera">
            <span>Algoritmo Greedy (paso a paso)</span>
            <span>Suma: <code>${cubierto}</code> · <strong>${estado.greedyElegidas.length} ${estado.greedyElegidas.length === 1 ? "moneda" : "monedas"}</strong></span>
          </div>
          <div class="monedas-fila">
            ${renderizarMonedasElegidas(estado.greedyElegidas, claseMonedaGreedy)}
          </div>
        </div>

        ${carrilOptimoHtml}

        <div class="caja-cota ${estado.cotaOk ? "caja-cota--ok" : "caja-cota--fallo"}">
          <strong>${estado.cotaTitulo}:</strong> ${estado.cotaHtml}
        </div>
      </div>
    `;
  }

  function montarEscenario(clave) {
    escenarioActivo = clave;
    botonesTab.forEach((btn) => {
      const activo = btn.getAttribute("data-escenario") === clave;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-selected", activo ? "true" : "false");
    });

    const pasos =
      clave === "inglesas"
        ? generarPasosEscenarioInglesas()
        : generarPasosEscenarioMarcianas();

    return crearStepper({
      contenedorControles: controles,
      contenedorExplicacion: explicacion,
      contenedorPseudocodigo: pseudocodigo,
      lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
      pasos,
      alRenderizarEstado: renderizarEstado
    });
  }

  botonesTab.forEach((btn) => {
    btn.addEventListener("click", () => {
      const destino = btn.getAttribute("data-escenario");
      if (destino && destino !== escenarioActivo) {
        montarEscenario(destino);
      }
    });
  });

  return montarEscenario("marcianas");
}

export const configuracionT3E4 = {
  lineasPseudocodigo: LINEAS_PSEUDOCODIGO,
  generarPasosMarcianas: generarPasosEscenarioMarcianas,
  generarPasosInglesas: generarPasosEscenarioInglesas
};
