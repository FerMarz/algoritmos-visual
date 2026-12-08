// ==========================================================================
// arbol_dp.js — Renderizador SVG compartido para PD sobre arboles con raiz
//               Usado por T5-E6 (arbol general) y T6-E6 (arbol binario)
// ==========================================================================

/**
 * Renderiza un arbol con raiz en SVG con viewBox fijo y responsivo,
 * mostrando en cada nodo su etiqueta/peso y su pill acoplado [Si | No].
 *
 * @param {Object} opciones
 * @param {number} opciones.anchoViewBox
 * @param {number} opciones.altoViewBox
 * @param {Array<{id: string, peso?: number, x: number, y: number, esNulo?: boolean, etiquetaRama?: string}>} opciones.nodos
 * @param {Array<{desde: string, hasta: string, etiqueta?: string, esNulo?: boolean}>} opciones.aristas
 * @param {Record<string, {si: number|null, no: number|null}>} opciones.valoresDp
 * @param {string|null} opciones.nodoActivo
 * @param {string[]} opciones.hijosConsultados
 * @param {string[]} opciones.incluidos
 * @param {string[]} opciones.excluidos
 * @param {string} opciones.descripcionAria
 */
export function renderizarArbolDpSvg({
  anchoViewBox = 560,
  altoViewBox = 285,
  nodos = [],
  aristas = [],
  valoresDp = {},
  nodoActivo = null,
  hijosConsultados = [],
  incluidos = [],
  excluidos = [],
  descripcionAria = "Árbol con programación dinámica Sí/No"
}) {
  const mapaNodos = new Map(nodos.map((n) => [n.id, n]));
  const setConsultados = new Set(hijosConsultados);
  const setIncluidos = new Set(incluidos);
  const setExcluidos = new Set(excluidos);

  const aristasSvg = aristas
    .map((ar) => {
      const n1 = mapaNodos.get(ar.desde);
      const n2 = mapaNodos.get(ar.hasta);
      if (!n1 || !n2) return "";

      const esConsultada =
        nodoActivo === ar.desde && setConsultados.has(ar.hasta);
      const color = ar.esNulo
        ? "var(--borde-fuerte)"
        : esConsultada
          ? "var(--color-ambar)"
          : "var(--svg-arista)";
      const grosor = esConsultada ? 3.2 : 2;
      const punteado = ar.esNulo ? 'stroke-dasharray="5 4"' : "";

      const mx = (n1.x + n2.x) / 2;
      const my = (n1.y + n2.y) / 2;
      const etiquetaHtml = ar.etiqueta
        ? `<text x="${mx + (n2.x < n1.x ? -12 : 12)}" y="${my - 2}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--texto-tenue)">${ar.etiqueta}</text>`
        : "";

      return `
        <line x1="${n1.x}" y1="${n1.y + 20}" x2="${n2.x}" y2="${n2.y - 20}"
              stroke="${color}" stroke-width="${grosor}" ${punteado} />
        ${etiquetaHtml}
      `;
    })
    .join("");

  const nodosSvg = nodos
    .map((n) => {
      if (n.esNulo) {
        const esConsultado = setConsultados.has(n.id);
        const borde = esConsultado ? "var(--color-ambar)" : "var(--borde-fuerte)";
        return `
          <g opacity="${esConsultado ? 1 : 0.72}">
            <circle cx="${n.x}" cy="${n.y}" r="18" fill="var(--fondo-codigo)" stroke="${borde}" stroke-width="1.8" stroke-dasharray="4 3" />
            <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--texto-tenue)">∅</text>
            <rect x="${n.x - 42}" y="${n.y + 23}" width="84" height="19" rx="5" fill="var(--fondo-codigo)" stroke="${borde}" stroke-width="1.2" stroke-dasharray="3 2" />
            <text x="${n.x}" y="${n.y + 36}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--texto-tenue)">Sí:0 | No:0</text>
          </g>
        `;
      }

      const esActivo = nodoActivo === n.id;
      const esConsultado = setConsultados.has(n.id);
      const esIncluido = setIncluidos.has(n.id);
      const esExcluido = setExcluidos.has(n.id);

      let relleno = "var(--svg-nodo-fondo)";
      let borde = "var(--svg-nodo-borde)";
      let grosor = 2.2;
      let opacidad = 1;

      if (esIncluido) {
        relleno = "var(--color-normal-fondo)";
        borde = "var(--color-normal)";
        grosor = 3.2;
      } else if (esActivo) {
        relleno = "var(--color-ambar-fondo)";
        borde = "var(--color-ambar)";
        grosor = 3.2;
      } else if (esConsultado) {
        relleno = "var(--color-primario-fondo)";
        borde = "var(--color-primario)";
        grosor = 2.8;
      } else if (esExcluido) {
        opacidad = 0.48;
        borde = "var(--borde-fuerte)";
      }

      const dpNodo = valoresDp[n.id] || { si: null, no: null };
      const txtSi = dpNodo.si === null ? "—" : dpNodo.si;
      const txtNo = dpNodo.no === null ? "—" : dpNodo.no;

      const marca = esIncluido
        ? `<text x="${n.x + 25}" y="${n.y - 14}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--color-normal)">✓</text>`
        : esExcluido
          ? `<text x="${n.x + 25}" y="${n.y - 14}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--color-peligro)">×</text>`
          : "";

      return `
        <g opacity="${opacidad}">
          <circle cx="${n.x}" cy="${n.y}" r="22" fill="${relleno}" stroke="${borde}" stroke-width="${grosor}" />
          <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--svg-texto)">${n.id}: ${n.peso}</text>
          ${marca}
          <rect x="${n.x - 46}" y="${n.y + 26}" width="92" height="20" rx="5" fill="var(--fondo-superficie)" stroke="${borde}" stroke-width="1.3" />
          <line x1="${n.x}" y1="${n.y + 26}" x2="${n.x}" y2="${n.y + 46}" stroke="${borde}" stroke-width="1" opacity="0.55" />
          <text x="${n.x - 23}" y="${n.y + 39.5}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--texto-principal)">Sí:${txtSi}</text>
          <text x="${n.x + 23}" y="${n.y + 39.5}" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--texto-secundario)">No:${txtNo}</text>
        </g>
      `;
    })
    .join("");

  return `
    <svg class="diagrama-svg" width="100%" viewBox="0 0 ${anchoViewBox} ${altoViewBox}" role="img" aria-label="${descripcionAria}">
      ${aristasSvg}
      ${nodosSvg}
    </svg>
  `;
}
