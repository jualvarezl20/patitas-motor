const Recepcion=require("./Recepcion")
const {turnosSabado}=require("./datos")

const DURACION=20

function aMinutos(hora){
    const partes=hora.split(":")
    return Number(partes[0])*60+Number(partes[1])
}

function aHora(minutos){
    const horas=Math.floor(minutos/60)
    const resto=minutos%60
    return horas+":"+String(resto).padStart(2,"0")
}

const recepcion=new Recepcion()
const atendidos=[]
let siguienteLlegada=0
let reloj=aMinutos(turnosSabado[0].llegada)

while (siguienteLlegada<turnosSabado.length || recepcion.hayEspera()){
    if (!recepcion.hayEspera() && aMinutos(turnosSabado[siguienteLlegada].llegada)>reloj){
        reloj=aMinutos(turnosSabado[siguienteLlegada].llegada)
    }
    while (siguienteLlegada<turnosSabado.length && aMinutos(turnosSabado[siguienteLlegada].llegada)<=reloj){
        recepcion.registrarLlegada(turnosSabado[siguienteLlegada])
        siguienteLlegada++
    }
    const turno=recepcion.llamarSiguiente()
    const espera=reloj-aMinutos(turno.llegada)
    atendidos.push({mascota:turno.mascota,tipo:turno.tipo,llegada:turno.llegada,atencion:aHora(reloj),espera:espera})
    reloj+=DURACION
}

console.log("=".repeat(56))
console.log("  PATITAS · MAÑANA DEL SÁBADO")
console.log("=".repeat(56))
console.log("  Mascota".padEnd(12)+"Tipo".padEnd(12)+"Llegada".padEnd(10)+"Atención".padEnd(10)+"Espera")
let esperaUrgencias=0
let cantidadUrgencias=0
let esperaGenerales=0
let cantidadGenerales=0
for (const a of atendidos){
    console.log("  "+a.mascota.padEnd(10)+a.tipo.padEnd(12)+a.llegada.padEnd(10)+a.atencion.padEnd(10)+a.espera+" min")
    if (a.tipo==="urgencia"){
        esperaUrgencias+=a.espera
        cantidadUrgencias++
    } else {
        esperaGenerales+=a.espera
        cantidadGenerales++
    }
}
console.log("\n  Espera promedio urgencias: "+(esperaUrgencias/cantidadUrgencias).toFixed(2)+" min")
console.log("  Espera promedio generales: "+(esperaGenerales/cantidadGenerales).toFixed(2)+" min\n")
