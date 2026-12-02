const Nodo=require("../src/Nodo")

const nodo1 =new Nodo({fecha:"02/02",motivo:"Vacuna",veterinario:"Dr. Ríos",costo:85000})

const nodo2 =new Nodo({fecha:"15/03",motivo:"Control peso",veterinario:"Dr. Gómez",costo:40000})

const nodo3 =new Nodo({fecha:"20/05",motivo:"Limpieza dental",veterinario:"Dr. Ríos",costo:150000})

cabeza=nodo1
cabeza.siguiente=nodo2
nodo2.siguiente=nodo3
nodo3.siguiente=null

let actual=cabeza
total=0
while (actual!==null){
    total+=actual.costo
    actual=actual.siguinte
}

console.log(total)