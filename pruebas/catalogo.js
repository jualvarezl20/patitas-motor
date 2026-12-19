const {catalogo,contarServicios,listarCatalogo,profundidad}=require("../src/catalogo")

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

console.log("\nAgrego Oftalmología dentro de Especializada")
catalogo.subcategorias[0].subcategorias[0].subcategorias.push({nombre:"Oftalmología",servicios:[{nombre:"Examen de ojos",precio:95000}],subcategorias:[]})
revisar("contarServicios(catalogo)", contarServicios(catalogo), 10)
revisar("profundidad(catalogo)", profundidad(catalogo), 4)
listarCatalogo(catalogo.subcategorias[0], 0)
