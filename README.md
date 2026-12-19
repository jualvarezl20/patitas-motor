# Patitas · Motor clínico

Motor para la veterinaria Patitas: guarda los historiales clínicos de las mascotas, organiza la sala de espera con prioridad para urgencias, permite deshacer y rehacer cambios en el registro y recorre el catálogo de servicios. Proyecto de la Semana 2 de Algoritmia 2 en Riwi, en JavaScript con Node.js.

**Versión actual: v1.0**

## Cómo ejecutarlo

Necesitas Node.js y Git.

```bash
git clone https://github.com/jualvarezl20/patitas-motor.git
cd patitas-motor
node demo.js
```

| Comando | Qué hace |
|---|---|
| `node demo.js` | Demostración completa en cinco secciones |
| `node pruebas/todo.js` | Pruebas de todas las estructuras (OK / FALLA) |
| `node src/simulacion.js` | Mañana del sábado con urgencias, esperas y deshacer |
| `node src/reporte.js` | Historial de cada mascota con su costo total |
| `node pruebas/lista.js` | Casos borde de la lista enlazada |
| `node pruebas/cola.js` | Cola y comparación con un arreglo |
| `node pruebas/editor.js` | Secuencia de deshacer y rehacer |
| `node pruebas/catalogo.js` | Funciones recursivas del catálogo |
| `node pruebas/recursion.js` | Lista recursiva vs iterativa y desbordamiento de pila |

## Estructuras y su uso en Patitas

- **Nodo:** guarda un dato y la referencia al siguiente. Es la base de la lista, la cola y la pila.
- **ListaEnlazada:** el historial clínico de cada mascota, en orden de fecha.
- **Cola:** la sala de espera. El primero que llega es el primero que se atiende.
- **Pila:** guarda las acciones para deshacer y rehacer. Sale primero la última.
- **RegistroClinico:** un Map con la lista de cada mascota.
- **Recepcion:** dos colas, urgencias y generales. Atiende primero las urgencias.
- **Editor:** agrega y elimina atenciones con deshacer y rehacer usando dos pilas.
- **catálogo:** funciones recursivas para contar, listar, buscar rutas y calcular paquetes.

## Tabla de complejidades

| Estructura | Operación | Complejidad |
|---|---|---|
| ListaEnlazada | agregarAlFinal, agregarAlInicio | O(1) |
| ListaEnlazada | buscar, insertarDespuesDe, eliminar | O(n) |
| ListaEnlazada | recorrer, aArreglo, costoTotal | O(n) |
| ListaEnlazada | estaVacia, obtenerTamanio | O(1) |
| ListaEnlazada | versiones recursivas | O(n) en tiempo y O(n) en memoria |
| Cola | encolar, desencolar, verFrente, tamanio | O(1) |
| Pila | apilar, desapilar, verTope, tamanio | O(1) |
| RegistroClinico | registrarAtencion, obtenerHistorial | O(1) |
| Recepcion | registrarLlegada, llamarSiguiente | O(1) |
| Editor | agregar | O(1) |
| Editor | eliminar, deshacer, rehacer | O(n) en el peor caso, por buscar en el historial |
| catálogo | contarServicios, listarCatalogo, profundidad, sumarServicios, serviciosEnRango | O(s), con s la cantidad de categorías y servicios |
| catálogo | buscarServicio, rutaDeServicio | O(s) en el peor caso, se detiene al encontrarlo |

## Estructura del proyecto

```
patitas-motor/
├── demo.js
├── src/
│   ├── estructuras/   Nodo, ListaEnlazada, Cola, Pila
│   ├── dominio/       RegistroClinico, Recepcion, Editor, catalogo, datos
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/           nodos, lista, cola, editor, catalogo, recursion, todo
├── bitacora.md
└── README.md
```

## Versiones

- **v0.1 (Día 1):** nodos, lista enlazada, registro clínico y reporte de historiales.
- **v0.2 (Día 2):** cola, urgencias, simulación, pila y deshacer/rehacer.
- **v1.0 (Día 3):** catálogo recursivo, lista recursiva, demo y pruebas finales.
