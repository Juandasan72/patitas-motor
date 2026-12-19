const Recepcion = require("./dominio/Recepcion")
const Editor = require("./dominio/Editor")

function simularManana() {
    const recepcion = new Recepcion()
    const editor = new Editor()
    const reporte = []
    const correcciones = []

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
                correcciones.push("Guardé la consulta de Luna en el historial de Toby por error.")
                editor.deshacer()
                correcciones.push("Deshice el registro. Toby conserva su control de vacunas.")
                editor.agregar(atencionActual.mascota, atencionActual)
                correcciones.push("Registré la consulta en Luna.")

                // pruebo qué pasa si deshago también la corrección
                editor.deshacer()
                correcciones.push("Deshice de más. Atenciones de Luna: " + editor.registro.historiales.Luna.obtenerTamanio())
                editor.rehacer()
                correcciones.push("Rehice la corrección. Atenciones de Luna: " + editor.registro.historiales.Luna.obtenerTamanio())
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

    return {
        reporte: reporte,
        historiales: editor.registro.historiales,
        correcciones: correcciones,
        recepcion: recepcion,
        promedioUrgencias: esperaUrgencias / cantidadUrgencias,
        promedioGenerales: esperaGenerales / cantidadGenerales
    }
}

function mostrarResultados(resultado) {
    console.log("\n2. Recepción del sábado")
    for (const atencion of resultado.reporte) {
        console.log(atencion.mascota, "|", atencion.tipo, "| Llegada:", atencion.horaLlegada,
            "| Inicio:", atencion.horaInicio, "| Fin:", atencion.horaFin, "| Espera:", atencion.espera, "min")
    }
    console.log("Espera promedio de urgencias:", resultado.promedioUrgencias.toFixed(2), "min")
    console.log("Espera promedio de generales:", resultado.promedioGenerales.toFixed(2), "min")
    resultado.recepcion.llamarSiguiente()

    console.log("\n3. Corrección con deshacer y rehacer")
    for (const paso of resultado.correcciones) {
        console.log(paso)
    }

    console.log("\n4. Historiales finales del sábado")
    for (const mascota in resultado.historiales) {
        resultado.historiales[mascota].recorrer(function (atencion) {
            console.log(mascota, "|", atencion.motivo, "|", atencion.horaInicio, "-", atencion.horaFin)
        })
    }
}

module.exports = { simularManana, mostrarResultados }
