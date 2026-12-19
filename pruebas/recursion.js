const RegistroClinico=require("../src/dominio/RegistroClinico")
const ListaEnlazada=require("../src/estructuras/ListaEnlazada")
const {atenciones}=require("../src/dominio/datos")

const registro=new RegistroClinico()
for (const atencion of atenciones){
    registro.registrarAtencion(atencion.mascota,{fecha:atencion.fecha,motivo:atencion.motivo,veterinario:atencion.veterinario,costo:atencion.costo})
}

function revisar(nombre, iterativo, recursivo){
    let estado="FALLA"
    if (JSON.stringify(iterativo)===JSON.stringify(recursivo)){
        estado="OK"
    }
    console.log("  "+estado.padEnd(6)+nombre.padEnd(28)+" iterativo: "+JSON.stringify(iterativo)+" | recursivo: "+JSON.stringify(recursivo))
}

for (const mascota of registro.mascotas()){
    const historial=registro.obtenerHistorial(mascota)
    console.log("\n"+mascota)
    revisar("tamaño", historial.obtenerTamanio(), historial.tamanioRecursivo())
    revisar("costo total", historial.costoTotal(), historial.costoTotalRecursivo())
    const condicion=atencion=>atencion.motivo.toLowerCase().includes("vacunación")
    revisar("buscar vacunación", historial.buscar(condicion), historial.buscarRecursivo(condicion))
    console.log("  Historial al revés:")
    historial.imprimirAlReves()
}

console.log("\nLista vacía")
const vacia=new ListaEnlazada()
revisar("tamaño", vacia.obtenerTamanio(), vacia.tamanioRecursivo())
revisar("buscar", vacia.buscar(dato=>true), vacia.buscarRecursivo(dato=>true))

console.log("\nLista con 100.000 atenciones")
const grande=new ListaEnlazada()
for (let i=0;i<100000;i++){
    grande.agregarAlFinal({fecha:"01/01",motivo:"Atención "+i,veterinario:"Dra. Ríos",costo:1000})
}
console.log("  tamaño iterativo: "+grande.obtenerTamanio())
console.log("  costo total iterativo: "+grande.costoTotal())
try {
    console.log("  tamaño recursivo: "+grande.tamanioRecursivo())
} catch (error) {
    console.log("  tamaño recursivo: "+error.name+": "+error.message)
}
