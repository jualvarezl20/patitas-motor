const {catalogo,contarServicios,listarCatalogo,profundidad,buscarServicio,rutaDeServicio,precioPaquete}=require("./src/dominio/catalogo")
const RegistroClinico=require("./src/dominio/RegistroClinico")
const Editor=require("./src/dominio/Editor")

function titulo(texto){
    console.log("\n"+"=".repeat(56))
    console.log("  "+texto)
    console.log("=".repeat(56))
}

titulo("1. CATÁLOGO DE SERVICIOS")
listarCatalogo(catalogo, 0)
console.log("\n  Servicios: "+contarServicios(catalogo)+" | Niveles: "+profundidad(catalogo))

titulo("2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS")
require("./src/simulacion")

titulo("3. CORRECCIÓN CON DESHACER Y REHACER")
const registro=new RegistroClinico()
const editor=new Editor(registro)
editor.agregar("Lola",{fecha:"02/06",motivo:"Vacunación anual",veterinario:"Dra. Ríos",costo:85000})
editor.agregar("Lola",{fecha:"03/06",motivo:"Baño medicado",veterinario:"Dr. Gómez",costo:50000})
function mostrarLola(texto){
    const motivos=[]
    registro.obtenerHistorial("Lola").recorrer(atencion=>motivos.push(atencion.motivo))
    console.log("  "+texto.padEnd(34)+"["+motivos.join(", ")+"]")
}
mostrarLola("Agrego dos atenciones a Lola:")
editor.deshacer()
mostrarLola("Deshacer (el baño era de otra):")
editor.rehacer()
mostrarLola("Rehacer:")
editor.deshacer()
mostrarLola("Deshacer otra vez:")

titulo("4. HISTORIALES FINALES")
require("./src/reporte")

titulo("5. BÚSQUEDA DE UN SERVICIO")
const servicio=buscarServicio(catalogo, "Gata")
console.log("  Servicio: "+servicio.nombre+" | precio: $"+servicio.precio.toLocaleString("es-CO"))
console.log("  Ruta: "+rutaDeServicio(catalogo, "Gata").join(" > "))
const cirugias=catalogo.subcategorias[1]
console.log("  Paquete completo de "+cirugias.nombre+": $"+precioPaquete(cirugias).toLocaleString("es-CO")+" (10 % de descuento)")
console.log("  Buscar Peluquería: "+rutaDeServicio(catalogo, "Peluquería"))
console.log("")
