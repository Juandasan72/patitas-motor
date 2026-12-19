const ListaEnlazada = require("../src/estructuras/ListaEnlazada")
const registro = require("../src/historiales")

function vacuna(atencion) {
    return atencion.motivo === "Vacunación anual"
}

function probarHistorial(nombre, lista) {
    console.log("-------------------", nombre, "-------------------")

    let cantidad = 0
    let costo = 0
    lista.recorrer(function (atencion) {
        cantidad++
        costo = costo + atencion.costo
    })

    console.log("Cantidad con ciclo:", cantidad)
    console.log("Cantidad con recursión:", lista.tamanioRecursivo())
    console.log("Costo con ciclo:", costo)
    console.log("Costo con recursión:", lista.costoTotalRecursivo())

    const vacunaIterativa = lista.buscar(vacuna)
    const vacunaRecursiva = lista.buscarRecursivo(vacuna)
    console.log("Vacunación anual:", vacunaRecursiva)
    console.log("¿Encontré la misma atención?", vacunaIterativa === vacunaRecursiva)

    // solo para comparar, recorro el arreglo desde la última posición
    console.log("Orden inverso con ciclo")
    const atenciones = lista.aArreglo()
    for (let i = atenciones.length - 1; i >= 0; i--) {
        console.log(atenciones[i])
    }

    console.log("Orden inverso con recursión")
    lista.imprimirAlReves()
}

probarHistorial("Lola", registro.historiales["Lola"])
probarHistorial("Toby", registro.historiales["Toby"])
probarHistorial("Mía", registro.historiales["Mia"])
probarHistorial("Lista vacía", new ListaEnlazada())

console.log("------------------- 100000 atenciones -------------------")
const listaGrande = new ListaEnlazada()

for (let i = 1; i <= 100000; i++) {
    listaGrande.agregarAlFinal({ numero: i, costo: 1000 })
}

console.log("Cantidad guardada:", listaGrande.obtenerTamanio())

// intento contar los nodos y muestro el error si se llena la pila
try {
    console.log("Cantidad con recursión:", listaGrande.tamanioRecursivo())
} catch (error) {
    if (error instanceof RangeError) {
        console.log(error.toString())
    } else {
        throw error
    }
}

let total = 0
listaGrande.recorrer(function () {
    total++
})
console.log("Cantidad con ciclo:", total)
