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
