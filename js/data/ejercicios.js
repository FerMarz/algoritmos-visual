// ==========================================================================
// ejercicios.js — Metadatos completos de los 26 ejercicios unicos
// Extraidos fielmente de tareas_3a6.tex y ordenados segun el
// Indice por Dificultad (12 Normal, 8 Epico, 6 Legendario)
// ==========================================================================

export const NIVELES_DIFICULTAD = {
  normal: {
    clave: "normal",
    nombre: "Normal",
    tiempo: "6–8 min",
    tituloSeccion: "1. Normal — 6–8 min"
  },
  epico: {
    clave: "epico",
    nombre: "Épico",
    tiempo: "10–12 min",
    tituloSeccion: "2. Épico — 10–12 min"
  },
  legendario: {
    clave: "legendario",
    nombre: "Legendario",
    tiempo: "15 min",
    tituloSeccion: "3. Legendario — 15 min"
  }
};

export const CATEGORIAS = [
  {
    id: 1,
    nombre: "Programación Dinámica",
    ordenIds: ["T3-E1", "T3-E2", "T3-E3", "T3-E5", "T3-E6", "T3-E7", "T4-E7", "T5-E6", "T6-E6"]
  },
  {
    id: 2,
    nombre: "Algoritmos Voraces (Greedy)",
    ordenIds: ["T3-E4", "T5-E9"]
  },
  {
    id: 3,
    nombre: "Flujo Máximo",
    ordenIds: ["T4-E3", "T4-E4", "T6-E2"]
  },
  {
    id: 4,
    nombre: "Gráficas y Árboles Generadores Mínimos",
    ordenIds: ["T4-E5", "T4-E6", "T5-E2", "T5-E3"]
  },
  {
    id: 5,
    nombre: "Geometría Computacional",
    ordenIds: ["T5-E5", "T5-E10"]
  },
  {
    id: 6,
    nombre: "Búsqueda, Cadenas y Estructuras de Datos",
    ordenIds: ["T4-E1", "T4-E2", "T5-E7", "T5-E8"]
  },
  {
    id: 7,
    nombre: "Torneos, Comparaciones y Cotas Inferiores",
    ordenIds: ["T3-E8", "T5-E1"]
  }
];

const SVG_FIGURA_ESCAPE_T6E2 = `
<figure style="margin: 0.85rem 0 0.25rem; text-align: center;">
  <svg class="diagrama-svg" viewBox="0 0 380 148" style="margin: 0 auto; max-width: 360px;" role="img" aria-label="Figura 1: Izquierda malla con escapatoria, derecha malla sin escapatoria">
    <g transform="translate(22, 14)">
      <text x="55" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="var(--texto-secundario)">Con escapatoria</text>
      <line x1="15" y1="30" x2="95" y2="30" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="15" y1="70" x2="95" y2="70" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="15" y1="110" x2="95" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="15" y1="30" x2="15" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="55" y1="30" x2="55" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="95" y1="30" x2="95" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="55" y1="70" x2="55" y2="30" stroke="var(--color-normal)" stroke-width="3.2"/>
      <circle cx="15" cy="30" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
      <circle cx="55" cy="30" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--color-normal)" stroke-width="2.2"/>
      <circle cx="95" cy="30" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
      <circle cx="15" cy="70" r="6" fill="var(--color-primario)" stroke="var(--color-primario)" stroke-width="1.5"/>
      <circle cx="55" cy="70" r="6" fill="var(--color-ambar)" stroke="var(--color-ambar-oscuro)" stroke-width="1.5"/>
      <circle cx="95" cy="70" r="6" fill="var(--color-primario)" stroke="var(--color-primario)" stroke-width="1.5"/>
      <circle cx="15" cy="110" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
      <circle cx="55" cy="110" r="6" fill="var(--color-primario)" stroke="var(--color-primario)" stroke-width="1.5"/>
      <circle cx="95" cy="110" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
    </g>
    <g transform="translate(225, 14)">
      <text x="55" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="var(--texto-secundario)">Sin escapatoria</text>
      <line x1="15" y1="30" x2="95" y2="30" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="15" y1="70" x2="95" y2="70" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="15" y1="110" x2="95" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="15" y1="30" x2="15" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="55" y1="30" x2="55" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <line x1="95" y1="30" x2="95" y2="110" stroke="var(--svg-arista)" stroke-width="1.5"/>
      <circle cx="15" cy="30" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
      <circle cx="55" cy="30" r="6" fill="var(--color-primario)" stroke="var(--color-primario)" stroke-width="1.5"/>
      <circle cx="95" cy="30" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
      <circle cx="15" cy="70" r="6" fill="var(--color-primario)" stroke="var(--color-primario)" stroke-width="1.5"/>
      <circle cx="55" cy="70" r="6.5" fill="var(--color-peligro)" stroke="var(--color-peligro)" stroke-width="1.5"/>
      <circle cx="95" cy="70" r="6" fill="var(--color-primario)" stroke="var(--color-primario)" stroke-width="1.5"/>
      <circle cx="15" cy="110" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
      <circle cx="55" cy="110" r="6" fill="var(--color-primario)" stroke="var(--color-primario)" stroke-width="1.5"/>
      <circle cx="95" cy="110" r="6" fill="var(--svg-nodo-fondo)" stroke="var(--svg-nodo-borde)" stroke-width="1.5"/>
    </g>
  </svg>
  <figcaption style="font-size: 0.8rem; color: var(--texto-tenue); margin-top: 0.35rem;">
    Figura 1: Mallas para el problema del escape. Izquierda: con escapatoria (<var>m</var> = 4). Derecha: sin escapatoria (<var>m</var> = 5, centro bloqueado).
  </figcaption>
</figure>`;

export const EJERCICIOS = [
  // =========================================================================
  // 1. NORMAL — 6–8 min (12 ejercicios)
  // =========================================================================
  {
    id: "T5-E8",
    titulo: "Búsqueda en arreglo de longitud desconocida",
    dificultad: "normal",
    categoriaId: 6,
    repetidos: ["T6-E8"],
    complejidad: "O(log <var>p</var>) ⊆ O(log <var>n</var>)",
    enunciadoHtml: `
      <p>Let <var>A</var> be a sorted array. The length of <var>A</var> is not known in advance; accessing <code>A[i]</code> for <var>i</var> beyond the end of the array throws an exception. Design an algorithm that takes <var>A</var> and a key <var>k</var> and returns an index <var>i</var> such that <code>A[i] = k</code>; return <code>−1</code> if <var>k</var> does not appear in <var>A</var>.</p>
    `,
    ideaClaveHtml: `
      <p>Tratamos cualquier excepción de índice fuera de rango dentro de <code>try-catch</code> exactamente igual que un valor mayor que <var>k</var> (como si el arreglo continuara relleno con <code>+∞</code> después de <var>n</var>).</p>
      <p>Primero duplicamos el índice (<code>1, 2, 4, 8, …</code>) para encerrar a <var>k</var> en una ventana acotada <code>[izq + 1, i − 1]</code> en O(log <var>p</var>) lecturas, y luego aplicamos búsqueda binaria protegida en esa ventana sin conocer <var>n</var>.</p>
    `,
    implementado: true
  },
  {
    id: "T5-E1",
    titulo: "Segundo elemento más chico por torneo",
    dificultad: "normal",
    categoriaId: 7,
    repetidos: ["T6-E1"],
    complejidad: "<var>n</var> + ⌈log<sub>2</sub> <var>n</var>⌉ − 2 comparaciones",
    enunciadoHtml: `
      <p>Pruebe que el segundo elemento más chico de una lista de <var>n</var> elementos puede encontrarse con <var>n</var> + ⌈ln <var>n</var>⌉ − 2 comparaciones.</p>
    `,
    ideaClaveHtml: `
      <p>Organizamos un <strong>torneo de eliminación directa</strong> (árbol binario balanceado de altura <var>h</var> = ⌈log<sub>2</sub> <var>n</var>⌉): el mínimo absoluto (campeón) se halla en <var>C</var><sub>1</sub> = <var>n</var> − 1 comparaciones.</p>
      <p>Como el segundo más chico es menor que todos salvo el campeón, nadie más pudo eliminarlo: forzosamente perdió directamente contra el campeón. Basta hacer una revancha entre los a lo más ⌈log<sub>2</sub> <var>n</var>⌉ rivales vencidos por el campeón en <var>C</var><sub>2</sub> = ⌈log<sub>2</sub> <var>n</var>⌉ − 1 comparaciones.</p>
    `,
    implementado: true
  },
  {
    id: "T4-E7",
    titulo: "Conjunto independiente de peso máximo en un camino",
    dificultad: "normal",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var>)",
    enunciadoHtml: `
      <p>Sea <var>G</var> una gráfica con <var>n</var> vértices. Un subconjunto <var>S</var> de los vértices de <var>G</var> es independiente si cualesquiera dos elementos de <var>S</var> no son adyacentes. En general el problema de encontrar el conjunto independiente de una gráfica es un problema NP-completo. En algunos casos, este problema puede resolverse eficientemente.</p>
      <p>Sea <var>G</var> un camino, i.e. los vértices de <var>G</var> son <var>v</var><sub>1</sub>, <var>v</var><sub>2</sub>, …, <var>v</var><sub><var>n</var></sub> y <var>v</var><sub><var>i</var></sub> es adyacente a <var>v</var><sub><var>i</var>+1</sub>, <var>i</var> = 1, …, <var>n</var> − 1. Supongamos además que cada vértice tiene asignado un peso <var>p</var><sub><var>i</var></sub>. Encuentre un algoritmo que resuelva el problema de encontrar el conjunto independiente en un camino <var>G</var>. Por ejemplo, si <var>G</var> tiene 5 vértices {<var>v</var><sub>1</sub>, <var>v</var><sub>2</sub>, <var>v</var><sub>3</sub>, <var>v</var><sub>4</sub>, <var>v</var><sub>5</sub>} y sus pesos son {1, 8, 6, 3, 6}, el conjunto independiente de peso máximo es {<var>v</var><sub>2</sub>, <var>v</var><sub>5</sub>} y tiene peso 14.</p>
    `,
    ideaClaveHtml: `
      <p>Al considerar el vértice <var>v</var><sub><var>i</var></sub>, solo hay dos opciones excluyentes: omitirlo (conservando <code>DP[i − 1]</code>) o incluirlo (sumando <var>p</var><sub><var>i</var></sub> a <code>DP[i − 2]</code>, pues su vecino <var>v</var><sub><var>i</var>−1</sub> queda prohibido), dando <code>DP[i] = max(DP[i − 1], DP[i − 2] + p<sub>i</sub>)</code>.</p>
      <p>Un enfoque voraz falla (en <code>[6, 10, 6]</code> elegiría 10 en vez de 6 + 6 = 12). La reconstrucción recorre la tabla desde <var>n</var> hacia atrás saltando de 2 en 2 cada vez que <code>DP[i] &gt; DP[i − 1]</code>.</p>
    `,
    implementado: true
  },
  {
    id: "T3-E7",
    titulo: "Anuncios espectaculares en autopista",
    dificultad: "normal",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var>) ordenado | O(<var>n</var> log <var>n</var>) general",
    enunciadoHtml: `
      <p>Supongamos que usted es el dueño de la compañía <em>Anuncios Espectaculares</em> y que recibe un contrato para colocar anuncios espectaculares en la autopista México-Querétaro. Los lugares donde puede colocar sus anuncios están localizados en los kilómetros {<var>x</var><sub>1</sub>, …, <var>x</var><sub><var>n</var></sub>} de dicha autopista. Si usted coloca un anuncio en el lugar localizado en el kilómetro <var>x</var><sub><var>i</var></sub>, recibirá una ganancia <var>r</var><sub><var>i</var></sub>. Por razones de seguridad, los anuncios no pueden estar muy cerca uno del otro, y la distancia entre dos anuncios consecutivos tiene que ser al menos 10 kilómetros. Observe que la distancia entre dos sitios cualquiera donde puede localizar sus anuncios no es necesariamente mayor que 10 kilómetros.</p>
      <p>Encuentre un algoritmo que resuelva el problema de colocar anuncios de tal forma que las ganancias de su compañía se maximicen.</p>
      <p>Por ejemplo, si {<var>x</var><sub>1</sub>, <var>x</var><sub>2</sub>, <var>x</var><sub>3</sub>, <var>x</var><sub>4</sub>} = {12, 14, 23, 28} y {<var>r</var><sub>1</sub>, <var>r</var><sub>2</sub>, <var>r</var><sub>3</sub>, <var>r</var><sub>4</sub>} = {5, 6, 5, 1}, la solución óptima sería colocar anuncios en los kilómetros 12 y 23 (24 en el texto original) para una ganancia de 10.</p>
    `,
    ideaClaveHtml: `
      <p>Equivale a <em>Weighted Interval Scheduling</em> con intervalos de ancho fijo 10 km. Para cada sitio <var>x</var><sub><var>i</var></sub> definimos <code>p(i)</code> como el último sitio compatible anterior (<var>x</var><sub><var>i</var></sub> − <var>x</var><sub><var>j</var></sub> ≥ 10) y evaluamos <code>DP[i] = max(DP[i − 1], r<sub>i</sub> + DP[p(i)])</code>.</p>
      <p>Como <var>x</var><sub><var>i</var></sub> − 10 crece de forma monótona, todos los <code>p(i)</code> se precalculan en tiempo lineal O(<var>n</var>) con dos punteros sin necesidad de búsqueda binaria.</p>
    `,
    implementado: true
  },
  {
    id: "T5-E6",
    titulo: "Conjunto independiente de peso máximo en un árbol general",
    dificultad: "normal",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var>)",
    enunciadoHtml: `
      <p>Sea <var>T</var> un árbol con raíz con <var>n</var> vértices. Cada nodo <var>v</var> tiene asociado un peso <var>w</var>(<var>v</var>). Utilizando programación dinámica, encuentre un algoritmo de tiempo lineal para encontrar el conjunto independiente de <var>T</var> de peso máximo.</p>
    `,
    ideaClaveHtml: `
      <p>Recorremos el árbol en <strong>postorden</strong> (de las hojas a la raíz). Como no hay aristas entre los subárboles de distintos hijos de <var>u</var>, calculamos dos estados por nodo:</p>
      <div class="formula-bloque">DP[u][Sí] = w(u) + Σ<sub>v ∈ hijos(u)</sub> DP[v][No]<br>DP[u][No] = Σ<sub>v ∈ hijos(u)</sub> max(DP[v][Sí], DP[v][No])</div>
      <p>La suma de grados de hijos en todo el árbol es <var>n</var> − 1, por lo que tanto el cálculo como la reconstrucción toman tiempo estrictamente O(<var>n</var>).</p>
    `,
    implementado: true
  },
  {
    id: "T6-E6",
    titulo: "Conjunto independiente de peso máximo en un árbol binario",
    dificultad: "normal",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var>)",
    enunciadoHtml: `
      <p>Sea <var>T</var> un árbol binario con raíz con <var>n</var> vértices. Cada nodo <var>v</var> tiene asociado un peso <var>w</var>(<var>v</var>). Utilizando programación dinámica, encuentre un algoritmo de tiempo lineal para encontrar el conjunto independiente de <var>T</var> de peso máximo.</p>
    `,
    ideaClaveHtml: `
      <p>Al ser binario, cada nodo <var>v</var> tiene a lo sumo dos hijos (<var>L</var> y <var>R</var>). Usando el caso base <code>DP[nulo][Sí] = DP[nulo][No] = 0</code>, el recorrido en postorden evalúa cada transición en O(1):</p>
      <div class="formula-bloque">DP[v][Sí] = w(v) + DP[L][No] + DP[R][No]<br>DP[v][No] = max(DP[L][Sí], DP[L][No]) + max(DP[R][Sí], DP[R][No])</div>
    `,
    implementado: true
  },
  {
    id: "T3-E3",
    titulo: "Shuffle de dos cadenas (tabla booleana 2D)",
    dificultad: "normal",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var><var>m</var>)",
    enunciadoHtml: `
      <p>Sean tres cadenas de caracteres <var>X</var>, <var>Y</var> y <var>Z</var>, con |<var>X</var>| = <var>n</var>, |<var>Y</var>| = <var>m</var> y |<var>Z</var>| = <var>n</var> + <var>m</var>. Diremos que <var>Z</var> es un <em>shuffle</em> de <var>X</var> y <var>Y</var> si <var>Z</var> puede ser formado por caracteres intercalados de <var>X</var> y <var>Y</var> manteniendo el orden de izquierda a derecha de cada cadena.</p>
      <ol type="a">
        <li>Muestra que <em>cchocohilaptes</em> es un <em>shuffle</em> de <em>chocolate</em> y <em>chips</em>, pero <em>chocochilatspe</em> no lo es.</li>
        <li>Diseña un algoritmo de programación dinámica eficiente que determine si <var>Z</var> es un <em>shuffle</em> de <var>X</var> y <var>Y</var>. <em>Hint:</em> Los valores de la matriz de programación dinámica que construyas podrían ser valores booleanos y no numéricos.</li>
      </ol>
    `,
    ideaClaveHtml: `
      <p>Si ya usamos los primeros <var>i</var> caracteres de <var>X</var> y los primeros <var>j</var> de <var>Y</var>, llevamos formados exactamente los primeros <var>i</var> + <var>j</var> caracteres de <var>Z</var>; por ello basta una matriz booleana 2D <code>DP[0..n][0..m]</code>.</p>
      <p>Visualmente equivale a verificar si existe un camino de celdas verdaderas desde <code>(0, 0)</code> hasta <code>(n, m)</code> (bajar toma de <var>X</var>, ir a la derecha toma de <var>Y</var>), evitando que una decisión voraz fracase cuando <code>X[i] = Y[j]</code>.</p>
    `,
    implementado: true
  },
  {
    id: "T4-E1",
    titulo: "Patrón en matriz con 8 vecinos (Backtracking)",
    dificultad: "normal",
    categoriaId: 6,
    repetidos: [],
    complejidad: "O(<var>R</var> · <var>C</var> · 7<sup><var>L</var></sup>)",
    enunciadoHtml: `
      <p>Dada una matriz <var>M</var> y un patrón <var>P</var> de caracteres. Diseña un algoritmo para determinar si el patrón está o no en <var>M</var>. El patrón puede ser formado de cualquier manera (los 8 vecinos pueden ser considerados), pero no puedes usar el mismo caracter dos veces. Por ejemplo <code>MICROSOFT</code> está en la siguiente matriz:</p>
      <table class="tabla-datos" style="margin-left: auto; margin-right: auto;">
        <tbody>
          <tr><td>A</td><td>C</td><td>P</td><td class="celda-destacada">R</td><td>C</td></tr>
          <tr><td>X</td><td class="celda-destacada">S</td><td class="celda-destacada">O</td><td>P</td><td class="celda-destacada">C</td></tr>
          <tr><td>V</td><td class="celda-destacada">O</td><td>V</td><td>N</td><td class="celda-destacada">I</td></tr>
          <tr><td>W</td><td>G</td><td class="celda-destacada">F</td><td class="celda-destacada">M</td><td>N</td></tr>
          <tr><td>Q</td><td>A</td><td class="celda-destacada">T</td><td>I</td><td>T</td></tr>
        </tbody>
      </table>
    `,
    ideaClaveHtml: `
      <p>«No usar el mismo caracter dos veces» significa <strong>no pisar dos veces la misma casilla <code>(r, c)</code></strong> dentro de un mismo camino (sí se permiten letras repetidas como las dos <code>O</code> de <code>MICROSOFT</code> si vienen de casillas distintas).</p>
      <p>Mediante <em>Backtracking</em>, marcamos temporalmente la casilla visitada con un centinela (ej. <code>#</code>), exploramos sus hasta 8 vecinos y restauramos la letra original al retroceder.</p>
    `,
    implementado: true
  },
  {
    id: "T5-E9",
    titulo: "Coloración mínima e intervalos disjuntos máximos",
    dificultad: "normal",
    categoriaId: 2,
    repetidos: [],
    complejidad: "O(<var>n</var> log <var>n</var>)",
    enunciadoHtml: `
      <p>Consider the following system of 10 intervals on the real line:</p>
      <div class="formula-bloque">[1, 10], [2, 14], [3, 8], [4, 5], [6, 7], [9, 17], [11, 13], [12, 20], [15, 18], [16, 19]</div>
      <ul>
        <li>Color the intervals with the smallest possible number of colors so that no two intervals of the same color overlap. Outline an algorithm for finding such a coloring.</li>
        <li>What is the maximum number of disjoint intervals and why?</li>
      </ul>
    `,
    ideaClaveHtml: `
      <p>Dos estrategias voraces complementarias:</p>
      <ul>
        <li><strong>Coloración mínima:</strong> ordenar por <strong>inicio</strong> <var>s</var><sub><var>i</var></sub> y mantener un <em>Min-Heap</em> con el fin <var>f</var> de cada color activo; si el mínimo cumple <var>f</var> &lt; <var>s</var><sub><var>i</var></sub> se reutiliza ese color, si no se abre uno nuevo (óptimo por la profundidad máxima de traslape).</li>
        <li><strong>Máximo de disjuntos:</strong> ordenar por <strong>fin</strong> <var>f</var><sub><var>i</var></sub> y tomar siempre el siguiente compatible que acabe antes (optimalidad certificada por el Principio del Palomar sobre los extremos derechos elegidos).</li>
      </ul>
    `,
    implementado: true
  },
  {
    id: "T4-E5",
    titulo: "Detección de ciclos en gráfica dirigida (DFS con 3 colores)",
    dificultad: "normal",
    categoriaId: 4,
    repetidos: [],
    complejidad: "O(|<var>V</var>| + |<var>E</var>|)",
    enunciadoHtml: `
      <p>Diseña un algoritmo de tiempo O(<var>V</var>) que determine si una gráfica dirigida <var>G</var> = (<var>V</var>, <var>E</var>) contiene o no un ciclo.</p>
    `,
    ideaClaveHtml: `
      <p>En gráficas dirigidas generales es indispensable revisar hasta todas las aristas, siendo óptimo <strong>O(|<var>V</var>| + |<var>E</var>|)</strong> (solo es O(|<var>V</var>|) si |<var>E</var>| = O(|<var>V</var>|) o en gráficas no dirigidas deteniendo el recorrido tras |<var>V</var>| aristas).</p>
      <p>Usamos <strong>DFS con 3 colores</strong>: Blanco (no visitado), Gris (activo en la pila de recursión) y Negro (cerrado sin ciclos). Existe ciclo si y solo si aparece una arista hacia un nodo <strong>Gris</strong>; dos colores fallarían en DAGs convergentes como <code>1 → 2 → 3</code> y <code>1 → 3</code>.</p>
    `,
    implementado: true
  },
  {
    id: "T5-E3",
    titulo: "Actualizar MST al agregar una arista e en O(n)",
    dificultad: "normal",
    categoriaId: 4,
    repetidos: ["T6-E3"],
    complejidad: "O(<var>n</var>)",
    enunciadoHtml: `
      <p>Suppose we are given the minimum spanning tree <var>T</var> of a given graph <var>G</var> (with <var>n</var> vertices and <var>m</var> edges) and a new edge <var>e</var> = (<var>u</var> − <var>v</var>) of weight <var>w</var> that we will add to <var>G</var>. Give an efficient algorithm to find the minimum spanning tree of the graph <var>G</var> + <var>e</var>. Your algorithm should run in O(<var>n</var>) time to receive full credit, although slower but correct algorithms will receive partial credit.</p>
    `,
    ideaClaveHtml: `
      <p>Por la <strong>Propiedad del Ciclo</strong>, basta trabajar sobre <var>T</var> ∪ {<var>e</var>} (sin tocar las otras <var>m</var> aristas de <var>G</var>). Con DFS/BFS en O(<var>n</var>) hallamos el único camino <var>P</var> entre <var>u</var> y <var>v</var> en <var>T</var> y su arista más pesada <var>e</var><sub>máx</sub> de peso <var>w</var><sub>máx</sub>.</p>
      <p>Si <var>w</var> &lt; <var>w</var><sub>máx</sub>, reemplazamos <var>e</var><sub>máx</sub> por <var>e</var>: <code>T' = (T ∖ {e<sub>máx</sub>}) ∪ {e}</code>; en caso contrario conservamos <var>T</var>.</p>
    `,
    implementado: true
  },
  {
    id: "T4-E4",
    titulo: "Dos hijos del profesor López (caminos disjuntos en aristas)",
    dificultad: "normal",
    categoriaId: 3,
    repetidos: [],
    complejidad: "O(|<var>V</var>| + |<var>E</var>|)",
    enunciadoHtml: `
      <p>El profesor López tiene dos hijos los cuales no se llevan nada bien. Los chiquillos se odian tanto que no sólo se niegan a caminar juntos a la escuela, sino que además se niegan a caminar en cualquier acera en la que el otro hermano haya puesto un pie ese día. Los chiquillos no tienen problema con que sus caminos coincidan en algunas esquinas. Afortunadamente, tanto la casa del profesor como la escuela están en una esquina; fuera de eso el profesor no está seguro si será posible meter a los dos hijos en la misma escuela. Muestre cómo modelar el problema de decidir si es posible enviar a los dos hijos a la misma escuela como un problema de flujos.</p>
    `,
    ideaClaveHtml: `
      <p>Equivale a decidir si existen <strong>dos caminos disjuntos en aristas</strong> entre la casa <var>s</var> y la escuela <var>t</var>, permitiendo compartir vértices intermedios (esquinas).</p>
      <p>Modelamos cada acera entre <var>u</var> y <var>v</var> con dos aristas dirigidas <code>c(u, v) = c(v, u) = 1</code> (flujos opuestos se cancelan) y sin capacidad en los vértices. Bastan 2 búsquedas de caminos aumentantes (Ford-Fulkerson): hay solución si y solo si |<var>f</var><sup>*</sup>| ≥ 2.</p>
    `,
    implementado: true
  },

  // =========================================================================
  // 2. ÉPICO — 10–12 min (8 ejercicios)
  // =========================================================================
  {
    id: "T3-E1",
    titulo: "Teclado numérico con dos dedos",
    dificultad: "epico",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var>)",
    enunciadoHtml: `
      <p>Supongamos que usted quiere marcar un número de <var>n</var> dígitos {<var>r</var><sub>1</sub>, <var>r</var><sub>2</sub>, …, <var>r</var><sub><var>n</var></sub>} en un teléfono normal en el que los números están en un arreglo normal de 4 × 3 teclas utilizando sólo dos dedos. Supongamos que al comenzar a marcar, sus dedos están en las teclas <code>*</code> y <code>#</code>. Encuentre un algoritmo de tiempo lineal (programación dinámica) que minimiza la distancia Euclideana que tienen que recorrer sus dedos.</p>
    `,
    ideaClaveHtml: `
      <p>Justo después de marcar <var>r</var><sub><var>i</var></sub>, uno de los dos dedos <strong>siempre</strong> descansa sobre <var>r</var><sub><var>i</var></sub>. Como ambos dedos son simétricos, el estado en el paso <var>i</var> solo necesita recordar en cuál de las 12 teclas <var>p</var> quedó el <em>otro</em> dedo: <code>DP[i][p]</code>.</p>
      <p>Al pasar de <var>r</var><sub><var>i</var>−1</sub> a <var>r</var><sub><var>i</var></sub> o movemos el dedo de <var>r</var><sub><var>i</var>−1</sub> (<var>p</var> sigue quieto) o movemos el dedo que estaba en alguna tecla <var>q</var> dejando al otro en <var>r</var><sub><var>i</var>−1</sub>. Como hay 12 teclas fijas, cada dígito cuesta O(1) y el total es O(<var>n</var>).</p>
    `,
    implementado: true
  },
  {
    id: "T3-E5",
    titulo: "Puentes en el río sin cruces (reducción a LIS)",
    dificultad: "epico",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var> log <var>n</var>)",
    enunciadoHtml: `
      <p>Considera que un río fluye de norte a sur con caudal constante. Suponga que hay <var>n</var> ciudades en ambos lados del río, es decir <var>n</var> ciudades a la izquierda del río y <var>n</var> ciudades a la derecha. Suponga también que dichas ciudades fueron numeradas de 1 a <var>n</var>, pero se desconoce el orden. Construye el mayor número de puentes entre ciudades con el mismo número, tal que dos puentes no se intersecten.</p>
    `,
    ideaClaveHtml: `
      <p>Dos puentes desde <var>i</var><sub>1</sub> &lt; <var>i</var><sub>2</sub> en la orilla izquierda hacia <var>j</var><sub>1</sub>, <var>j</var><sub>2</sub> en la derecha no se cruzan si y solo si <var>j</var><sub>1</sub> &lt; <var>j</var><sub>2</sub>. Mapeando cada ciudad izquierda a su posición destino <code>P[i] = pos[A[i]]</code> en la derecha, el problema se reduce exactamente a la <strong>Subsecuencia Creciente Más Larga (LIS)</strong> de <var>P</var>.</p>
      <p>Manteniendo el arreglo ordenado <code>colas[L]</code> (el extremo derecho más al norte para <var>L</var> puentes) con búsqueda binaria, bajamos de O(<var>n</var><sup>2</sup>) (LCS) a O(<var>n</var> log <var>n</var>).</p>
    `,
    implementado: true
  },
  {
    id: "T3-E6",
    titulo: "Ruta más corta con a lo más k ciudades intermedias",
    dificultad: "epico",
    categoriaId: 1,
    repetidos: ["T4-E8"],
    complejidad: "O(min(<var>k</var> + 1, <var>n</var>) · <var>n</var><sup>2</sup>)",
    enunciadoHtml: `
      <p>Supongamos que tenemos un conjunto de <var>n</var> ciudades <var>c</var><sub>1</sub>, <var>c</var><sub>2</sub>, …, <var>c</var><sub><var>n</var></sub>, y una tabla <code>D[1..n, 1..n]</code> tal que <code>D[i, j]</code> es la longitud de una carretera que une a la ciudad <var>c</var><sub><var>i</var></sub> con la ciudad <var>c</var><sub><var>j</var></sub> (este valor puede ser ∞ si no hay carretera entre <var>c</var><sub><var>i</var></sub> y <var>c</var><sub><var>j</var></sub>). Encuentre un algoritmo eficiente que encuentre la ruta más corta entre las ciudades <var>c</var><sub>1</sub> y <var>c</var><sub><var>n</var></sub> tal que dicha ruta no pasa por más de <var>k</var> ciudades distintas (a <var>c</var><sub>1</sub> y a <var>c</var><sub><var>n</var></sub>). Justifique su respuesta.</p>
    `,
    ideaClaveHtml: `
      <p>Pasar por a lo más <var>k</var> ciudades intermedias equivale a usar a lo más <var>L</var> = min(<var>k</var> + 1, <var>n</var> − 1) carreteras. Aplicamos <strong>PD por capas</strong> (Bellman-Ford acotado a <var>L</var> rondas) donde <code>DP[t][v]</code> es la distancia mínima a <var>c</var><sub><var>v</var></sub> con ≤ <var>t</var> carreteras.</p>
      <p>Es crucial <strong>leer siempre de la fila <code>t − 1</code> para escribir en la fila <code>t</code></strong>, evitando encadenar múltiples aristas en una misma ronda.</p>
    `,
    implementado: true
  },
  {
    id: "T5-E7",
    titulo: "Consultas de mínimo en rango (RMQ)",
    dificultad: "epico",
    categoriaId: 6,
    repetidos: ["T6-E7"],
    complejidad: "PD: esp. O(<var>n</var><sup>2</sup>), cons. O(1) | SegTree: esp. O(<var>n</var>), cons. O(log <var>n</var>)",
    enunciadoHtml: `
      <p>Suppose that we are given a sequence of <var>n</var> values <var>x</var><sub>1</sub>, <var>x</var><sub>2</sub>, …, <var>x</var><sub><var>n</var></sub> and seek to quickly answer repeated queries of the form: given <var>i</var> and <var>j</var>, find the smallest value in <var>x</var><sub><var>i</var></sub>, …, <var>x</var><sub><var>j</var></sub>.</p>
      <ul>
        <li>Design a data structure that uses O(<var>n</var><sup>2</sup>) space and answers queries in O(1) time.</li>
        <li>Design a data structure that uses O(<var>n</var>) space and answers queries in O(log <var>n</var>) time. For partial credit, your data structure can use O(<var>n</var> log <var>n</var>) space and have O(log <var>n</var>) query time.</li>
      </ul>
    `,
    ideaClaveHtml: `
      <p>Para espacio O(<var>n</var><sup>2</sup>) precalculamos la matriz <code>M[i][j] = min(M[i][j − 1], x<sub>j</sub>)</code> y respondemos en O(1).</p>
      <p>Para espacio O(<var>n</var>) construimos un <strong>Árbol de Segmentos</strong> binario de 2<var>n</var> − 1 nodos. En cualquier consulta <code>[i, j]</code>, solo los nodos con traslape parcial (los que contienen al borde <var>i</var> o al borde <var>j</var>, a lo más 2 por nivel) se subdividen, visitando O(log <var>n</var>) nodos.</p>
    `,
    implementado: true
  },
  {
    id: "T5-E2",
    titulo: "Secuencia más corta entre dos árboles generadores T → R",
    dificultad: "epico",
    categoriaId: 4,
    repetidos: [],
    complejidad: "O(<var>k</var> · <var>n</var>) ⊆ O(<var>n</var><sup>2</sup>)",
    enunciadoHtml: `
      <p>Given two spanning trees <var>T</var> and <var>R</var> of graph <var>G</var> = (<var>V</var>, <var>E</var>), show how to find the shortest sequence of spanning trees <var>T</var><sub>0</sub>, <var>T</var><sub>1</sub>, …, <var>T</var><sub><var>k</var></sub> such that <var>T</var><sub>0</sub> = <var>T</var>, <var>T</var><sub><var>k</var></sub> = <var>R</var>, and each tree <var>T</var><sub><var>i</var></sub> differs from the previous one <var>T</var><sub><var>i</var>−1</sub> by an addition of one edge and a deletion of one edge.</p>
    `,
    ideaClaveHtml: `
      <p>La cota inferior exacta es <var>k</var> = |<var>R</var> ∖ <var>T</var>| porque cada paso solo puede añadir una arista faltante de <var>R</var>.</p>
      <p>En cada paso insertamos cualquier <var>e</var><sub>entra</sub> ∈ <var>R</var> ∖ <var>T</var><sub><var>i</var>−1</sub>, lo que cierra un ciclo único <var>C</var>. Como <var>R</var> es acíclico, <var>C</var> contiene forzosamente al menos una arista «intrusa» <var>e</var><sub>sale</sub> ∉ <var>R</var>; al expulsarla mantenemos un árbol generador y reducimos |<var>R</var> ∖ <var>T</var><sub><var>i</var></sub>| en 1.</p>
    `,
    implementado: true
  },
  {
    id: "T4-E6",
    titulo: "Subárbol inducido de un MST (cortar y pegar)",
    dificultad: "epico",
    categoriaId: 4,
    repetidos: [],
    complejidad: "Demostración por contradicción (cortar y pegar)",
    enunciadoHtml: `
      <p>Sea <var>T</var> un árbol de peso mínimo de una gráfica <var>G</var>(<var>V</var>, <var>E</var>), y sea <var>V</var>' un subconjunto de <var>V</var>. Pruebe que si la subgráfica <var>T</var>' de <var>T</var> inducida por <var>V</var>' es un árbol, entonces <var>T</var>' es un árbol generador de peso mínimo de la subgráfica <var>G</var>' inducida en <var>G</var> por <var>V</var>'.</p>
    `,
    ideaClaveHtml: `
      <p>Argumento de <strong>cortar y pegar</strong>: si existiera en <var>G</var>' un árbol generador <var>S</var> sobre <var>V</var>' con peso <var>w</var>(<var>S</var>) &lt; <var>w</var>(<var>T</var>'), podríamos «arrancar» <var>T</var>' de <var>T</var> y «soldar» <var>S</var> en su lugar: <code>E(T<sub>nuevo</sub>) = (E(T) ∖ E(T')) ∪ E(S)</code>.</p>
      <p>Como <var>T</var>' y <var>S</var> son conexos sobre <var>V</var>' y tienen |<var>V</var>'| − 1 aristas disjuntas de <var>E</var>(<var>T</var>) ∖ <var>E</var>(<var>T</var>'), <var>T</var><sub>nuevo</sub> sigue siendo un árbol generador de todo <var>G</var> pero con peso estrictamente menor que <var>T</var>, contradicción.</p>
    `,
    implementado: true
  },
  {
    id: "T5-E5",
    titulo: "Cierre convexo en O(n) con enteros en [0, n²]",
    dificultad: "epico",
    categoriaId: 5,
    repetidos: ["T6-E5"],
    complejidad: "O(<var>n</var>)",
    enunciadoHtml: `
      <p>Sea <var>S</var> un conjunto de <var>n</var> puntos en el plano y en posición general, tales que ∀(<var>x</var><sub><var>i</var></sub>, <var>y</var><sub><var>i</var></sub>) ∈ <var>S</var> se tiene que <var>x</var><sub><var>i</var></sub>, <var>y</var><sub><var>i</var></sub> ∈ ℕ y <var>x</var><sub><var>i</var></sub>, <var>y</var><sub><var>i</var></sub> ∈ [0, …, <var>n</var><sup>2</sup>]. Describe un algoritmo que encuentre el cierre convexo de <var>S</var> en tiempo O(<var>n</var>).</p>
    `,
    ideaClaveHtml: `
      <p>El único cuello de botella Ω(<var>n</var> log <var>n</var>) del cierre convexo es ordenar los puntos. Como 0 ≤ <var>x</var><sub><var>i</var></sub>, <var>y</var><sub><var>i</var></sub> ≤ <var>n</var><sup>2</sup> &lt; <var>n</var><sup>3</sup>, cada coordenada se representa con a lo más 3 dígitos en base <var>n</var>.</p>
      <p>Con 6 pasadas de <strong>Counting Sort</strong> estable (<strong>Radix Sort en base <var>n</var></strong>) ordenamos lexicográficamente por (<var>x</var>, <var>y</var>) en O(<var>n</var>), y luego aplicamos la <strong>Cadena Monótona de Andrew</strong> (casco inferior + superior con producto cruz en pila) en O(<var>n</var>).</p>
    `,
    implementado: true
  },
  {
    id: "T3-E4",
    titulo: "Cambio de monedas Greedy (EUA, inglesas, portuguesas y marcianas)",
    dificultad: "epico",
    categoriaId: 2,
    repetidos: [],
    complejidad: "Optimalidad Greedy vs. contraejemplos",
    enunciadoHtml: `
      <p>Un algoritmo glotón (<em>greedy</em>) para regresar el cambio de <var>n</var> unidades usando el mínimo número de monedas es el siguiente: Dar al cliente una moneda de mayor denominación, digamos <var>d</var>. Repite lo anterior para regresar el cambio de <var>n</var> − <var>d</var> unidades.</p>
      <p>Para cada una de las siguientes denominaciones, determina si el algoritmo greedy antes mencionado minimiza el número de monedas para dar el cambio. Si es así pruébalo, y si no lo es muestra un contraejemplo.</p>
      <ol type="a">
        <li>Monedas de Estados Unidos, 50, 25, 10, 5 y 1 centavos.</li>
        <li>Monedas Inglesas, 30, 24, 12, 6, 3, 1, 1/2 y 1/4 peniques.</li>
        <li>Monedas portuguesas, 1, 2.5, 5, 10, 20, 25 y 50 escudos.</li>
        <li>Monedas marcianas, 1, <var>p</var>, <var>p</var><sup>2</sup>, …, <var>p</var><sup><var>k</var></sup>, con <var>p</var> &gt; 1 y <var>k</var> ≥ 0.</li>
      </ol>
    `,
    ideaClaveHtml: `
      <p><strong>Receta de optimalidad (EUA y Marcianas — SÍ):</strong> acotamos cuántas monedas menores caben en cualquier óptimo <var>S</var><sup>*</sup> sin poder canjearse, y verificamos que su suma máxima nunca alcanza la siguiente denominación <var>d</var> (ej. en marcianas Σ(<var>p</var> − 1)<var>p</var><sup><var>i</var></sup> = <var>p</var><sup><var>m</var></sup> − 1 &lt; <var>p</var><sup><var>m</var></sup>), obligando a <var>S</var><sup>*</sup> a incluir <var>d</var>.</p>
      <p><strong>Contraejemplos (NO):</strong> Inglesas para <var>n</var> = 48 (greedy <code>30 + 12 + 6</code> vs. óptimo <code>24 + 24</code>); Portuguesas para <var>n</var> = 40 (greedy <code>25 + 10 + 5</code> vs. óptimo <code>20 + 20</code>).</p>
    `,
    implementado: true
  },

  // =========================================================================
  // 3. LEGENDARIO — 15 min (6 ejercicios)
  // =========================================================================
  {
    id: "T6-E2",
    titulo: "El problema del escape en malla (vertex splitting + Ford-Fulkerson)",
    dificultad: "legendario",
    categoriaId: 3,
    repetidos: [],
    complejidad: "O(<var>m</var> · <var>n</var><sup>2</sup>) ⊆ O(<var>n</var><sup>3</sup>)",
    enunciadoHtml: `
      <p>(El problema del escape) Una malla de <var>n</var> × <var>n</var> es una gráfica compuesta por <var>n</var> filas y <var>n</var> columnas de vértices como se muestra en la Figura 1. Denotamos el vértice en la <var>i</var>-ésima fila y <var>j</var>-ésima columna como (<var>i</var>, <var>j</var>). Todos los vértices en una malla tienen exactamente cuatro vecinos, excepto aquellos en la frontera, que son los vértices (<var>i</var>, <var>j</var>), con <var>i</var> = 1, <var>i</var> = <var>n</var>, <var>j</var> = 1 o <var>j</var> = <var>n</var>.</p>
      <p>Dados <var>m</var> ≤ <var>n</var><sup>2</sup> vértices de arranque (<var>x</var><sub>1</sub>, <var>y</var><sub>1</sub>), …, (<var>x</var><sub><var>m</var></sub>, <var>y</var><sub><var>m</var></sub>) en la malla, el problema del escape es decidir si existen <var>m</var> trayectorias ajenas por vértices que conecten a cada vértice de arranque con algún vértice en la frontera (distintos).</p>
      <ol type="a">
        <li>Considere una red de flujos en la que cada vértice, salvo los vértices de salida, tiene la misma capacidad de entrada que de salida, y si un vértice se mueve de una celda a una celda distinta ocupa una unidad de flujo. Muestre que determinar si una red de flujo tiene una estrategia de escape puede ser reducido a un problema de flujo máximo.</li>
        <li>Describe un algoritmo eficiente que dé solución al problema del escape y analice su tiempo de ejecución.</li>
      </ol>
      ${SVG_FIGURA_ESCAPE_T6E2}
    `,
    ideaClaveHtml: `
      <p>Para impedir que dos rutas compartan celda aplicamos <strong>desdoblamiento de vértices</strong> (<em>vertex splitting</em>): partimos cada celda <var>v</var> en <code>v<sub>in</sub> → v<sub>out</sub></code> con capacidad 1, conectamos <var>s</var> a los <var>m</var> arranques y los bordes <code>v<sub>out</sub></code> a <var>t</var>. Hay escape si y solo si |<var>f</var><sup>*</sup>| = <var>m</var>.</p>
      <p>Como la frontera solo tiene 4<var>n</var> − 4 salidas, si <var>m</var> &gt; 4<var>n</var> − 4 respondemos NO en O(1); si no, Ford-Fulkerson ejecuta a lo más <var>m</var> = O(<var>n</var>) aumentos de costo O(<var>n</var><sup>2</sup>), logrando O(<var>m</var><var>n</var><sup>2</sup>) ⊆ O(<var>n</var><sup>3</sup>).</p>
    `,
    implementado: true
  },
  {
    id: "T5-E10",
    titulo: "Triángulo de área máxima (cierre convexo + dos punteros)",
    dificultad: "legendario",
    categoriaId: 5,
    repetidos: [],
    complejidad: "O(<var>n</var> log <var>n</var> + <var>h</var><sup>2</sup>) = O(<var>n</var><sup>2</sup>)",
    enunciadoHtml: `
      <p>Sea <var>P</var><sub><var>n</var></sub> una familia de <var>n</var> puntos en el plano, en posición general. Encuentre un algoritmo que encuentre el triángulo de mayor área cuyos vértices estén en <var>P</var><sub><var>n</var></sub>. Su algoritmo tiene que trabajar en menos de O(<var>n</var><sup>3</sup>). <em>Hint:</em> Pruebe primero que los vértices de dicho triángulo están en el cierre convexo de <var>P</var><sub><var>n</var></sub>; esto reduce el problema al caso en que los elementos de <var>P</var><sub><var>n</var></sub> son los vértices de un polígono convexo.</p>
    `,
    ideaClaveHtml: `
      <p>Todo vértice interior puede empujarse hacia un vértice extremo del cierre convexo <code>CH(P<sub>n</sub>)</code> aumentando estrictamente la altura respecto a la base opuesta.</p>
      <p>Sobre los <var>h</var> vértices convexos en orden antihorario, al fijar <var>v</var><sub><var>i</var></sub> y avanzar <var>v</var><sub><var>j</var></sub>, la base gira en sentido antihorario y el vértice más lejano <var>v</var><sub><var>k</var></sub> avanza de forma <strong>monótona sin retroceder jamás</strong>, reduciendo los dos ciclos internos a O(<var>h</var>) por cada <var>i</var> y el total a O(<var>n</var><sup>2</sup>).</p>
    `,
    implementado: true
  },
  {
    id: "T4-E2",
    titulo: "Primera ocurrencia de S en T en O(|S| + |T|) (KMP)",
    dificultad: "legendario",
    categoriaId: 6,
    repetidos: [],
    complejidad: "O(|<var>S</var>| + |<var>T</var>|)",
    enunciadoHtml: `
      <p>Dadas dos cadenas <var>S</var> (la cadena de búsqueda) y <var>T</var> (el texto). Encuentra en O(|<var>S</var>| + |<var>T</var>|) la primera ocurrencia de <var>S</var> en <var>T</var>.</p>
    `,
    ideaClaveHtml: `
      <p>En <strong>Knuth-Morris-Pratt (KMP)</strong> el índice <var>i</var> sobre el texto <var>T</var> <strong>nunca retrocede</strong>. Precalculamos la función de prefijos <code>π[q]</code> (longitud del mayor prefijo propio de <code>S[1..q]</code> que también es sufijo de <code>S[1..q]</code>).</p>
      <p>Ante un fallo en <code>S[q + 1] ≠ T[i]</code>, desplazamos el patrón haciendo <code>q ← π[q]</code>. Por análisis amortizado, <var>q</var> sube a lo más |<var>T</var>| veces y cada retroceso lo baja en al menos 1, garantizando tiempo lineal O(|<var>S</var>| + |<var>T</var>|).</p>
    `,
    implementado: true
  },
  {
    id: "T4-E3",
    titulo: "Actualizar flujo máximo al cambiar una capacidad en ±1",
    dificultad: "legendario",
    categoriaId: 3,
    repetidos: [],
    complejidad: "O(<var>n</var> + <var>E</var>)",
    enunciadoHtml: `
      <p>Supongamos que tenemos un flujo óptimo en una red <var>N</var> con <var>n</var> vértices (con capacidades enteras) de un nodo fuente <var>s</var> a un nodo destino <var>t</var>.</p>
      <ul>
        <li>Supongamos que la capacidad de una sola arista <var>e</var> se incrementa en una unidad. Dé un algoritmo de tiempo O(<var>n</var> + <var>E</var>) para actualizar nuestro flujo. <var>E</var> es el número de aristas de <var>N</var>.</li>
        <li>Supongamos que la capacidad de una sola arista <var>e</var> se decrementa en una unidad. Dé un algoritmo de tiempo O(<var>n</var> + <var>E</var>) donde <var>E</var> es el número de aristas de <var>N</var>.</li>
      </ul>
    `,
    ideaClaveHtml: `
      <p>Cambiar una capacidad en ±1 altera |<var>f</var><sup>*</sup>| en a lo más 1 unidad:</p>
      <ul>
        <li><strong>Incremento (+1):</strong> sumamos 1 en <var>G</var><sub><var>f</var></sub> y hacemos un solo BFS/DFS de <var>s</var> a <var>t</var>.</li>
        <li><strong>Decremento (−1):</strong> si <var>e</var> = (<var>u</var>, <var>v</var>) estaba saturada, primero <em>reparamos</em> restando 1 unidad a un ciclo con flujo positivo <var>v</var> → <var>u</var> (si existe, ya es óptimo) o bien a dos caminos disjuntos <var>P</var><sub>1</sub>: <var>s</var> → <var>u</var> y <var>P</var><sub>2</sub>: <var>v</var> → <var>t</var>; luego hacemos un BFS/DFS en <var>G</var><sub><var>f</var>'</sub> para intentar <em>recuperar</em> esa unidad por otra vía.</li>
      </ul>
    `,
    implementado: true
  },
  {
    id: "T3-E2",
    titulo: "Polígono x-monótono de perímetro mínimo (TSP Bitónico)",
    dificultad: "legendario",
    categoriaId: 1,
    repetidos: [],
    complejidad: "O(<var>n</var><sup>2</sup>)",
    enunciadoHtml: `
      <p>Un polígono <var>P</var> se llama monótono con respecto al eje <var>x</var> si cualquier línea vertical que intersecta a <var>P</var>, lo intersecta en un intervalo. Dada una colección de <var>n</var> puntos en el plano y en posición general, encuentre un algoritmo que en tiempo cuadrático encuentre un polígono monótono con respecto al eje <var>x</var> tal que la suma de las longitudes de sus aristas sea mínima.</p>
      <p><em>(Hint: use programación dinámica)</em></p>
    `,
    ideaClaveHtml: `
      <p>Ordenados los puntos por coordenada <var>x</var>, todo polígono <var>x</var>-monótono son dos cadenas que parten de <var>p</var><sub>1</sub> y se reúnen en <var>p</var><sub><var>n</var></sub> (por desigualdad del triángulo, el de perímetro mínimo nunca se auto-cruza). Definimos <code>DP[i][j]</code> (<var>i</var> &lt; <var>j</var>) con los dos caminantes en <var>p</var><sub><var>i</var></sub> y <var>p</var><sub><var>j</var></sub>.</p>
      <p>Cuesta O(<var>n</var><sup>2</sup>) y no O(<var>n</var><sup>3</sup>) porque si <var>i</var> &lt; <var>j</var> − 1 la transición es O(1): <code>DP[i][j] = DP[i][j − 1] + d(p<sub>j−1</sub>, p<sub>j</sub>)</code>; solo la diagonal <var>i</var> = <var>j</var> − 1 busca un mínimo sobre 1 ≤ <var>k</var> &lt; <var>j</var> − 1.</p>
    `,
    implementado: true
  },
  {
    id: "T3-E8",
    titulo: "Ordenar 0s y 1s en peor caso y promedio",
    dificultad: "legendario",
    categoriaId: 7,
    repetidos: ["T5-E4", "T6-E4"],
    complejidad: "Peor caso: <var>n</var> − 1 | Promedio: 2<var>n</var>/3 + O(1) comp.",
    enunciadoHtml: `
      <p>Usted tiene que ordenar una serie Σ<sub><var>n</var></sub> de <var>n</var> números, tales que todos son 0 ó 1. La única operación que puede hacer es comparar dos números cualesquiera <var>x</var> y <var>y</var>, y cada que los compara recibe la respuesta <var>x</var> &lt; <var>y</var>, <var>x</var> = <var>y</var>, o <var>x</var> &gt; <var>y</var>.</p>
      <ol type="a">
        <li>Dé un algoritmo que con a lo más <var>n</var> − 1 comparaciones ordena Σ<sub><var>n</var></sub>. Pruebe que su algoritmo es óptimo.</li>
        <li>Encuentre un algoritmo que utilizando en promedio 2<var>n</var>/3 comparaciones ordena Σ<sub><var>n</var></sub>, esto bajo la suposición de que los elementos de Σ<sub><var>n</var></sub> tienen la misma probabilidad de ser 0 ó 1. Demuestre que su algoritmo es óptimo.</li>
      </ol>
    `,
    ideaClaveHtml: `
      <p><strong>(a) Peor caso (<var>n</var> − 1):</strong> comparar todo contra <var>x</var><sub>1</sub>; con ≤ <var>n</var> − 2 comparaciones el grafo de comparaciones queda desconectado y un adversario que responda siempre «=» puede invertir los bloques al final.</p>
      <p><strong>(b) Promedio (2<var>n</var>/3 — bolsa <var>U</var>):</strong> mantenemos una bolsa <var>U</var> de incógnitas iguales; si <var>U</var> está vacía el siguiente elemento entra <strong>gratis</strong> (0 comp.), y en cuanto una comparación da «&lt;» o «&gt;» se revelan de golpe ambos lados y vaciamos <var>U</var>. Comparar dos incógnitas reduce las componentes desconocidas en 3/2 en promedio (máximo teórico), logrando 2/3 de comparación por elemento.</p>
    `,
    implementado: true
  }
];

export function obtenerEjercicioPorId(id) {
  return EJERCICIOS.find((ejercicio) => ejercicio.id === id) || null;
}

export function obtenerCategoriaPorId(categoriaId) {
  return CATEGORIAS.find((categoria) => categoria.id === categoriaId) || null;
}

export function obtenerVecinosEjercicio(id) {
  const indice = EJERCICIOS.findIndex((ejercicio) => ejercicio.id === id);
  if (indice === -1) {
    return { indice: -1, anterior: null, siguiente: null };
  }
  return {
    indice,
    anterior: indice > 0 ? EJERCICIOS[indice - 1] : null,
    siguiente: indice < EJERCICIOS.length - 1 ? EJERCICIOS[indice + 1] : null
  };
}
