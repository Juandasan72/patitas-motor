const ListaEnlazada = require("../estructuras/ListaEnlazada")

class RegistroClinico {
    constructor() {
        // cada nombre va a tener su propia lista de atenciones
        this.historiales = Object.create(null)
    }

    registrarAtencion(mascota, atencion) {
        if (this.historiales[mascota] === undefined) {
            this.historiales[mascota] = new ListaEnlazada()
        }

        this.historiales[mascota].agregarAlFinal(atencion)
    }
}

module.exports = RegistroClinico
