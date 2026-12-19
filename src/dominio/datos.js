const atenciones=[
    {mascota:"Lola",fecha:"02/02",motivo:"Vacunación anual",veterinario:"Dra. Ríos",costo:85000},
    {mascota:"Lola",fecha:"15/03",motivo:"Control de peso",veterinario:"Dr. Gómez",costo:40000},
    {mascota:"Lola",fecha:"20/05",motivo:"Limpieza dental",veterinario:"Dra. Ríos",costo:150000},
    {mascota:"Toby",fecha:"10/01",motivo:"Consulta por cojera",veterinario:"Dr. Gómez",costo:60000},
    {mascota:"Toby",fecha:"12/01",motivo:"Radiografía de pata",veterinario:"Dr. Gómez",costo:120000},
    {mascota:"Toby",fecha:"05/04",motivo:"Vacunación anual",veterinario:"Dra. Ríos",costo:85000},
    {mascota:"Mía",fecha:"18/02",motivo:"Esterilización",veterinario:"Dra. Ríos",costo:280000},
    {mascota:"Mía",fecha:"25/02",motivo:"Control posquirúrgico",veterinario:"Dra. Ríos",costo:0}
]

const turnosSabado=[
    {mascota:"Toby",tipo:"general",llegada:"8:00",motivo:"Control de vacunas"},
    {mascota:"Max",tipo:"general",llegada:"8:05",motivo:"Revisión de piel"},
    {mascota:"Luna",tipo:"urgencia",llegada:"8:10",motivo:"Intoxicación"},
    {mascota:"Simón",tipo:"general",llegada:"8:20",motivo:"Corte de uñas"},
    {mascota:"Kira",tipo:"urgencia",llegada:"8:25",motivo:"Herida en pata"},
    {mascota:"Nala",tipo:"general",llegada:"8:40",motivo:"Desparasitación"},
    {mascota:"Rocky",tipo:"urgencia",llegada:"9:00",motivo:"Dificultad para respirar"}
]

module.exports={atenciones,turnosSabado}
