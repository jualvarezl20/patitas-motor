# Patitas · Motor clínico

Motor para manejar los historiales clínicos y la sala de espera de la veterinaria Patitas. Proyecto de la Semana 2 de Algoritmia 2 en Riwi, en JavaScript con Node.js.

**Versión: v0.2**

## Cómo ejecutarlo

```bash
node src/simulacion.js     Mañana del sábado: urgencias, tiempos de espera, corrección con deshacer e historiales
node src/reporte.js        Historial de cada mascota con su costo total y su última vacunación
node pruebas/lista.js      Pruebas de la lista enlazada
node pruebas/cola.js       Pruebas de la cola y comparación con un arreglo
node pruebas/editor.js     Secuencia de deshacer y rehacer
```

## Estructuras

- Nodo: guarda un dato y la referencia al siguiente nodo.
- ListaEnlazada: el historial de una mascota.
- RegistroClinico: un Map con el historial de cada mascota.
- Cola: la sala de espera, el primero que llega es el primero que se atiende.
- Recepcion: dos colas, urgencias y generales. Siempre atiende primero las urgencias.
- Pila: el último que entra es el primero que sale.
- Editor: deshacer y rehacer sobre el registro clínico con dos pilas.
