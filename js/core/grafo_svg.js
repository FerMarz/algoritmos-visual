// ==========================================================================
// grafo_svg.js — Renderizador SVG reutilizable para grafos dirigidos y no
//                dirigidos (flechas exactas al borde, curvas cuadraticas y
//                etiquetas de peso sobre capsula de fondo)
// ==========================================================================

const ESTILOS_NODO = {
  normal: { relleno: "var(--svg-nodo-fondo)", borde: "var(--svg-nodo-borde)", texto: "var(--svg-texto)", grosor: 2.2 },
  blanco: { relleno: "var(--svg-nodo-fondo)", borde: "var(--svg-nodo-borde)", texto: "var(--svg-texto)", grosor: 2.2 },
  primario: { relleno: "var(--color-primario-fondo)", borde: "var(--color-primario)", texto: "var(--color-primario-texto)", grosor: 2.8 },
  ambar: { relleno: "var(--color-ambar-fondo)", borde: "var(--color-ambar)", texto: "var(--color-ambar-texto)", grosor: 3 },
  gris: { relleno: "var(--color-ambar-fondo)", borde: "var(--color-ambar)", texto: "var(--color-ambar-texto)", grosor: 3 },
  verde: { relleno: "var(--color-normal-fondo)", borde: "var(--color-normal)", texto: "var(--color-normal-texto)", grosor: 3 },
  negro: { relleno: "var(--color-normal-fondo)", borde: "var(--color-normal)", texto: "var(--color-normal-texto)", grosor: 3 },
  rojo: { relleno: "var(--color-peligro-fondo)", borde: "var(--color-peligro)", texto: "var(--color-peligro)", grosor: 3 },
  atenuado: { relleno: "var(--fondo-codigo)", borde: "var(--borde-fuerte)", texto: "var(--texto-tenue)", grosor: 1.8, opacidad: 0.48 }
};

const ESTILOS_ARISTA = {
  normal: { color: "var(--svg-arista)", grosor: 2.2, marcador: "normal" },
  primario: { color: "var(--color-primario)", grosor: 3, marcador: "primario" },
  ambar: { color: "var(--color-ambar)", grosor: 3.2, marcador: "ambar" },
  verde: { color: "var(--color-normal)", grosor: 3.4, marcador: "verde" },
  rojo: { color: "var(--color-peligro)", grosor: 3.2, marcador: "rojo" },
  atenuado: { color: "var(--borde-fuerte)", grosor: 1.8, marcador: "atenuado", opacidad: 0.42 }
};

function crearMarcadoresSvg(idPrefijo) {
  const pares = [
    ["normal", "var(--svg-arista)"],
    ["primario", "var(--color-primario)"],
    ["ambar", "var(--color-ambar)"],
    ["verde", "var(--color-normal)"],
    ["rojo", "var(--color-peligro)"],
    ["atenuado", "var(--borde-fuerte)"]
  ];
  return pares
    .map(
      ([clave, color]) => `
      <marker id="${idPrefijo}-fl-${clave}" viewBox="0 0 10 10" refX="8.5" refY="5"
              markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="${color}" />
      </marker>`
    )
    .join("");
}

/**
 * Renderiza un grafo dirigido o no dirigido en SVG responsivo.
 *
 * @param {Object} opciones
 * @param {number} [opciones.anchoViewBox=560]
 * @param {number} [opciones.altoViewBox=240]
 * @param {number} [opciones.radioNodo=21]
 * @param {boolean} [opciones.dirigido=false]
 * @param {string} [opciones.idPrefijo="grafo"]
 * @param {Array<{id: string, etiqueta?: string, subetiqueta?: string, x: number, y: number, estado?: string}>} opciones.nodos
 * @param {Array<{desde: string, hasta: string, etiqueta?: string|number, estado?: string, punteada?: boolean, curva?: number, desplazamientoEtiqueta?: number}>} opciones.aristas
 * @param {string} [opciones.fondoExtraSvg=""]
 * @param {string} [opciones.descripcionAria="Diagrama de grafo"]
 */
export function renderizarGrafoSvg({
  anchoViewBox = 560,
  altoViewBox = 240,
  radioNodo = 21,
  dirigido = false,
  idPrefijo = "grafo",
  nodos = [],
  aristas = [],
  fondoExtraSvg = "",
  descripcionAria = "Diagrama de grafo"
}) {
  const mapaNodos = new Map(nodos.map((n) => [n.id, n]));

  const aristasSvg = aristas
    .map((ar) => {
      const n1 = mapaNodos.get(ar.desde);
      const n2 = mapaNodos.get(ar.hasta);
      if (!n1 || !n2) return "";

      const estilo = ESTILOS_ARISTA[ar.estado] || ESTILOS_ARISTA.normal;
      const dx = n2.x - n1.x;
      const dy = n2.y - n1.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;

      const curva = Number(ar.curva) || 0;
      const margenFin = radioNodo + (dirigido ? 3.5 : 0);
      let dPath = "";
      let lx = (n1.x + n2.x) / 2;
      let ly = (n1.y + n2.y) / 2;

      if (curva !== 0) {
        const mx = (n1.x + n2.x) / 2;
        const my = (n1.y + n2.y) / 2;
        const cx = mx - uy * curva;
        const cy = my + ux * curva;

        const d1 = Math.hypot(cx - n1.x, cy - n1.y) || 1;
        const sx = n1.x + ((cx - n1.x) / d1) * radioNodo;
        const sy = n1.y + ((cy - n1.y) / d1) * radioNodo;

        const d2 = Math.hypot(n2.x - cx, n2.y - cy) || 1;
        const ex = n2.x - ((n2.x - cx) / d2) * margenFin;
        const ey = n2.y - ((n2.y - cy) / d2) * margenFin;

        dPath = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        lx = 0.25 * sx + 0.5 * cx + 0.25 * ex;
        ly = 0.25 * sy + 0.5 * cy + 0.25 * ey;
      } else {
        const sx = n1.x + ux * radioNodo;
        const sy = n1.y + uy * radioNodo;
        const ex = n2.x - ux * margenFin;
        const ey = n2.y - uy * margenFin;
        dPath = `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        const desp = Number(ar.desplazamientoEtiqueta) || 0;
        lx = (sx + ex) / 2 - uy * desp;
        ly = (sy + ey) / 2 + ux * desp;
      }

      const opacidad = estilo.opacidad !== undefined ? estilo.opacidad : 1;
      const dash = ar.punteada ? 'stroke-dasharray="6 4"' : "";
      const markerAttr = dirigido ? `marker-end="url(#${idPrefijo}-fl-${estilo.marcador})"` : "";

      let etiquetaSvg = "";
      if (ar.etiqueta !== undefined && ar.etiqueta !== null && ar.etiqueta !== "") {
        const txt = String(ar.etiqueta);
        const anchoPill = Math.max(22, txt.length * 7.2 + 10);
        etiquetaSvg = `
          <rect x="${(lx - anchoPill / 2).toFixed(1)}" y="${(ly - 10).toFixed(1)}"
                width="${anchoPill.toFixed(1)}" height="20" rx="6"
                fill="var(--fondo-superficie)" stroke="${estilo.color}" stroke-width="1.2" />
          <text x="${lx.toFixed(1)}" y="${(ly + 3.8).toFixed(1)}" text-anchor="middle"
                font-size="10.5" font-weight="800" fill="${estilo.color}">${txt}</text>
        `;
      }

      return `
        <g opacity="${opacidad}">
          <path d="${dPath}" fill="none" stroke="${estilo.color}" stroke-width="${estilo.grosor}"
                stroke-linecap="round" ${dash} ${markerAttr} />
          ${etiquetaSvg}
        </g>
      `;
    })
    .join("");

  const nodosSvg = nodos
    .map((n) => {
      const estilo = ESTILOS_NODO[n.estado] || ESTILOS_NODO.normal;
      const opacidad = estilo.opacidad !== undefined ? estilo.opacidad : 1;
      const etiqueta = n.etiqueta !== undefined ? n.etiqueta : n.id;

      const subSvg = n.subetiqueta
        ? `<text x="${n.x}" y="${n.y + radioNodo + 14}" text-anchor="middle" font-size="10" font-weight="800" fill="${estilo.texto}">${n.subetiqueta}</text>`
        : "";

      return `
        <g opacity="${opacidad}">
          <circle cx="${n.x}" cy="${n.y}" r="${radioNodo}"
                  fill="${estilo.relleno}" stroke="${estilo.borde}" stroke-width="${estilo.grosor}" />
          <text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle"
                font-size="13" font-weight="800" fill="${estilo.texto}">${etiqueta}</text>
          ${subSvg}
        </g>
      `;
    })
    .join("");

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 ${anchoViewBox} ${altoViewBox}" role="img" aria-label="${descripcionAria}">
      ${dirigido ? `<defs>${crearMarcadoresSvg(idPrefijo)}</defs>` : ""}
      ${fondoExtraSvg}
      ${aristasSvg}
      ${nodosSvg}
    </svg>
  `;
}
