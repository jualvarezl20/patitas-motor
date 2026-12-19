const {catalogo,contarServicios,listarCatalogo,profundidad,buscarServicio,rutaDeServicio,precioPaquete,serviciosEnRango}=require("../src/dominio/catalogo")

function revisar(nombre, obtenido, esperado){
    let estado="FALLA"
    if (JSON.stringify(obtenido)===JSON.stringify(esperado)){
        estado="OK"
    }
    console.log("  "+estado.padEnd(6)+nombre+" -> "+JSON.stringify(obtenido))
}

console.log("Catálogo de servicios")
listarCatalogo(catalogo, 0)

console.log("\nFunciones recursivas")
revisar("contarServicios(catalogo)", contarServicios(catalogo), 9)
revisar("contarServicios(Cirugías)", contarServicios(catalogo.subcategorias[1]), 3)
revisar("profundidad(catalogo)", profundidad(catalogo), 3)

console.log("\nBúsquedas y paquetes")
revisar("buscarServicio Consulta general", buscarServicio(catalogo, "Consulta general"), {nombre:"Consulta general",precio:60000})
revisar("buscarServicio Gata", buscarServicio(catalogo, "Gata"), {nombre:"Gata",precio:280000})
revisar("buscarServicio Peluquería", buscarServicio(catalogo, "Peluquería"), null)
revisar("rutaDeServicio Consulta general", rutaDeServicio(catalogo, "Consulta general"), ["Patitas","Consultas","Consulta general"])
revisar("rutaDeServicio Gata", rutaDeServicio(catalogo, "Gata"), ["Patitas","Cirugías","Esterilización","Gata"])
revisar("rutaDeServicio Peluquería", rutaDeServicio(catalogo, "Peluquería"), null)
revisar("precioPaquete Cirugías", precioPaquete(catalogo.subcategorias[1]), 702000)
revisar("precioPaquete Vacunas", precioPaquete(catalogo.subcategorias[2]), 117000)
revisar("precioPaquete categoría vacía", precioPaquete({nombre:"Vacía",servicios:[],subcategorias:[]}), 0)
const enRango=serviciosEnRango(catalogo, 80000, 150000)
const nombresEnRango=[]
for (const servicio of enRango){
    nombresEnRango.push(servicio.nombre)
}
revisar("serviciosEnRango 80.000 a 150.000", nombresEnRango, ["Consulta a domicilio","Dermatología","Cardiología","Con anestesia","Triple felina"])
revisar("serviciosEnRango sin resultados", serviciosEnRango(catalogo, 1, 100), [])

console.log("\nAgrego Oftalmología dentro de Especializada")
catalogo.subcategorias[0].subcategorias[0].subcategorias.push({nombre:"Oftalmología",servicios:[{nombre:"Examen de ojos",precio:95000}],subcategorias:[]})
revisar("contarServicios(catalogo)", contarServicios(catalogo), 10)
revisar("profundidad(catalogo)", profundidad(catalogo), 4)
listarCatalogo(catalogo.subcategorias[0], 0)
