const Cola=require("../src/estructuras/Cola")

const sala=new Cola()
sala.encolar({mascota:"Lola",tutor:"Ana",horaLlegada:"8:00",motivo:"Control"})
sala.encolar({mascota:"Toby",tutor:"Carlos",horaLlegada:"8:10",motivo:"Vacuna"})
sala.encolar({mascota:"Mía",tutor:"Laura",horaLlegada:"8:15",motivo:"Revisión"})
sala.encolar({mascota:"Max",tutor:"Pedro",horaLlegada:"8:30",motivo:"Piel"})
sala.encolar({mascota:"Luna",tutor:"Sofía",horaLlegada:"8:45",motivo:"Uñas"})

console.log("En espera: "+sala.tamanio()+" | sigue: "+sala.verFrente().mascota)

const orden=[]
while (!sala.estaVacia()){
    orden.push(sala.desencolar().mascota)
}
let estado="FALLA"
if (JSON.stringify(orden)===JSON.stringify(["Lola","Toby","Mía","Max","Luna"])){
    estado="OK"
}
console.log(estado+" orden de atención: "+orden.join(", "))

const vacia=sala.desencolar()
let estadoVacia="FALLA"
if (vacia===null && sala.frente===null && sala.final===null && sala.tamanio()===0){
    estadoVacia="OK"
}
console.log(estadoVacia+" desencolar con la cola vacía devuelve "+vacia+" y la cola queda en 0")

console.log("\nComparación con 100.000 turnos")
const n=100000

console.time("  Cola con nodos")
const colaNodos=new Cola()
for (let i=0;i<n;i++){
    colaNodos.encolar({turno:i})
}
while (!colaNodos.estaVacia()){
    colaNodos.desencolar()
}
console.timeEnd("  Cola con nodos")

console.time("  Arreglo con push y shift")
const arreglo=[]
for (let i=0;i<n;i++){
    arreglo.push({turno:i})
}
while (arreglo.length>0){
    arreglo.shift()
}
console.timeEnd("  Arreglo con push y shift")
