# Patitas · Motor clínico

Motor para manejar los historiales clínicos de la veterinaria Patitas. Proyecto de la Semana 2 de Algoritmia 2 en Riwi, en JavaScript con Node.js.

**Versión: v0.1**

## Cómo ejecutarlo

```bash
node src/reporte.js        Historial de cada mascota con su costo total y su última vacunación
node pruebas/nodos.js      Nodos enlazados a mano
node pruebas/lista.js      Pruebas de la lista enlazada
```

## Estructuras

- Nodo: guarda una atención y la referencia al siguiente nodo.
- ListaEnlazada: el historial de una mascota, con cabeza, cola y tamanio. Agrega al inicio y al final, busca, inserta después de un nodo y elimina.
- RegistroClinico: un Map con el historial (ListaEnlazada) de cada mascota.
