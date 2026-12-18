const Recepcion = require("./Recepcion")
const Editor = require("./Editor")

const recepcion = new Recepcion()
const editor = new Editor()
const reporte = []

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
let atencionActual = null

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

    // al terminar la consulta guardo la atención en el historial de la mascota
    if (atencionActual !== null && minutoActual === consultorioLibre) {
        let historialElegido = atencionActual.mascota

        // simulo que guardé la consulta de Luna en el historial de Toby
        if (atencionActual.mascota === "Luna") {
            historialElegido = "Toby"
        }

        editor.agregar(historialElegido, atencionActual)

        if (historialElegido !== atencionActual.mascota) {
            console.log("Error: guardé la atención de", atencionActual.mascota, "en el historial de", historialElegido)
            editor.deshacer()
            editor.agregar(atencionActual.mascota, atencionActual)
            console.log("Deshice el registro y guardé la atención en el historial de", atencionActual.mascota)
        }

        reporte.push(atencionActual)
        atencionActual = null
        atendidos++
    }

    // si el consultorio está libre, llamo al siguiente
    if (minutoActual >= consultorioLibre && atendidos < turnos.length) {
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

            consultorioLibre = minutoActual + duracionAtencion
            atencionActual = {
                mascota: turno.mascota,
                motivo: turno.motivo,
                tipo: turno.tipo,
                horaLlegada: mostrarHora(turno.horaLlegada),
                horaInicio: mostrarHora(minutoActual),
                horaFin: mostrarHora(consultorioLibre),
                espera: espera
            }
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

console.log("---------------- Reporte de la mañana ----------------")
for (let i = 0; i < reporte.length; i++) {
    const atencion = reporte[i]
    console.log(i + 1, atencion.mascota, "| Llegada:", atencion.horaLlegada,
        "| Inicio:", atencion.horaInicio, "| Fin:", atencion.horaFin, "| Espera:", atencion.espera, "min")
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

console.log("---------------- Historiales clínicos ----------------")
const historiales = editor.registro.historiales

function mostrarAtencion(atencion) {
    console.log(atencion.motivo, "|", atencion.tipo, "|", atencion.horaInicio, "-", atencion.horaFin)
}

for (const mascota in historiales) {
    console.log("Historial de", mascota)
    historiales[mascota].recorrer(mostrarAtencion)
}

// al terminar la mañana intento llamar una vez más
recepcion.llamarSiguiente()
