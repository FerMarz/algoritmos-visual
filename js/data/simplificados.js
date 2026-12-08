// ==========================================================================
// simplificados.js — Respuestas minimas necesarias en palabras sencillas
//                    (formato compacto para recordar y responder en examen)
// ==========================================================================

export const SIMPLIFICADOS_HTML = {
  "T5-E8": `
    <p>Como no sabemos dónde termina el arreglo, tratamos cualquier error de "fuera de rango" como si ahí hubiera un valor gigante (<code>+∞</code>).</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (encontrar un límite):</strong> empezamos revisando la posición 1 y vamos duplicando el índice (<code>1, 2, 4, 8, …</code>) hasta encontrar el valor, pasarnos de <code>k</code> o salirnos del arreglo (excepción).</li>
      <li><strong>Paso 2 (acotar):</strong> si nos pasamos o hubo excepción en el índice <code>i</code>, sabemos que <code>k</code> solo puede estar entre la posición anterior y <code>i − 1</code>.</li>
      <li><strong>Paso 3 (búsqueda binaria):</strong> aplicamos búsqueda binaria normal dentro de esa ventana; si alguna lectura a la mitad lanza excepción, simplemente recortamos hacia la izquierda. Si no aparece, devolvemos <code>−1</code>.</li>
    </ol>
  `,

  "T5-E1": `
    <p>Organizamos un <strong>torneo por eliminación directa</strong> emparejando elementos por parejas (si sobra uno, pasa libre):</p>
    <ol class="lista-simplificada">
      <li><strong>Hallar al mínimo absoluto (campeón):</strong> cada comparación elimina a un elemento. Para quedarnos con 1 solo campeón entre <code>n</code> participantes, hay que eliminar a <code>n − 1</code> elementos, así que hacemos exactamente <strong><code>n − 1</code> comparaciones</strong>.</li>
      <li><strong>Quién pudo quedar en 2.º lugar:</strong> como el segundo más chico le gana a todos menos al campeón, nadie más pudo eliminarlo; a fuerza perdió directamente contra el campeón.</li>
      <li><strong>Revancha:</strong> en un torneo balanceado, el campeón jugó a lo más <code>⌈log₂ n⌉</code> rondas y venció a lo más a <code>⌈log₂ n⌉</code> rivales. Buscar al menor entre ellos toma a lo más <strong><code>⌈log₂ n⌉ − 1</code> comparaciones</strong>.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Total:</strong> <code>(n − 1) + (⌈log₂ n⌉ − 1) = n + ⌈log₂ n⌉ − 2</code> comparaciones.</p>
  `,

  "T4-E7": `
    <p>Recorremos el camino de izquierda a derecha usando programación dinámica, decidiendo en cada vértice si conviene meterlo o saltarlo:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (casos base):</strong> sin vértices el peso máximo es <code>0</code>; con el primero, lo tomamos solo si su peso es positivo.</li>
      <li><strong>Paso 2 (decisión en cada vértice):</strong> al llegar al vértice <code>i</code>, elegimos lo que dé más peso entre: <em>no tomarlo</em> (nos quedamos con el mejor peso logrado hasta <code>i − 1</code>) o <em>sí tomarlo</em> (sumamos su peso al mejor resultado hasta <code>i − 2</code>, porque su vecino inmediato queda prohibido).</li>
      <li><strong>Paso 3 (reconstrucción):</strong> empezando desde el último vértice hacia atrás, si incluirlo dio estrictamente más peso que omitirlo, lo agregamos al conjunto y saltamos dos posiciones atrás; si no, retrocedemos una sola posición.</li>
    </ol>
  `,

  "T3-E7": `
    <p>Aseguramos que los sitios estén ordenados por kilómetro creciente y aplicamos programación dinámica:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (compatibilidad):</strong> para cada sitio <code>i</code>, ubicamos cuál es el último sitio anterior que está al menos a 10 km de distancia (como ambos avanzan hacia la derecha, se halla con dos punteros sin retroceder).</li>
      <li><strong>Paso 2 (elegir lo mejor en cada sitio):</strong> en el kilómetro <code>i</code> nos quedamos con el máximo entre <em>no poner anuncio</em> (conservar la mejor ganancia hasta <code>i − 1</code>) o <em>sí ponerlo</em> (sumar su ganancia a la mejor ganancia lograda hasta su último sitio compatible).</li>
      <li><strong>Paso 3 (reconstrucción):</strong> recorremos de atrás hacia adelante: si en un sitio convino poner el anuncio, lo guardamos y saltamos directo a su último sitio compatible; si no, bajamos al anterior.</li>
    </ol>
  `,

  "T5-E6": `
    <p>Recorremos el árbol de abajo hacia arriba (en <strong>postorden</strong>), guardando en cada nodo dos puntajes para su subárbol: el mejor peso <em>incluyéndolo</em> y el mejor peso <em>excluyéndolo</em>.</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (hojas):</strong> si tomamos una hoja su ganancia es su peso; si no la tomamos, es <code>0</code>.</li>
      <li><strong>Paso 2 (nodos internos):</strong> si <em>incluimos</em> al nodo, sumamos su peso más el puntaje de <em>excluir</em> a todos sus hijos (porque están prohibidos). Si <em>excluimos</em> al nodo, sumamos libremente el máximo (Sí o No) que logre cada hijo.</li>
      <li><strong>Paso 3 (respuesta y armado):</strong> el máximo de la raíz es el peso óptimo; bajando desde la raíz elegimos qué nodos entran respetando que si entra un padre, sus hijos no pueden entrar.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Tiempo lineal O(n):</strong> cada nodo se visita una vez y la suma de hijos revisados en todo el árbol es el número de aristas (<code>n − 1</code>).</p>
  `,

  "T6-E6": `
    <p>Recorremos el árbol binario de las hojas hacia la raíz (en <strong>postorden</strong>), calculando en cada nodo cuánto vale su subárbol si lo <em>incluimos</em> y si lo <em>excluimos</em> (considerando <code>0</code> para cualquier hijo nulo).</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (si incluimos al nodo):</strong> sumamos su propio peso más el mejor valor obtenido al <em>excluir</em> a su hijo izquierdo y a su hijo derecho.</li>
      <li><strong>Paso 2 (si excluimos al nodo):</strong> sumamos el mejor valor (el mayor entre incluir o excluir) de su hijo izquierdo más el mejor valor de su hijo derecho.</li>
      <li><strong>Paso 3 (resultado):</strong> en la raíz tomamos el mayor de sus dos valores, y bajamos por el árbol reconstruyendo qué nodos entraron.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Tiempo lineal O(n):</strong> cada uno de los <code>n</code> nodos tiene a lo más 2 hijos, así que hace trabajo constante <code>O(1)</code> por nodo.</p>
  `,

  "T3-E3": `
    <p><strong>Inciso a):</strong> <em>cchocohilaptes</em> sí es shuffle porque al separar las letras de <em>chocolate</em> y de <em>chips</em> ambas quedan completas en su orden original. En cambio, <em>chocochilatspe</em> no lo es porque <code>p</code> y <code>s</code> solo existen en <em>chips</em>, y aparecen invertidas (<code>sp</code> en vez de <code>ps</code>).</p>
    <p><strong>Inciso b):</strong> construimos una matriz booleana donde la casilla <code>(i, j)</code> indica si los primeros <code>i</code> caracteres de <code>X</code> y los primeros <code>j</code> de <code>Y</code> logran formar los primeros <code>i + j</code> caracteres de <code>Z</code>.</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (inicio):</strong> <code>(0, 0)</code> es Verdadero y llenamos los bordes cuando coincidan con el inicio de <code>Z</code>.</li>
      <li><strong>Paso 2 (llenado):</strong> la casilla <code>(i, j)</code> es Verdadera si la casilla de arriba era Verdadera y la letra actual de <code>X</code> coincide con la de <code>Z</code>, <em>o</em> si la casilla de la izquierda era Verdadera y coincide la letra de <code>Y</code>.</li>
      <li><strong>Paso 3 (respuesta):</strong> la esquina final de la tabla nos dice directamente si es o no un shuffle.</li>
    </ol>
  `,

  "T4-E1": `
    <p>Usamos búsqueda con retroceso (<strong>backtracking</strong>) para probar caminos de 8 direcciones sin repetir ninguna casilla:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (buscar inicio):</strong> recorremos toda la matriz; cada vez que una casilla tenga la primera letra del patrón, arrancamos una búsqueda desde ahí.</li>
      <li><strong>Paso 2 (avanzar y marcar):</strong> al pisar una casilla que coincide con la letra actual, la marcamos temporalmente como ocupada (por ejemplo con <code>#</code>) y probamos recursivamente a sus 8 vecinos no marcados buscando la siguiente letra.</li>
      <li><strong>Paso 3 (éxito o retroceso):</strong> si completamos la longitud del patrón devolvemos Verdadero; si ningún vecino sirve, borramos la marca devolviendo su letra original y retrocedemos para probar otro camino.</li>
    </ol>
  `,

  "T5-E9": `
    <p><strong>1) Coloración mínima (4 colores):</strong> ordenamos los intervalos por su punto de <em>inicio</em>. Al revisar cada intervalo, miramos qué color activo se desocupa más temprano (con un Min-Heap): si ya terminó antes de que este empiece, reutilizamos ese color; si todos siguen ocupados, abrimos un color nuevo. Es mínimo porque en <code>x = 4.5</code> se traslapan 4 intervalos a la vez.</p>
    <p><strong>2) Máximo de intervalos disjuntos (4 intervalos):</strong> ordenamos por punto de <em>finalización</em> creciente y vamos eligiendo siempre el siguiente intervalo compatible que acabe primero: <code>[4,5], [6,7], [11,13], [15,18]</code>. Por el Principio del Palomar, cualquier intervalo de la lista contiene al menos uno de los extremos <code>{5, 7, 13, 18}</code>, así que es imposible elegir 5 sin que se traslapen.</p>
  `,

  "T4-E5": `
    <p>Recorremos la gráfica con <strong>DFS usando 3 colores</strong> para distinguir entre un nodo que aún estamos explorando y uno de otra rama ya terminada:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (colores):</strong> todos inician en <em>Blanco</em> (sin visitar). Al entrar a un nodo lo pintamos de <em>Gris</em> (activo en la pila de recursión) y al terminar todos sus vecinos lo pintamos de <em>Negro</em> (cerrado sin ciclos).</li>
      <li><strong>Paso 2 (detectar ciclo):</strong> si desde un nodo vemos una arista hacia un vecino <em>Gris</em>, encontramos un camino de regreso hacia un ancestro activo: hay ciclo y devolvemos Verdadero. Si apunta a un nodo <em>Negro</em> lo ignoramos (no es ciclo).</li>
    </ol>
    <p class="simplificado-cierre"><strong>Sobre el tiempo O(V):</strong> en gráficas dirigidas generales hay que revisar todas las aristas, por lo que el tiempo óptimo real es <code>O(|V| + |E|)</code> (que solo es <code>O(|V|)</code> cuando <code>|E| = O(|V|)</code>, o en gráficas no dirigidas deteniendo el DFS tras <code>|V|</code> aristas).</p>
  `,

  "T5-E3": `
    <p>Por la Propiedad del Ciclo no hace falta revisar todo el grafo <code>G</code>, basta trabajar únicamente sobre el árbol <code>T</code>:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (encontrar el ciclo):</strong> hacemos un DFS o BFS dentro de <code>T</code> desde <code>u</code> hasta <code>v</code> para hallar el único camino entre ellos (que cierra un único ciclo al añadir la nueva arista <code>e</code>).</li>
      <li><strong>Paso 2 (buscar la más cara):</strong> recorremos ese camino y encontramos la arista con mayor peso.</li>
      <li><strong>Paso 3 (decidir):</strong> si la nueva arista <code>e</code> pesa menos que la más cara del camino, la metemos y sacamos la más cara; si no, descartamos <code>e</code> y dejamos <code>T</code> igual.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Tiempo O(n):</strong> el árbol <code>T</code> solo tiene <code>n − 1</code> aristas, así que el recorrido y la actualización visitan a lo más <code>n</code> vértices.</p>
  `,

  "T4-E4": `
    <p>Modelamos el mapa como una red de flujo máximo donde la casa es la fuente <code>s</code> y la escuela es el sumidero <code>t</code>:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (esquinas sin límite):</strong> cada esquina es un vértice sin restricción de capacidad, porque los hermanos sí pueden cruzarse en las esquinas.</li>
      <li><strong>Paso 2 (aceras con capacidad 1):</strong> por cada acera entre dos esquinas <code>u</code> y <code>v</code> ponemos dos flechas dirigidas (una de ida y otra de vuelta), ambas con capacidad <code>1</code>. (Si el flujo usara ambas direcciones opuestas, se cancelan sin afectar el resultado).</li>
      <li><strong>Paso 3 (criterio):</strong> corremos a lo más 2 iteraciones de Ford-Fulkerson (buscando 2 caminos de aumento). Sí pueden ir a la misma escuela si y solo si logramos enviar un flujo de valor <code>2</code>.</li>
    </ol>
  `,

  "T3-E1": `
    <p>Después de marcar cada dígito, uno de los dos dedos siempre queda encima de él, así que el estado en cada paso solo necesita recordar <strong>en cuál de las 12 teclas descansa el otro dedo</strong>.</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (inicio):</strong> empezamos con los dedos en <code>*</code> y <code>#</code>; para marcar el primer dígito probamos mover cualquiera de los dos dedos y anotamos dónde quedó el otro.</li>
      <li><strong>Paso 2 (transición):</strong> para cada nuevo dígito solo hay dos jugadas posibles: mover hacia él al dedo que marcó el dígito anterior (el otro sigue quieto), o dejar quieto al dedo anterior y traer al otro desde la mejor tecla previa sumando su distancia euclidiana.</li>
      <li><strong>Paso 3 (resultado):</strong> al terminar el último dígito, elegimos el menor valor guardado entre las 12 posiciones posibles del otro dedo.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Tiempo lineal O(n):</strong> procesamos <code>n</code> dígitos y en cada uno solo revisamos las 12 teclas fijas del teclado (trabajo constante por dígito).</p>
  `,

  "T3-E5": `
    <p>Dos puentes no se cruzan si mantienen el mismo orden de norte a sur en ambas orillas:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (traducir a posiciones):</strong> recorremos la orilla derecha y anotamos en qué posición quedó cada número de ciudad; luego reemplazamos cada ciudad de la orilla izquierda por su posición destino en la derecha.</li>
      <li><strong>Paso 2 (subsecuencia creciente más larga):</strong> ahora el problema equivale a elegir la subsecuencia estrictamente creciente más larga (LIS) de esas posiciones destino.</li>
      <li><strong>Paso 3 (colas + búsqueda binaria):</strong> recorremos la lista manteniendo en un arreglo ordenado el menor destino final conocido para cada cantidad de puentes (dejando más espacio libre hacia el sur) y lo actualizamos con búsqueda binaria. El tamaño final de ese arreglo es el máximo de puentes sin cruces.</li>
    </ol>
  `,

  "T3-E6": `
    <p>Pasar por a lo más <code>k</code> ciudades intermedias equivale a usar como máximo <code>L = min(k + 1, n − 1)</code> carreteras (como los costos no son negativos, nunca conviene repetir ciudades).</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (tabla por rondas):</strong> creamos una tabla donde la fila <code>t</code> guarda la distancia mínima desde <code>c₁</code> a cada ciudad usando a lo más <code>t</code> carreteras. En la fila <code>0</code>, solo <code>c₁</code> vale <code>0</code> y las demás valen <code>∞</code>.</li>
      <li><strong>Paso 2 (avanzar capa por capa):</strong> para llenar cada ronda <code>t</code> hasta <code>L</code>, cada ciudad elige la menor distancia entre conservar lo de la ronda <code>t − 1</code> o venir desde otra ciudad <code>u</code> sumando la carretera <code>(u, v)</code>.</li>
      <li><strong>Justificación:</strong> leyendo <em>siempre</em> de la fila anterior <code>t − 1</code> garantizamos por inducción que en la ronda <code>t</code> ninguna ruta usa más de <code>t</code> carreteras, así que la respuesta final está en la ronda <code>L</code> hacia <code>cₙ</code>.</li>
    </ol>
  `,

  "T5-E7": `
    <p><strong>1) Espacio O(n²) y consulta O(1) (Tabla DP):</strong></p>
    <p>Precalculamos una matriz <code>M[i][j]</code> con el mínimo de cada subarreglo posible: empezamos con la diagonal <code>M[i][i] = xᵢ</code> y llenamos hacia la derecha tomando el menor entre el valor anterior y el nuevo elemento. Luego cada consulta se responde leyendo directo <code>M[i][j]</code> en <code>O(1)</code>.</p>
    <p><strong>2) Espacio O(n) y consulta O(log n) (Árbol de Segmentos):</strong></p>
    <p>Construimos un árbol binario donde las hojas son los <code>n</code> elementos y cada nodo interno guarda el mínimo de sus dos hijos (<code>2n − 1</code> nodos en total ⇒ espacio <code>O(n)</code>). Al consultar un rango <code>[i, j]</code>, devolvemos directo el valor de cualquier nodo totalmente contenido y solo bajamos por los nodos partidos por los bordes (a lo más 2 por nivel ⇒ tiempo <code>O(log n)</code>).</p>
  `,

  "T5-E2": `
    <p>Como ambos árboles tienen <code>n − 1</code> aristas y en cada paso solo agregamos una arista nueva, necesitamos al menos <code>k = |R ∖ T|</code> pasos (las aristas de <code>R</code> que faltan en <code>T</code>). Lo logramos exactamente en <code>k</code> pasos así:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (meter una faltante):</strong> elegimos cualquier arista que esté en <code>R</code> pero falte en nuestro árbol actual y la agregamos; esto cierra un único ciclo.</li>
      <li><strong>Paso 2 (sacar una intrusa):</strong> como <code>R</code> es un árbol y no tiene ciclos, ese ciclo contiene a fuerza al menos una arista que <em>no</em> pertenece a <code>R</code>; la encontramos y la eliminamos.</li>
      <li><strong>Paso 3 (repetir):</strong> el grafo sigue siendo un árbol generador válido y ya tiene una arista más en común con <code>R</code>. Repetimos hasta igualar a <code>R</code>.</li>
    </ol>
  `,

  "T4-E6": `
    <p>Lo probamos por contradicción con el argumento de <strong>cortar y pegar</strong>:</p>
    <ol class="lista-simplificada">
      <li><strong>1. Suposición:</strong> <code>T'</code> ya es un árbol generador de <code>G'</code>. Supongamos que no es mínimo y que existe otro árbol generador <code>S</code> en <code>G'</code> estrictamente más barato: <code>w(S) &lt; w(T')</code>.</li>
      <li><strong>2. Cortar y pegar:</strong> quitamos las aristas de <code>T'</code> del árbol original <code>T</code> y en su lugar pegamos las de <code>S</code> para formar un nuevo grafo <code>T_nuevo</code> sobre todo <code>G</code>.</li>
      <li><strong>3. Sigue siendo árbol generador:</strong> como <code>T'</code> y <code>S</code> tienen la misma cantidad de aristas sobre <code>V'</code> (disjuntas del resto de <code>T</code>), <code>T_nuevo</code> conserva <code>|V| − 1</code> aristas, y cualquier camino que pasaba por <code>T'</code> ahora se redirige por <code>S</code>, así que sigue conectado.</li>
      <li><strong>4. Contradicción:</strong> el peso total de <code>T_nuevo</code> sería <code>w(T) − w(T') + w(S) &lt; w(T)</code>, contradiciendo que <code>T</code> era el árbol de peso mínimo de <code>G</code>.</li>
    </ol>
  `,

  "T5-E5": `
    <p>El único cuello de botella del cierre convexo es ordenar los puntos; aquí aprovechamos que las coordenadas son enteros acotados para hacerlo todo en <strong>O(n)</strong>:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (Radix Sort en base n):</strong> como toda coordenada está en <code>[0, n²]</code>, se escribe con a lo más 3 dígitos en base <code>n</code>. Ordenamos primero por <code>y</code> y luego por <code>x</code> haciendo 3 pasadas de Counting Sort estable por cada coordenada (<code>6 × O(n) = O(n)</code>).</li>
      <li><strong>Paso 2 (Cadena Monótona):</strong> recorremos los puntos ya ordenados de izquierda a derecha manteniendo una pila para el casco inferior; antes de meter un punto, sacamos el tope mientras no forme un giro estricto a la izquierda (usando producto cruz).</li>
      <li><strong>Paso 3 (casco superior y unión):</strong> repetimos el mismo barrido en sentido inverso para el casco superior y unimos ambos cascos sin repetir los extremos (cada punto entra y sale de la pila a lo más una vez ⇒ <code>O(n)</code>).</li>
    </ol>
  `,

  "T3-E4": `
    <p>La regla clave para probar si el greedy funciona es acotar cuántas monedas chicas caben en un cambio óptimo sin poder canjearse por una grande; si su suma no alcanza a la siguiente denominación, el óptimo está obligado a usarla.</p>
    <ul class="lista-simplificada">
      <li><strong>a) EUA (SÍ):</strong> en cualquier óptimo caben a lo más 4 de 1¢ (<code>&lt; 5</code>), 1 de 5¢ + 4 de 1¢ (<code>9 &lt; 10</code>), combinación menor a 25¢ (<code>≤ 24 &lt; 25</code>) y menor a 50¢ (<code>≤ 49 &lt; 50</code>). Nunca alcanzan a la moneda siguiente, así que el óptimo siempre elige la mayor moneda posible igual que el greedy.</li>
      <li><strong>b) Inglesas (NO):</strong> contraejemplo para <code>48</code>. Greedy da <code>30 + 12 + 6</code> (3 monedas), pero el óptimo es <code>24 + 24</code> (2 monedas).</li>
      <li><strong>c) Portuguesas (NO):</strong> contraejemplo para <code>40</code>. Greedy da <code>25 + 10 + 5</code> (3 monedas), pero el óptimo es <code>20 + 20</code> (2 monedas).</li>
      <li><strong>d) Marcianas (SÍ):</strong> en un óptimo hay a lo más <code>p − 1</code> monedas de cada potencia <code>pⁱ</code> (si hubiera <code>p</code>, se cambian por 1 de <code>pⁱ⁺¹</code>). La suma de todas las menores a <code>pᵐ</code> es como máximo <code>pᵐ − 1 &lt; pᵐ</code>, obligando a usar <code>pᵐ</code> igual que el greedy.</li>
    </ul>
  `,

  "T6-E2": `
    <p><strong>a) Reducción a flujo máximo:</strong> como un vértice solo puede ser usado por una trayectoria, aplicamos <strong>desdoblamiento de vértices</strong>:</p>
    <ol class="lista-simplificada">
      <li>Partimos cada celda <code>v</code> en un nodo de entrada y uno de salida unidos por una flecha interna con capacidad <code>1</code> (así solo cabe una persona por celda).</li>
      <li>Conectamos todas las celdas vecinas entre sí (de salida a entrada con capacidad <code>1</code>), una superfuente <code>s</code> hacia las entradas de los <code>m</code> arranques, y las salidas de toda la frontera hacia un supersumidero <code>t</code>.</li>
      <li>Por integralidad de flujos, existe escape si y solo si el flujo máximo es exactamente igual a <code>m</code>.</li>
    </ol>
    <p><strong>b) Algoritmo y tiempo:</strong> si <code>m &gt; 4n − 4</code> (hay más personas que casillas en el borde), respondemos NO al instante. Si no, corremos Ford-Fulkerson (con BFS) sobre esta red de tamaño <code>O(n²)</code>; como toda capacidad es <code>1</code>, cada iteración aumenta el flujo en 1 y toma <code>O(n²)</code>, dando a lo más <code>m ≤ 4n − 4</code> rondas ⇒ tiempo total <strong><code>O(m · n²) ⊆ O(n³)</code></strong>.</p>
  `,

  "T5-E10": `
    <p><strong>1. Reducción al cierre convexo:</strong> si un vértice del triángulo estuviera dentro del casco, podríamos empujarlo hacia un vértice exterior del cierre convexo aumentando su altura perpendicular y, por tanto, el área. Así que los 3 vértices óptimos siempre están en el cierre convexo (lo calculamos primero en <code>O(n log n)</code>).</p>
    <p><strong>2. Dos punteros sobre el polígono convexo:</strong> para cada vértice inicial <code>i</code>, avanzamos el segundo vértice <code>j</code> en sentido antihorario y vamos moviendo el tercer vértice <code>k</code> mientras el área aumente.</p>
    <p class="simplificado-cierre"><strong>Por qué cuesta O(n²) (&lt; O(n³)):</strong> por convexidad, al girar la base <code>(i, j)</code>, el vértice más lejano <code>k</code> siempre avanza en el mismo sentido sin reiniciar ni retroceder. Así, para cada <code>i</code>, tanto <code>j</code> como <code>k</code> dan a lo más una vuelta (<code>O(n)</code>), dando <code>O(n²)</code> en total.</p>
  `,

  "T4-E2": `
    <p>Usamos el algoritmo <strong>KMP (Knuth-Morris-Pratt)</strong>, que busca el patrón <code>S</code> dentro del texto <code>T</code> sin retroceder nunca sobre el texto:</p>
    <ol class="lista-simplificada">
      <li><strong>Paso 1 (precalcular tabla de bordes π sobre S):</strong> para cada prefijo de <code>S</code> guardamos la longitud del prefijo propio más largo que también es su sufijo.</li>
      <li><strong>Paso 2 (recorrer T una sola vez):</strong> avanzamos comparando <code>S</code> contra <code>T</code>. Cuando una letra falla, no retrocedemos en <code>T</code>; simplemente desplazamos el puntero dentro de <code>S</code> consultando la tabla <code>π</code> para reutilizar las letras que ya habían empatado. Si completamos todo <code>S</code>, devolvemos la posición inicial.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Tiempo O(|S| + |T|):</strong> el puntero del texto solo avanza <code>|T|</code> pasos y el de retrocesos en el patrón nunca puede bajar más veces de las que subió (análisis amortizado lineal en ambas fases).</p>
  `,

  "T4-E3": `
    <p>Cambiar una capacidad entera en <code>±1</code> altera el flujo máximo en a lo más <code>1</code> unidad:</p>
    <ol class="lista-simplificada">
      <li><strong>Incremento (+1):</strong> el flujo actual sigue siendo válido. Sumamos <code>1</code> a la capacidad residual de la arista en <code>G_f</code> y corremos un único BFS/DFS de <code>s</code> a <code>t</code>; si halla un camino de aumento, sumamos <code>1</code> unidad de flujo y ya es óptimo.</li>
      <li><strong>Decremento (−1):</strong> si la arista no estaba saturada, no hacemos nada (sigue válido y óptimo). Si sí estaba saturada, primero reparamos el exceso buscando con BFS/DFS si hay un ciclo de flujo positivo de <code>v</code> a <code>u</code> para restar <code>1</code> (si existe, el flujo total no cambia y terminamos); si no hay ciclo, buscamos caminos positivos <code>s → u</code> y <code>v → t</code> y les restamos <code>1</code> junto con la arista afectada. Luego corremos un último BFS/DFS en la nueva red residual para intentar recuperar esa unidad por otra ruta.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Tiempo O(n + E):</strong> en ambos casos solo ejecutamos un número constante (1 o a lo más 4) de búsquedas BFS/DFS.</p>
  `,

  "T3-E2": `
    <p>Primero ordenamos los puntos de izquierda a derecha por coordenada <code>x</code>. Todo polígono <code>x</code>-monótono equivale a dos caminos que salen del primer punto y avanzan hacia la derecha hasta juntarse en el último (y el mínimo nunca se auto-cruza por la desigualdad del triángulo).</p>
    <ol class="lista-simplificada">
      <li><strong>Estado DP[i][j] (con i &lt; j):</strong> costo mínimo de dos caminos que cubren todos los puntos hasta <code>pⱼ</code>, terminando un caminante en <code>pᵢ</code> y el más adelantado en <code>pⱼ</code>.</li>
      <li><strong>Si i &lt; j − 1 (caso normal):</strong> quien llegó a <code>pⱼ</code> tuvo que venir obligadamente desde <code>pⱼ₋₁</code>, así que solo hacemos una suma directa (<code>DP[i][j − 1] + d(pⱼ₋₁, pⱼ)</code>).</li>
      <li><strong>Si i = j − 1 (diagonal):</strong> el otro caminante está en <code>pⱼ₋₁</code>, así que probamos desde qué punto anterior <code>k &lt; j − 1</code> conviene saltar hasta <code>pⱼ</code> y tomamos el mínimo. Al final cerramos sumando el último segmento <code>(pₙ₋₁, pₙ)</code>.</li>
    </ol>
    <p class="simplificado-cierre"><strong>Tiempo cuadrático O(n²):</strong> casi todas las celdas se calculan en <code>O(1)</code> y solo las <code>n</code> celdas de la diagonal revisan <code>O(n)</code> opciones.</p>
  `,

  "T3-E8": `
    <p><strong>a) Peor caso en n − 1 comparaciones:</strong> tomamos el primer elemento como pivote y comparamos los otros <code>n − 1</code> contra él, separándolos en <em>Iguales</em> y <em>Distintos</em>; la primera desigualdad (<code>&lt;</code> o <code>&gt;</code>) decide qué grupo son 0s y cuál 1s. Es óptimo porque con <code>≤ n − 2</code> comparaciones el grafo de comparaciones queda desconectado y un adversario que siempre responda <code>=</code> puede asignar 0s y 1s al revés entre las dos componentes.</p>
    <p><strong>b) Promedio en 2n/3 comparaciones (bolsa U):</strong> mantenemos listas de <em>Ceros</em>, <em>Unos</em> y una bolsa <code>U</code> de elementos iguales aún desconocidos. Si <code>U</code> está vacía, el siguiente elemento entra <em>gratis</em> (0 comparaciones); si no, lo comparamos con uno de <code>U</code>: si son iguales se une a <code>U</code>, y si son distintos se revelan todos al instante y vaciamos <code>U</code>. Como cada intento tiene probabilidad 1/2 de ser distinto, cada ciclo tarda en promedio 2 comparaciones para resolver 3 elementos (<code>2n/3</code>). Es óptimo porque ninguna comparación reduce en promedio más de <code>3/2</code> componentes desconocidas a la vez.</p>
  `
};
