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
