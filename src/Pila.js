const Nodo = require("./Nodo")

class Pila {
    constructor() {
        this.tope = null
        this.cantidad = 0
    }

    apilar(dato) {
        // el nuevo nodo queda arriba y apunta al que estaba antes
        const nuevoNodo = new Nodo(dato)
        nuevoNodo.siguiente = this.tope
        this.tope = nuevoNodo
        this.cantidad++
    }

    desapilar() {
        if (this.estaVacia()) {
            return null
        }

        const dato = this.tope.dato
        this.tope = this.tope.siguiente
        this.cantidad--
        return dato
    }

    verTope() {
        if (this.estaVacia()) {
            return null
        }
        return this.tope.dato
    }

    estaVacia() {
        return this.tope === null
    }

    tamanio() {
        return this.cantidad
    }
}

module.exports = Pila
