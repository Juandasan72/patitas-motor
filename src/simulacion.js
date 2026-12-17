const Recepcion = require("./Recepcion")

const recepcion = new Recepcion()

// cuento los minutos desde las 8:00 de la mañana
const turnos = [
    { mascota: "Toby", horaLlegada: 0, tipo: "General", motivo: "Control de vacunas" },
    { mascota: "Max", horaLlegada: 5, tipo: "General", motivo: "Revisión de piel" },
    { mascota: "Luna", horaLlegada: 10, tipo: "Urgencia", motivo: "Intoxicación" },
    { mascota: "Simón", horaLlegada: 20, tipo: "General", motivo: "Corte de uñas" },
    { mascota: "Kira", horaLlegada: 25, tipo: "Urgencia", motivo: "Herida en pata" },
    { mascota: "Nala", horaLlegada: 40, tipo: "General", motivo: "Desparasitación" },
    { mascota: "Rocky", horaLlegada: 60, tipo: "Urgencia", motivo: "Dificultad para respirar" }
]

// convierto los minutos que pasaron desde las 8 a la hora del reloj
function mostrarHora(minutos) {
    let hora = 8 + Math.floor(minutos / 60)
    let minutosRestantes = minutos % 60

    if (hora < 10) {
        hora = "0" + hora
    }

    if (minutosRestantes < 10) {
        minutosRestantes = "0" + minutosRestantes
    }

    return hora + ":" + minutosRestantes
}

const duracionAtencion = 20
let minutoActual = 0
let consultorioLibre = 0
let siguienteLlegada = 0
let atendidos = 0

let esperaUrgencias = 0
let esperaGenerales = 0
let cantidadUrgencias = 0
let cantidadGenerales = 0

while (atendidos < turnos.length) {
    // primero registro a todos los que llegan en este minuto
    while (siguienteLlegada < turnos.length && turnos[siguienteLlegada].horaLlegada === minutoActual) {
        recepcion.registrarLlegada(turnos[siguienteLlegada])
        siguienteLlegada++
    }

    // si el consultorio está libre, llamo al siguiente
    if (minutoActual >= consultorioLibre) {
        const turno = recepcion.llamarSiguiente()

        if (turno !== null) {
            const espera = minutoActual - turno.horaLlegada

            // sumo los minutos de espera y cuento las mascotas de cada fila
            if (turno.tipo === "Urgencia") {
                esperaUrgencias = esperaUrgencias + espera
                cantidadUrgencias++
            } else {
                esperaGenerales = esperaGenerales + espera
                cantidadGenerales++
            }

            console.log(turno.mascota, "| Llegada:", mostrarHora(turno.horaLlegada),
                "| Atención:", mostrarHora(minutoActual), "| Espera:", espera, "min")

            consultorioLibre = minutoActual + duracionAtencion
            atendidos++
        }
    }

    // avanzo a la próxima llegada o al final de la atención, lo que ocurra primero
    let siguienteEvento = consultorioLibre

    if (siguienteLlegada < turnos.length) {
        const llegada = turnos[siguienteLlegada].horaLlegada

        if (consultorioLibre <= minutoActual || llegada < consultorioLibre) {
            siguienteEvento = llegada
        }
    }

    minutoActual = siguienteEvento
}

// divido el tiempo de espera de cada fila entre las mascotas atendidas
if (cantidadUrgencias > 0) {
    const promedioUrgencias = esperaUrgencias / cantidadUrgencias
    console.log("Promedio de espera de urgencias:", promedioUrgencias.toFixed(2), "min")
}

if (cantidadGenerales > 0) {
    const promedioGenerales = esperaGenerales / cantidadGenerales
    console.log("Promedio de espera de generales:", promedioGenerales.toFixed(2), "min")
}
