const Nodo = require("./Nodo")

class Cola {
    constructor() {
        this.frente = null
        this.final = null
        this.cantidad = 0
    }

    encolar(dato) {
        //creo un nuevo nodo con el dato que me ingresen como argumento 
        const nuevoNodo = new Nodo(dato)

        //comparo si this.frente es igual a null (vacio), si es asi ingreso el nodo como frente y como final
        if (this.frente === null) {
            this.frente = nuevoNodo
            this.final = nuevoNodo
        }
        //si el nodo ya existe entonces se agrega al final, y el nodo que estaba a lo ultimo apunta al nuevo nodo y el final pasa a ser el nuevo nodo
        else {
            this.final.siguiente = nuevoNodo
            this.final = nuevoNodo
        }
        this.cantidad++
    }

    desencolar() {
        //si this.frente es igual a null (vacio) entonces retorna null porque esta vacio 
        if (this.frente === null) {
            return null
        }
        // guardamos el valor del dato que estamos eliminando (o sea el primero)
        const datoEliminado = this.frente.dato
        
        //hacemos que el nodo que estaba despues de al frente sea la cabeza, ya tiene referencia al siguiente nodo, y reducimos el tamaño total de los nodos en 1
        this.frente = this.frente.siguiente
        this.cantidad--

        //si la cantidad de la cola es 0 (o sea sin elementos), el frente seria null porque apunta a la siguiente referencia que es null, y el final tambien seria null porque no hay elementos, y la cantidad de elementos seria 0
        if (this.cantidad === 0) {
           //this.frente = null
            this.final = null
            //this.cantidad = 0
        }
        return datoEliminado
    }

    verFrente() {
         if(this.frente === null){
            return null
        }
        return this.frente.dato
    }

    estaVacia() {
        return this.frente === null
    }

    tamanio() {
        return this.cantidad
    }
}

module.exports = Cola


  


