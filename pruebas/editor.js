const RegistroClinico=require("../src/dominio/RegistroClinico")
const Editor=require("../src/dominio/Editor")

const registro=new RegistroClinico()
const editor=new Editor(registro)

const A={fecha:"01/06",motivo:"A",veterinario:"Dra. Ríos",costo:10000}
const B={fecha:"02/06",motivo:"B",veterinario:"Dra. Ríos",costo:20000}
const C={fecha:"03/06",motivo:"C",veterinario:"Dra. Ríos",costo:30000}

function nombres(arreglo){
    const lista=[]
    for (const elemento of arreglo){
        if (elemento.atencion!==undefined){
            lista.push(elemento.tipo+" "+elemento.atencion.motivo)
        } else {
            lista.push(elemento.motivo)
        }
    }
    return "["+lista.join(", ")+"]"
}

function paso(numero, descripcion, esperado){
    const historial=nombres(registro.obtenerHistorial("Toby").aArreglo())
    let estado="FALLA"
    if (historial===esperado){
        estado="OK"
    }
    console.log(estado.padEnd(6)+numero+". "+descripcion.padEnd(12)+" historial: "+historial.padEnd(10)+" deshacer: "+nombres(editor.pilaDeshacer.aArreglo()).padEnd(36)+" rehacer: "+nombres(editor.pilaRehacer.aArreglo()))
}

console.log("Deshacer y rehacer con vacías: "+editor.deshacer()+" / "+editor.rehacer())

editor.agregar("Toby", A)
paso(1, "agregar A", "[A]")
editor.agregar("Toby", B)
paso(2, "agregar B", "[A, B]")
editor.eliminar("Toby", dato=>dato.motivo==="A")
paso(3, "eliminar A", "[B]")
editor.deshacer()
paso(4, "deshacer", "[A, B]")
editor.deshacer()
paso(5, "deshacer", "[A]")
editor.rehacer()
paso(6, "rehacer", "[A, B]")
editor.agregar("Toby", C)
paso(7, "agregar C", "[A, B, C]")
const rehizo=editor.rehacer()
paso(8, "rehacer", "[A, B, C]")
console.log("El último rehacer hizo algo: "+rehizo)
