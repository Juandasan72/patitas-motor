const RegistroClinico = require("./RegistroClinico")
const Pila = require("../estructuras/Pila")

class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro
        this.pilaDeshacer = new Pila()
        this.pilaRehacer = new Pila()
    }

    guardarAccion(accion) {
        this.pilaDeshacer.apilar(accion)
        // cuando hago un cambio nuevo empiezo con la pila de rehacer vacía
        this.pilaRehacer = new Pila()
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion)
        const lista = this.registro.historiales[mascota]

        // las posiciones empiezan en cero y la atención queda al final
        this.guardarAccion({
            tipo: "agregar",
            mascota: mascota,
            atencion: atencion,
            posicion: lista.obtenerTamanio() - 1
        })
        return atencion
    }

    eliminar(mascota, condicion) {
        const lista = this.registro.historiales[mascota]
        if (!lista) {
            return null
        }

        // cuento cuántas atenciones hay antes de la que voy a eliminar
        let posicion = 0
        const eliminada = lista.eliminar(function (atencion) {
            if (condicion(atencion)) {
                return true
            }
            posicion++
            return false
        })

        if (eliminada === null) {
            return null
        }

        this.guardarAccion({
            tipo: "eliminar",
            mascota: mascota,
            atencion: eliminada,
            posicion: posicion
        })
        return eliminada
    }

    // uso la posición guardada para distinguir incluso dos atenciones iguales
    quitarAtencion(accion) {
        const lista = this.registro.historiales[accion.mascota]
        let posicion = -1
        lista.eliminar(function () {
            posicion++
            return posicion === accion.posicion
        })
    }

    recuperarAtencion(accion) {
        const lista = this.registro.historiales[accion.mascota]

        if (accion.posicion === 0) {
            lista.agregarAlInicio(accion.atencion)
        } else {
            // busco la posición anterior para insertar la atención en su lugar
            let posicion = -1
            lista.insertarDespuesDe(function () {
                posicion++
                return posicion === accion.posicion - 1
            }, accion.atencion)
        }
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar()
        if (accion === null) {
            return null
        }

        if (accion.tipo === "agregar") {
            this.quitarAtencion(accion)
        } else {
            this.recuperarAtencion(accion)
        }

        this.pilaRehacer.apilar(accion)
        return accion
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar()
        if (accion === null) {
            return null
        }

        if (accion.tipo === "agregar") {
            this.recuperarAtencion(accion)
        } else {
            this.quitarAtencion(accion)
        }

        this.pilaDeshacer.apilar(accion)
        return accion
    }
}

module.exports = Editor
