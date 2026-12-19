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
