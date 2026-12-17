const Cola = require("./Cola")

class Recepcion {
    constructor() {
        this.urgencias = new Cola()
        this.generales = new Cola()
    }

    registrarLlegada(turno) {
        // guardo el turno en la fila que le corresponde
        if (turno.tipo === "Urgencia") {
            this.urgencias.encolar(turno)
        } else if (turno.tipo === "General") {
            this.generales.encolar(turno)
        }
    }

    llamarSiguiente() {
        // primero reviso si hay urgencias esperando
        if (this.urgencias.estaVacia() === false) {
            return this.urgencias.desencolar()
        }

        // si tampoco hay turnos generales, desencolar devuelve null
        return this.generales.desencolar()
    }
}

module.exports = Recepcion
