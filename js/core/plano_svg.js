// ==========================================================================
// plano_svg.js — Renderizador SVG reutilizable para planos cartesianos 2D
//                Eje Y hacia arriba, rejilla discreta, poligonos, segmentos
//                con flecha opcional y puntos con etiquetas sin solapamiento
// ==========================================================================

const ESTILOS_TRAZO = {
  normal: { color: "var(--svg-arista)", relleno: "var(--fondo-superficie-alt)", grosor: 2.2, marcador: "normal" },
  primario: { color: "var(--color-primario)", relleno: "var(--color-primario-fondo)", grosor: 2.8, marcador: "primario" },
  ambar: { color: "var(--color-ambar)", relleno: "var(--color-ambar-fondo)", grosor: 3, marcador: "ambar" },
  verde: { color: "var(--color-normal)", relleno: "var(--color-normal-fondo)", grosor: 3.2, marcador: "verde" },
  rojo: { color: "var(--color-peligro)", relleno: "var(--color-peligro-fondo)", grosor: 2.8, marcador: "rojo" },
  atenuado: { color: "var(--borde-fuerte)", relleno: "var(--fondo-codigo)", grosor: 1.8, marcador: "atenuado", opacidad: 0.48 }
};

function crearMarcadoresPlano(idPrefijo) {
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
              markerWidth="6.2" markerHeight="6.2" orient="auto">
        <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="${color}" />
      </marker>`
    )
    .join("");
}

/**
 * Renderiza un plano cartesiano 2D en SVG responsivo con el eje Y hacia arriba.
 *
 * @param {Object} opciones
 * @param {number} [opciones.anchoViewBox=420]
 * @param {number} [opciones.altoViewBox=300]
 * @param {number} [opciones.xMin=-0.5]
 * @param {number} [opciones.xMax=4.8]
 * @param {number} [opciones.yMin=-0.5]
 * @param {number} [opciones.yMax=3.6]
 * @param {number} [opciones.pasoRejillaX=1]
 * @param {number} [opciones.pasoRejillaY=1]
 * @param {string} [opciones.idPrefijo="plano"]
 * @param {Array<{puntos: Array<[number,number]>, estado?: string, opacidad?: number, borde?: boolean}>} [opciones.poligonos=[]]
 * @param {Array<{desde: [number,number], hasta: [number,number], estado?: string, punteado?: boolean, flecha?: boolean, etiqueta?: string}>} [opciones.segmentos=[]]
 * @param {Array<{x: number, y: number, etiqueta?: string, subetiqueta?: string, estado?: string, dx?: number, dy?: number, radio?: number}>} [opciones.puntos=[]]
 * @param {string} [opciones.capaExtraSvg=""]
 * @param {string} [opciones.descripcionAria="Plano cartesiano 2D"]
 */
export function renderizarPlanoSvg({
  anchoViewBox = 420,
  altoViewBox = 300,
  xMin = -0.5,
  xMax = 4.8,
  yMin = -0.5,
  yMax = 3.6,
  pasoRejillaX = 1,
  pasoRejillaY = 1,
  idPrefijo = "plano",
  poligonos = [],
  segmentos = [],
  puntos = [],
  capaExtraSvg = "",
  descripcionAria = "Plano cartesiano 2D"
}) {
  const margen = { izq: 40, der: 22, sup: 18, inf: 32 };
  const anchoUtil = anchoViewBox - margen.izq - margen.der;
  const altoUtil = altoViewBox - margen.sup - margen.inf;

  const sx = (x) => margen.izq + ((x - xMin) / (xMax - xMin)) * anchoUtil;
  const sy = (y) => margen.sup + ((yMax - y) / (yMax - yMin)) * altoUtil;

  // 1. Rejilla discreta y marcas numericas
  let rejillaSvg = "";
  const xStart = Math.ceil(xMin / pasoRejillaX) * pasoRejillaX;
  for (let gx = xStart; gx <= xMax + 1e-6; gx += pasoRejillaX) {
    const px = sx(gx);
    const esEje = Math.abs(gx) < 1e-6;
    rejillaSvg += `
      <line x1="${px.toFixed(1)}" y1="${margen.sup}" x2="${px.toFixed(1)}" y2="${altoViewBox - margen.inf}"
            stroke="${esEje ? "var(--svg-arista)" : "var(--svg-cuadricula)"}"
            stroke-width="${esEje ? 1.5 : 1}" />
      <text x="${px.toFixed(1)}" y="${altoViewBox - margen.inf + 15}" text-anchor="middle"
            font-size="9.5" font-weight="700" fill="var(--texto-tenue)">${Number(gx.toFixed(2))}</text>
    `;
  }

  const yStart = Math.ceil(yMin / pasoRejillaY) * pasoRejillaY;
  for (let gy = yStart; gy <= yMax + 1e-6; gy += pasoRejillaY) {
    const py = sy(gy);
    const esEje = Math.abs(gy) < 1e-6;
    rejillaSvg += `
      <line x1="${margen.izq}" y1="${py.toFixed(1)}" x2="${anchoViewBox - margen.der}" y2="${py.toFixed(1)}"
            stroke="${esEje ? "var(--svg-arista)" : "var(--svg-cuadricula)"}"
            stroke-width="${esEje ? 1.5 : 1}" />
      <text x="${margen.izq - 8}" y="${(py + 3.5).toFixed(1)}" text-anchor="end"
            font-size="9.5" font-weight="700" fill="var(--texto-tenue)">${Number(gy.toFixed(2))}</text>
    `;
  }

  // Etiquetas de ejes
  const ejesEtiquetas = `
    <text x="${anchoViewBox - margen.der + 6}" y="${(sy(0) + 3.5).toFixed(1)}" font-size="10.5" font-weight="800" fill="var(--texto-secundario)">x</text>
    <text x="${(sx(0) + 6).toFixed(1)}" y="${margen.sup - 4}" font-size="10.5" font-weight="800" fill="var(--texto-secundario)">y</text>
  `;

  // 2. Poligonos rellenos translucidos
  const poligonosSvg = poligonos
    .map((poly) => {
      if (!poly.puntos || poly.puntos.length < 3) return "";
      const est = ESTILOS_TRAZO[poly.estado] || ESTILOS_TRAZO.ambar;
      const pts = poly.puntos.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      const op = poly.opacidad !== undefined ? poly.opacidad : 0.24;
      const stroke = poly.borde === false ? "none" : est.color;
      return `<polygon points="${pts}" fill="${est.color}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${poly.borde === false ? 0 : 2.6}" stroke-linejoin="round" />`;
    })
    .join("");

  // 3. Segmentos / polilineas con flecha opcional
  const hayFlechas = segmentos.some((s) => s.flecha);
  const segmentosSvg = segmentos
    .map((seg) => {
      const est = ESTILOS_TRAZO[seg.estado] || ESTILOS_TRAZO.normal;
      const x1 = sx(seg.desde[0]);
      const y1 = sy(seg.desde[1]);
      const x2 = sx(seg.hasta[0]);
      const y2 = sy(seg.hasta[1]);
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy) || 1;
      const recorte = seg.flecha ? 11 : 0;
      const ex = x2 - (dx / dist) * recorte;
      const ey = y2 - (dy / dist) * recorte;

      const dash = seg.punteado ? 'stroke-dasharray="6 4"' : "";
      const markerAttr = seg.flecha ? `marker-end="url(#${idPrefijo}-fl-${est.marcador})"` : "";
      const op = est.opacidad !== undefined ? est.opacidad : 1;

      let etiqSvg = "";
      if (seg.etiqueta) {
        const mx = (x1 + ex) / 2;
        const my = (y1 + ey) / 2;
        const anchoPill = Math.max(24, String(seg.etiqueta).length * 6.8 + 10);
        etiqSvg = `
          <rect x="${(mx - anchoPill / 2).toFixed(1)}" y="${(my - 9.5).toFixed(1)}"
                width="${anchoPill.toFixed(1)}" height="19" rx="5"
                fill="var(--fondo-superficie)" stroke="${est.color}" stroke-width="1.1" />
          <text x="${mx.toFixed(1)}" y="${(my + 3.5).toFixed(1)}" text-anchor="middle"
                font-size="9.5" font-weight="800" fill="${est.color}">${seg.etiqueta}</text>
        `;
      }

      return `
        <g opacity="${op}">
          <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"
                stroke="${est.color}" stroke-width="${est.grosor}" stroke-linecap="round" ${dash} ${markerAttr} />
          ${etiqSvg}
        </g>
      `;
    })
    .join("");

  // 4. Puntos con etiqueta y desplazamiento opcional (dx, dy)
  const puntosSvg = puntos
    .map((p) => {
      const est = ESTILOS_TRAZO[p.estado] || ESTILOS_TRAZO.primario;
      const px = sx(p.x);
      const py = sy(p.y);
      const r = p.radio || 6.5;
      const dx = p.dx !== undefined ? p.dx : 0;
      const dy = p.dy !== undefined ? p.dy : -12;
      const op = est.opacidad !== undefined ? est.opacidad : 1;

      const etiqSvg = p.etiqueta
        ? `<text x="${(px + dx).toFixed(1)}" y="${(py + dy).toFixed(1)}" text-anchor="middle"
                 font-size="10.5" font-weight="800" fill="${p.estado === "atenuado" ? "var(--texto-tenue)" : "var(--svg-texto)"}">${p.etiqueta}</text>`
        : "";

      const subSvg = p.subetiqueta
        ? `<text x="${(px + dx).toFixed(1)}" y="${(py + dy + 12).toFixed(1)}" text-anchor="middle"
                 font-size="9" font-weight="700" fill="var(--texto-tenue)">${p.subetiqueta}</text>`
        : "";

      return `
        <g opacity="${op}">
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r}"
                  fill="${est.color}" stroke="var(--fondo-superficie)" stroke-width="2" />
          ${etiqSvg}
          ${subSvg}
        </g>
      `;
    })
    .join("");

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 ${anchoViewBox} ${altoViewBox}" role="img" aria-label="${descripcionAria}">
      ${hayFlechas ? `<defs>${crearMarcadoresPlano(idPrefijo)}</defs>` : ""}
      ${rejillaSvg}
      ${ejesEtiquetas}
      ${poligonosSvg}
      ${segmentosSvg}
      ${capaExtraSvg}
      ${puntosSvg}
    </svg>
  `;
}
