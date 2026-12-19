const RegistroClinico=require("./dominio/RegistroClinico")
const {atenciones}=require("./dominio/datos")

const registro=new RegistroClinico()
for (const atencion of atenciones){
    registro.registrarAtencion(atencion.mascota,{fecha:atencion.fecha,motivo:atencion.motivo,veterinario:atencion.veterinario,costo:atencion.costo})
}

const pesos=(valor)=>"$"+valor.toLocaleString("es-CO")

console.log("=".repeat(50))
console.log("  PATITAS · HISTORIALES CLÍNICOS v0.1")
console.log("=".repeat(50))

for (const mascota of registro.mascotas()){
    const historial=registro.obtenerHistorial(mascota)
    console.log("\n"+mascota.toUpperCase())
    historial.recorrer(atencion=>{
        console.log("  "+atencion.fecha+" | "+atencion.motivo.padEnd(22)+" | "+atencion.veterinario.padEnd(10)+" | "+pesos(atencion.costo))
    })
    console.log("  Atenciones: "+historial.obtenerTamanio())
    console.log("  Costo total: "+pesos(historial.costoTotal()))
    const vacuna=historial.buscar(atencion=>atencion.motivo.toLowerCase().includes("vacunación"))
    if (vacuna===null){
        console.log("  Última vacunación: sin registro")
    } else {
        console.log("  Última vacunación: "+vacuna.fecha)
    }
}
console.log("")
