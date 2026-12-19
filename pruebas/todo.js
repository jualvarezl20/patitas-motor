const Nodo=require("../src/estructuras/Nodo")
const ListaEnlazada=require("../src/estructuras/ListaEnlazada")
const Cola=require("../src/estructuras/Cola")
const Pila=require("../src/estructuras/Pila")
const RegistroClinico=require("../src/dominio/RegistroClinico")
const Recepcion=require("../src/dominio/Recepcion")
const Editor=require("../src/dominio/Editor")
const {catalogo,contarServicios,profundidad,rutaDeServicio,precioPaquete,serviciosEnRango}=require("../src/dominio/catalogo")

let pasaron=0
let fallaron=0

function probar(nombre, obtenido, esperado){
    if (JSON.stringify(obtenido)===JSON.stringify(esperado)){
        console.log("  OK     "+nombre)
        pasaron++
    } else {
        console.log("  FALLA  "+nombre+" -> "+JSON.stringify(obtenido)+" | esperado: "+JSON.stringify(esperado))
        fallaron++
    }
}

console.log("Nodo")
const nodo=new Nodo("A")
probar("guarda el dato", nodo.dato, "A")
probar("siguiente empieza en null", nodo.siguiente, null)

console.log("\nListaEnlazada")
const lista=new ListaEnlazada()
probar("lista vacía", [lista.estaVacia(), lista.obtenerTamanio()], [true, 0])
lista.agregarAlFinal("B")
probar("un nodo: cabeza y cola iguales", lista.cabeza===lista.cola, true)
lista.agregarAlInicio("A")
lista.agregarAlFinal("C")
probar("agregar al inicio y al final", lista.aArreglo(), ["A","B","C"])
probar("buscar algo que no existe", lista.buscar(dato=>dato==="Z"), null)
lista.eliminar(dato=>dato==="C")
probar("eliminar la cola", [lista.aArreglo(), lista.cola.dato, lista.cola.siguiente], [["A","B"],"B",null])
probar("eliminar en lista vacía", new ListaEnlazada().eliminar(dato=>true), null)
probar("tamaño recursivo igual al iterativo", lista.tamanioRecursivo(), lista.obtenerTamanio())

console.log("\nCola")
const cola=new Cola()
cola.encolar("Lola")
cola.encolar("Toby")
probar("sale el primero que llegó", cola.desencolar(), "Lola")
cola.desencolar()
probar("desencolar vacía devuelve null", [cola.desencolar(), cola.frente, cola.final], [null, null, null])

console.log("\nPila")
const pila=new Pila()
pila.apilar(1)
pila.apilar(2)
probar("sale el último que entró", pila.desapilar(), 2)
pila.desapilar()
probar("desapilar vacía devuelve null", pila.desapilar(), null)

console.log("\nRegistroClinico")
const registro=new RegistroClinico()
registro.registrarAtencion("Lola",{fecha:"02/02",motivo:"Vacunación anual",veterinario:"Dra. Ríos",costo:85000})
probar("crea el historial de la mascota", registro.obtenerHistorial("Lola").obtenerTamanio(), 1)
probar("mascota sin historial", registro.obtenerHistorial("Nadie"), null)

console.log("\nRecepcion")
const recepcion=new Recepcion()
recepcion.registrarLlegada({mascota:"Toby",tipo:"general"})
recepcion.registrarLlegada({mascota:"Luna",tipo:"urgencia"})
probar("atiende primero la urgencia", recepcion.llamarSiguiente().mascota, "Luna")
recepcion.llamarSiguiente()
probar("sala vacía devuelve null", recepcion.llamarSiguiente(), null)

console.log("\nEditor")
const editor=new Editor(new RegistroClinico())
editor.agregar("Toby",{motivo:"A",costo:0})
editor.deshacer()
probar("deshacer quita lo agregado", editor.registro.obtenerHistorial("Toby").obtenerTamanio(), 0)
probar("rehacer lo vuelve a poner", [editor.rehacer(), editor.registro.obtenerHistorial("Toby").obtenerTamanio()], [true, 1])
probar("rehacer con la pila vacía no hace nada", editor.rehacer(), false)

console.log("\nCatálogo recursivo")
probar("contarServicios", contarServicios(catalogo), 9)
probar("profundidad", profundidad(catalogo), 3)
probar("ruta de Gata", rutaDeServicio(catalogo, "Gata"), ["Patitas","Cirugías","Esterilización","Gata"])
probar("ruta de algo que no existe", rutaDeServicio(catalogo, "Peluquería"), null)
probar("paquete de Cirugías", precioPaquete(catalogo.subcategorias[1]), 702000)
probar("servicios en rango", serviciosEnRango(catalogo, 80000, 150000).length, 5)

console.log("\nResultado: "+pasaron+" OK, "+fallaron+" FALLA\n")
