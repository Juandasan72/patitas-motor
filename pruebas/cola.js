const Cola = require("../src/estructuras/Cola")

const cola = new Cola()

// prueba 1 intento sacar un turno cuando la cola está vacía
console.log("------------------- Prueba 1 -------------------------")

console.log("¿Está vacía?", cola.estaVacia())
console.log("Tamaño:", cola.tamanio())
console.log("Turno que sale:", cola.desencolar())

// prueba 2 agrego un turno y lo saco para ver cómo queda la cola
console.log("------------------- Prueba 2 -------------------------")

cola.encolar("Lola")

console.log("Turno que sale:", cola.desencolar())
console.log("Frente:", cola.frente)
console.log("Final:", cola.final)
console.log("Tamaño:", cola.tamanio())

// prueba 3 agrego cinco turnos y reviso si salen en el mismo orden en que llegaron
console.log("------------------- Prueba 3 -------------------------")

const turno1 = {
    mascota: "Lola",
    tutor: "Juan",
    horaLlegada: "08:00",
    motivo: "Vacunación"
}

const turno2 = {
    mascota: "Toby",
    tutor: "Ana",
    horaLlegada: "08:10",
    motivo: "Consulta"
}

const turno3 = {
    mascota: "Mía",
    tutor: "Sara",
    horaLlegada: "08:20",
    motivo: "Control"
}

const turno4 = {
    mascota: "Luna",
    tutor: "Luis",
    horaLlegada: "08:30",
    motivo: "Limpieza dental"
}

const turno5 = {
    mascota: "Max",
    tutor: "Sofía",
    horaLlegada: "08:40",
    motivo: "Revisión de oído"
}

cola.encolar(turno1)
cola.encolar(turno2)
cola.encolar(turno3)
cola.encolar(turno4)
cola.encolar(turno5)

console.log("Primero en la fila:", cola.verFrente().mascota)
console.log("Tamaño:", cola.tamanio())

console.log("Turno que sale:", cola.desencolar().mascota)
console.log("Ahora sigue:", cola.verFrente().mascota)
console.log("Turno que sale:", cola.desencolar().mascota)
console.log("Turno que sale:", cola.desencolar().mascota)
console.log("Turno que sale:", cola.desencolar().mascota)
console.log("Turno que sale:", cola.desencolar().mascota)

console.log("¿Está vacía?", cola.estaVacia())
console.log("Tamaño:", cola.tamanio())

// prueba 4 comparo cuánto me demoro en agregar y sacar 100000 turnos
console.log("------------------- Prueba 4 -------------------------")

const colaTurnos = new Cola()
const arregloTurnos = []
const cantidad = 100000

// uso el mismo turno en las dos pruebas para medir solo las operaciones
console.time("Cola - encolar")
for (let i = 0; i < cantidad; i++) {
    colaTurnos.encolar(turno1)
}
console.timeEnd("Cola - encolar")

console.time("Arreglo - push")
for (let i = 0; i < cantidad; i++) {
    arregloTurnos.push(turno1)
}
console.timeEnd("Arreglo - push")

console.log("Turnos en la cola:", colaTurnos.tamanio())
console.log("Turnos en el arreglo:", arregloTurnos.length)

console.time("Cola - desencolar")
for (let i = 0; i < cantidad; i++) {
    colaTurnos.desencolar()
}
console.timeEnd("Cola - desencolar")

console.time("Arreglo - shift")
for (let i = 0; i < cantidad; i++) {
    arregloTurnos.shift()
}
console.timeEnd("Arreglo - shift")

console.log("Turnos que quedan en la cola:", colaTurnos.tamanio())
console.log("Turnos que quedan en el arreglo:", arregloTurnos.length)
