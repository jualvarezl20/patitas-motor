const ListaEnlazada=require("../src/estructuras/ListaEnlazada")

function revisar(nombre, lista, esperado){
    const datos=lista.aArreglo()
    let cabeza=null
    let cola=null
    if (lista.cabeza!==null){
        cabeza=lista.cabeza.dato
        cola=lista.cola.dato
    }
    let colaSinSiguiente=true
    if (lista.cola!==null && lista.cola.siguiente!==null){
        colaSinSiguiente=false
    }
    let primero=null
    let ultimo=null
    if (esperado.length>0){
        primero=esperado[0]
        ultimo=esperado[esperado.length-1]
    }
    let estado="FALLA"
    if (JSON.stringify(datos)===JSON.stringify(esperado) && cabeza===primero && cola===ultimo && lista.obtenerTamanio()===esperado.length && colaSinSiguiente){
        estado="OK"
    }
    console.log("  "+estado.padEnd(6)+nombre+" -> "+JSON.stringify(datos)+" | cabeza: "+cabeza+" | cola: "+cola+" | tamanio: "+lista.obtenerTamanio())
}

console.log("Agregar al final")
const l1=new ListaEnlazada()
l1.agregarAlFinal("A")
revisar("lista vacía", l1, ["A"])
l1.agregarAlFinal("B")
revisar("lista con un nodo", l1, ["A","B"])
l1.agregarAlFinal("C")
revisar("lista con varios nodos", l1, ["A","B","C"])

console.log("\nAgregar al inicio")
const l2=new ListaEnlazada()
l2.agregarAlInicio("C")
revisar("lista vacía", l2, ["C"])
l2.agregarAlInicio("B")
revisar("lista con un nodo", l2, ["B","C"])
l2.agregarAlInicio("A")
revisar("lista con varios nodos", l2, ["A","B","C"])

console.log("\nEstaVacia")
console.log("  lista nueva: "+new ListaEnlazada().estaVacia()+" | lista con datos: "+l2.estaVacia())

console.log("\nBuscar")
const l3=new ListaEnlazada()
l3.agregarAlFinal("A")
l3.agregarAlFinal("B")
l3.agregarAlFinal("C")
console.log("  buscar B: "+l3.buscar(dato=>dato==="B")+" | buscar Z: "+l3.buscar(dato=>dato==="Z"))

console.log("\nInsertar después de")
l3.insertarDespuesDe(dato=>dato==="A", "A2")
revisar("en medio, después de A", l3, ["A","A2","B","C"])
l3.insertarDespuesDe(dato=>dato==="C", "D")
revisar("después de la cola", l3, ["A","A2","B","C","D"])

console.log("\nEliminar")
const vacia=new ListaEnlazada()
console.log("  eliminar en lista vacía devuelve: "+vacia.eliminar(dato=>dato==="A"))
revisar("lista vacía sigue igual", vacia, [])
const unica=new ListaEnlazada()
unica.agregarAlFinal("A")
unica.eliminar(dato=>dato==="A")
revisar("eliminar el único nodo", unica, [])
l3.eliminar(dato=>dato==="A")
revisar("eliminar la cabeza", l3, ["A2","B","C","D"])
l3.eliminar(dato=>dato==="D")
revisar("eliminar la cola", l3, ["A2","B","C"])
l3.eliminar(dato=>dato==="B")
revisar("eliminar un nodo intermedio", l3, ["A2","C"])
console.log("  eliminar algo que no existe devuelve: "+l3.eliminar(dato=>dato==="Z"))
revisar("eliminar algo que no existe", l3, ["A2","C"])
