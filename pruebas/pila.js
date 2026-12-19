const Pila = require("../src/estructuras/Pila")

const pila = new Pila()

console.log("Pila vacía:", pila.estaVacia())
console.log("Sacar de la pila vacía:", pila.desapilar())

pila.apilar("A")
pila.apilar("B")

console.log("Tope:", pila.verTope())
console.log("Cantidad:", pila.tamanio())
console.log("Primero sale:", pila.desapilar())
console.log("Después sale:", pila.desapilar())
console.log("Tope al terminar:", pila.verTope())
console.log("Cantidad al terminar:", pila.tamanio())
