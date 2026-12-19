const ListaEnlazada=require("../src/ListaEnlazada")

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
