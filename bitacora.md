# Bitácora · Patitas

# MiniReto 1

## Nodos de Lola

Cada atención es un nodo que guarda el dato y apunta al siguiente. El último apunta a null.

Cabeza: Vacunación 02/02 -> Control de peso 15/03 -> Limpieza dental 20/05 -> null

El recorrido empieza en la cabeza y avanza con actual = actual.siguiente hasta que actual es null. Así imprimo las tres atenciones en orden y sumo el costo total: $275.000. No uso índices ni arreglos, solo las referencias.

## El enlace perdido

Le puse null al siguiente del primer nodo:

Cabeza: Vacunación 02/02 -> null

Sueltos: Control de peso 15/03 -> Limpieza dental 20/05 -> null

Ahora el recorrido solo alcanza 1 nodo. Los otros dos siguen existiendo, pero nadie apunta a ellos, entonces desde la cabeza no hay forma de llegar. Es lo mismo que decía la directora: si alguien saca una hoja de la carpeta, ya no se sabe qué pasó después. En una lista enlazada no puedo saltar a la posición 2 como en un arreglo, todo depende de la cadena de flechas.


# MiniReto 2

## Dibujos antes de programar

Agregar al final:
- Lista vacía, agrego A: queda A -> null, y la cabeza y la cola apuntan a A.
- Lista con A, agrego B: queda A -> B -> null. Cambia el siguiente de A y la cola pasa a B.
- Lista con A y B, agrego C: queda A -> B -> C -> null. Cambia el siguiente de B y la cola pasa a C.

Agregar al inicio:
- Lista vacía, agrego C: queda C -> null, cabeza y cola en C.
- Lista con C, agrego B: queda B -> C -> null. El siguiente de B es C y la cabeza pasa a B.
- Lista con B y C, agrego A: queda A -> B -> C -> null. La cabeza pasa a A.

El caso especial es la lista vacía: ahí hay que mover la cabeza y la cola al mismo nodo nuevo.

## Pruebas

En pruebas/lista.js revisé los seis casos del dibujo. Después de cada operación compruebo que aArreglo() da el orden correcto, que la cabeza y la cola son las que deben ser y que tamanio coincide con la cantidad de nodos. Los seis salen OK.

## Complejidad

| Método | Complejidad | Por qué |
|---|---|---|
| agregarAlFinal | O(1) | Uso la referencia a la cola, no recorro |
| agregarAlInicio | O(1) | Solo cambio la cabeza |
| recorrer | O(n) | Pasa por todos los nodos |
| aArreglo | O(n) | Usa recorrer |
| estaVacia | O(1) | Revisa tamanio |
| obtenerTamanio | O(1) | Devuelve tamanio, que voy actualizando |


# MiniReto 3

## Dibujos de eliminar

Lista de partida: A -> B -> C -> null

- Eliminar la cabeza: queda B -> C -> null. La cabeza pasa a B.
- Eliminar un nodo intermedio (B): queda A -> C -> null. El siguiente de A pasa a ser C, por eso necesito tener el nodo anterior.
- Eliminar la cola (C): queda A -> B -> null. El siguiente de B queda en null y la cola pasa a B.

Por eso eliminar recorre con dos referencias, anterior y actual. Cuando encuentro el nodo, el anterior se salta al actual.

## Casos borde probados

- Eliminar en una lista vacía: devuelve null y la lista queda igual.
- Eliminar el único nodo: cabeza y cola quedan en null y tamanio en 0.
- Eliminar la cabeza: la cabeza pasa al segundo nodo.
- Eliminar la cola: la nueva cola es el nodo anterior y su siguiente queda en null.
- Eliminar algo que no existe: devuelve null y no cambia nada.
- Insertar después de la cola: el nodo nuevo pasa a ser la cola.

También probé eliminar un nodo intermedio, insertar en medio y buscar algo que existe y algo que no. Todo da OK y tamanio siempre coincide.

## Complejidad

| Método | Complejidad |
|---|---|
| buscar | O(n) |
| insertarDespuesDe | O(n) para encontrar el nodo, O(1) para enlazar |
| eliminar | O(n) |

Eliminar la cola en una lista simplemente enlazada obliga a recorrer porque tengo la referencia a la cola, pero no al nodo que está antes de ella, y ese es el que tiene que quedar como nueva cola. Los nodos solo apuntan hacia adelante, entonces la única forma de encontrar el penúltimo es empezar desde la cabeza.


# MiniReto 4

## Registro clínico

RegistroClinico guarda un Map donde la clave es el nombre de la mascota y el valor es su ListaEnlazada. registrarAtencion crea la lista si la mascota no existe y agrega la atención al final.

El reporte (node src/reporte.js) muestra cada historial en orden, cuántas atenciones tiene y el costo total: Lola $275.000, Toby $265.000 y Mía $280.000. La vacunación la saco con buscar, sin índices. Mía sale "sin registro".

## Lista enlazada vs arreglo

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1), uso la cola | O(1) con push |
| Agregar al inicio | O(1), cambio la cabeza | O(n) con unshift, mueve todos los elementos |
| Acceder a la atención número k | O(n), hay que recorrer k nodos | O(1), arreglo[k] |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1), la cabeza pasa al siguiente | O(n) con shift, mueve todos los elementos |

La lista gana cuando se agrega o se quita al inicio, y el arreglo gana cuando hay que ir directo a una posición.


# MiniReto 5

## Estado de la cola

- Encolo a Lola: frente Lola, final Lola.
- Encolo a Toby: Lola -> Toby. Frente Lola, final Toby.
- Encolo a Mía: Lola -> Toby -> Mía. Frente Lola, final Mía.
- Desencolo: sale Lola. Queda Toby -> Mía, frente Toby, final Mía.

Se encola por el final y se desencola por el frente, entonces el primero que llega es el primero que sale (FIFO). Reutilicé la clase Nodo.

## Pruebas

Encolé cinco turnos (Lola, Toby, Mía, Max y Luna) y salieron en el mismo orden. Desencolar con la cola vacía devuelve null, frente y final quedan en null y el tamaño en 0.

## Cola con nodos vs arreglo con push y shift

Encolar y desencolar 100.000 turnos:

| Implementación | Tiempo |
|---|---|
| Cola con nodos | 23 ms |
| Arreglo con push y shift | 788 ms |

| Operación | Cola con nodos | Arreglo |
|---|---|---|
| encolar | O(1) | O(1) con push |
| desencolar | O(1) | O(n) con shift |
| verFrente | O(1) | O(1) |
| tamanio | O(1) | O(1) |

La diferencia está en desencolar. shift saca el primero y después corre todos los demás una posición hacia adelante, entonces con muchos turnos cada salida cuesta más. En la cola con nodos solo muevo la referencia del frente al siguiente.


# MiniReto 6

## Cálculo a mano

Cada atención dura 20 minutos y hay un consultorio. Solo se puede atender a quien ya llegó y las urgencias van primero.

| Hora | Quién espera | A quién se atiende | Por qué |
|---|---|---|---|
| 8:00 | Toby | Toby (8:00 a 8:20) | Es el único que ha llegado |
| 8:20 | Max, Luna (U), Simón | Luna (8:20 a 8:40) | Es urgencia |
| 8:40 | Max, Simón, Kira (U), Nala | Kira (8:40 a 9:00) | Es urgencia |
| 9:00 | Max, Simón, Nala, Rocky (U) | Rocky (9:00 a 9:20) | Es urgencia y llegó justo a las 9:00 |
| 9:20 | Max, Simón, Nala | Max (9:20 a 9:40) | Primero en llegar de los generales |
| 9:40 | Simón, Nala | Simón (9:40 a 10:00) | |
| 10:00 | Nala | Nala (10:00 a 10:20) | |

| Mascota | Llegada | Atención | Espera |
|---|---|---|---|
| Toby | 8:00 | 8:00 | 0 min |
| Luna | 8:10 | 8:20 | 10 min |
| Kira | 8:25 | 8:40 | 15 min |
| Rocky | 9:00 | 9:00 | 0 min |
| Max | 8:05 | 9:20 | 75 min |
| Simón | 8:20 | 9:40 | 80 min |
| Nala | 8:40 | 10:00 | 80 min |

Promedio urgencias: (10 + 15 + 0) / 3 = 8,33 min. Promedio generales: (0 + 75 + 80 + 80) / 4 = 58,75 min.

## Resultado del programa

node src/simulacion.js da exactamente la misma tabla y los mismos promedios. Paso las horas a minutos para poder sumar y restar (8:10 son 490 minutos). Antes de llamar al siguiente registro todas las llegadas que ya pasaron, y si la sala está vacía adelanto el reloj hasta la próxima llegada.

El caso que más tuve que cuidar fue el de Rocky, que llega justo a las 9:00, cuando se libera el consultorio. Si registro solo las llegadas con hora menor que el reloj, Rocky no entra a tiempo y lo pasaría Max, que es general. Por eso la condición es menor o igual. Como el programa y el cálculo a mano coinciden, no hubo error que corregir.


# MiniReto 7

## Decisión de la pila

La hice con nodos, igual que la cola. Apilar pone un nodo nuevo arriba que apunta al tope anterior, y desapilar mueve el tope al siguiente. Todo es O(1) sin recorrer. Con un arreglo también se podía (push y pop son O(1)), pero así reutilizo la clase Nodo y queda igual a la cola.

## Editor

Cada acción se guarda en la pila de deshacer con lo que se hizo y cómo revertirla. Si agregué, deshacer elimina esa atención. Si eliminé, guardo también la atención que estaba antes, para devolverla al mismo lugar. Al deshacer, la acción pasa a la pila de rehacer. Cualquier acción nueva vacía la pila de rehacer.

## Traza de la secuencia (historial de Toby)

El primer elemento de cada pila es el tope.

| Paso | Acción | Historial | Pila deshacer | Pila rehacer |
|---|---|---|---|---|
| 1 | agregar A | [A] | [agregar A] | [] |
| 2 | agregar B | [A, B] | [agregar B, agregar A] | [] |
| 3 | eliminar A | [B] | [eliminar A, agregar B, agregar A] | [] |
| 4 | deshacer | [A, B] | [agregar B, agregar A] | [eliminar A] |
| 5 | deshacer | [A] | [agregar A] | [agregar B, eliminar A] |
| 6 | rehacer | [A, B] | [agregar B, agregar A] | [eliminar A] |
| 7 | agregar C | [A, B, C] | [agregar C, agregar B, agregar A] | [] |
| 8 | rehacer | [A, B, C] | [agregar C, agregar B, agregar A] | [] |

En el paso 8 rehacer no hace nada porque agregar C vació la pila de rehacer. Deshacer y rehacer con las pilas vacías devuelven false sin errores. node pruebas/editor.js muestra OK en los ocho pasos.


# MiniReto 8

## Simulación completa

Ahora cada atención que termina se registra en el historial de la mascota a través del Editor. Para probar el deshacer simulé un error: la atención de Kira quedó primero en el historial de Luna, se corrige con deshacer y luego se registra en Kira. Al final las siete atenciones quedan en su historial correcto.

Si se llama al siguiente con la sala vacía, llamarSiguiente devuelve null y la simulación muestra "No hay mascotas en la sala de espera", sin fallar.

## Estructuras del motor

| Estructura | Principio | Uso en Patitas | Operaciones principales |
|---|---|---|---|
| Nodo | | Pieza de todas las estructuras | crear O(1) |
| ListaEnlazada | Secuencial | Historial clínico de cada mascota | agregar al final e inicio O(1), buscar y eliminar O(n), recorrer O(n) |
| RegistroClinico | Map | Encontrar el historial de una mascota | registrar O(1), obtener historial O(1) |
| Cola | FIFO | Sala de espera | encolar, desencolar y ver frente O(1) |
| Recepcion | Dos colas | Urgencias primero | registrar llegada y llamar siguiente O(1) |
| Pila | LIFO | Deshacer y rehacer | apilar, desapilar y ver tope O(1) |
| Editor | Dos pilas | Corregir errores del registro | agregar O(1), eliminar O(n), deshacer y rehacer O(1) u O(n) si hay que buscar en el historial |


# MiniReto 9

## Diseño de las funciones

contarServicios
- Caso base: una categoría sin subcategorías, devuelve la cantidad de sus servicios.
- Reducción: llamo la función con cada subcategoría, que es más pequeña.
- Combinación: sumo sus servicios más lo que devuelve cada subcategoría.

listarCatalogo
- Caso base: categoría sin subcategorías, solo imprime su nombre y servicios.
- Reducción: llamo con cada subcategoría y nivel + 1.
- Combinación: no devuelve nada, va imprimiendo con más sangría en cada nivel.

profundidad
- Caso base: sin subcategorías la profundidad es 1.
- Reducción: calculo la profundidad de cada subcategoría.
- Combinación: 1 más la mayor de las subcategorías.

El caso base es implícito: si no hay subcategorías, el for...of no da vueltas y no hay más llamadas.

## Resultados

contarServicios(catalogo) da 9 y profundidad(catalogo) da 3. Agregué Oftalmología con un servicio dentro de Especializada y, sin tocar el código, contarServicios pasó a 10, profundidad a 4 y listarCatalogo la muestra con su sangría.

## Traza de la pila de llamadas: contarServicios(Cirugías)

Cirugías no tiene servicios propios, entonces llama a sus dos subcategorías. Esterilización devuelve 2 y Limpieza dental devuelve 1, porque no tienen subcategorías. Cirugías suma 0 + 2 + 1 = 3.

| Momento | Pila de llamadas (la primera es la de abajo) |
|---|---|
| 1 | contarServicios(Cirugías) |
| 2 | contarServicios(Cirugías), contarServicios(Esterilización) |
| 3 | sale Esterilización con 2, queda contarServicios(Cirugías) con total 2 |
| 4 | contarServicios(Cirugías), contarServicios(Limpieza dental) |
| 5 | sale Limpieza dental con 1, queda contarServicios(Cirugías) con total 3 |
| 6 | sale Cirugías con 3, la pila queda vacía |


# MiniReto 10

## Funciones

- buscarServicio: busca en los servicios de la categoría y si no está baja a cada subcategoría. En cuanto una llamada lo encuentra hace return, entonces no sigue recorriendo las demás ramas.
- rutaDeServicio: igual que buscar, pero al devolverse cada llamada le pone adelante el nombre de su categoría. Gata da ["Patitas", "Cirugías", "Esterilización", "Gata"] y Peluquería da null.
- precioPaquete: separé la suma recursiva (sumarServicios) del descuento. precioPaquete llama la suma una vez y al final multiplica por 0,9. Cirugías suma 780.000 y el paquete queda en 702.000.
- serviciosEnRango: junta los servicios del nivel que están en el rango y les agrega los de cada subcategoría. Entre 80.000 y 150.000 salen cinco: Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina.

Probé cada una con algo del primer nivel (Consulta general), algo del nivel más profundo (Gata) y algo que no existe (Peluquería). También con una categoría vacía, que da 0 en el paquete.

## El error del descuento repetido

Si el descuento se pone dentro de la función recursiva, se aplica en cada llamada:

- Esterilización: (280.000 + 350.000) × 0,9 = 567.000
- Limpieza dental: 150.000 × 0,9 = 135.000
- Cirugías: (567.000 + 135.000) × 0,9 = 631.800

Da 631.800 en vez de 702.000. Los servicios del nivel más profundo quedan con dos descuentos encima (casi 19 % en vez de 10 %), y entre más niveles tenga el catálogo, más se descuenta. Por eso primero sumo todo y después aplico el 10 % una sola vez.


# MiniReto 11

## Métodos recursivos en la lista

Cada método tiene una función auxiliar que recibe un nodo. El caso base es nodo null, y la reducción es llamar con nodo.siguiente, que es una lista más pequeña.

- tamanioRecursivo: null da 0, si no 1 + el tamaño del resto.
- costoTotalRecursivo: null da 0, si no el costo del nodo + el costo del resto.
- buscarRecursivo: null da null, si el nodo cumple lo devuelvo, si no busco en el resto.
- imprimirAlReves: primero llamo con el siguiente y después imprimo el nodo.

imprimirAlReves no usa arreglos ni pilas porque la pila de llamadas hace ese trabajo. Cada llamada queda esperando mientras baja hasta el final. Cuando llega a null empiezan a devolverse desde la última, y cada una imprime su nodo al salir, entonces el último nodo se imprime primero.

## Comparación con las iterativas

Con los historiales de Lola, Toby y Mía, las versiones recursivas dan lo mismo que las iterativas en tamaño, costo total y búsqueda. Con la lista vacía también.

## Lista con 100.000 atenciones

El tamaño y el costo iterativos funcionan bien, pero tamanioRecursivo da RangeError: Maximum call stack size exceeded. Cada llamada ocupa un espacio en la pila de llamadas y no se libera hasta que llega al final, entonces con 100.000 nodos hay 100.000 llamadas abiertas al tiempo y Node se queda sin espacio. Eso es memoria O(n) solo para la pila.

## Tabla comparativa

| Operación | Iterativa tiempo | Iterativa memoria | Recursiva tiempo | Recursiva memoria |
|---|---|---|---|---|
| tamaño | O(1) con tamanio, O(n) contando | O(1) | O(n) | O(n) |
| costo total | O(n) | O(1) | O(n) | O(n) |
| buscar | O(n) | O(1) | O(n) | O(n) |
| imprimir al revés | O(n) con un arreglo o pila | O(n) | O(n) | O(n) |

## Decisión

- tamaño, costo total y buscar: dejo las iterativas como oficiales. Hacen el mismo trabajo sin gastar pila y no se rompen con historiales grandes.
- imprimir al revés: dejo la recursiva para historiales normales, porque es corta y clara y cualquier versión iterativa también necesita O(n) de memoria extra. Si un historial llegara a ser enorme, la cambiaría por una con Pila.


# MiniReto 12

## Lanzamiento v1.0

Organicé src en dos carpetas: estructuras (Nodo, ListaEnlazada, Cola y Pila) y dominio (RegistroClinico, Recepcion, Editor, catálogo y datos). Tuve que cambiar las rutas de los require.

node demo.js muestra las cinco secciones: el catálogo con su jerarquía, la simulación de la mañana con urgencias, la corrección con deshacer y rehacer, los historiales finales y la búsqueda de Gata con su ruta y el precio del paquete de Cirugías.

En pruebas/todo.js dejé al menos un caso normal y un caso borde de cada estructura. Salen 26 OK y 0 FALLA.

## Resumen de la semana

| MiniReto | Qué hice | Estructura y por qué |
|---|---|---|
| 1 | Nodos enlazados a mano y el enlace perdido | Nodo, para entender la pieza mínima |
| 2 | Lista con cabeza, cola y tamanio | Lista enlazada, para agregar al final y al inicio sin recorrer |
| 3 | Buscar, insertar en medio y eliminar | Lista enlazada, recorriendo con anterior y actual |
| 4 | Registro de varias mascotas y reporte v0.1 | Map con una lista por mascota, para encontrar el historial rápido |
| 5 | Sala de espera | Cola, porque el primero que llega es el primero que se atiende |
| 6 | Urgencias primero y simulación | Dos colas, una por tipo, para respetar el orden dentro de cada una |
| 7 | Deshacer y rehacer | Dos pilas, porque siempre se deshace lo último que se hizo |
| 8 | Todo junto en la mañana del sábado, v0.2 | Cola, pila y lista trabajando juntas |
| 9 | Catálogo con categorías dentro de categorías | Recursión, porque cada subcategoría tiene la misma forma |
| 10 | Rutas, paquetes y rangos | Recursión con retorno temprano y suma separada del descuento |
| 11 | Operaciones de la lista de forma recursiva | Recursión sobre nodos, comparada con los ciclos |
| 12 | Demo, pruebas y documentación v1.0 | Integración de todo |

Lo que más me quedó es que cada problema pedía una estructura distinta: la lista para el historial, la cola para la fila, la pila para deshacer y la recursión para lo que está anidado.
