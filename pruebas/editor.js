const Editor = require("../src/dominio/Editor")

const editor = new Editor()
const atencionA = { id: "A", motivo: "Vacunación" }
const atencionB = { id: "B", motivo: "Control de peso" }
const atencionC = { id: "C", motivo: "Limpieza dental" }

// leo la pila desde el tope sin sacar las acciones
function mostrarPila(pila) {
    const acciones = []
    let actual = pila.tope
    while (actual !== null) {
        const accion = actual.dato
        acciones.push(accion.tipo + " " + accion.atencion.id)
        actual = actual.siguiente
    }
    return acciones.join(", ")
}

function revisar(paso, esperado, deshacer, rehacer) {
    const historial = []
    editor.registro.historiales["Lola"].recorrer(function (atencion) {
        historial.push(atencion.id)
    })

    const resultado = historial.join(", ")
    const pilaDeshacer = mostrarPila(editor.pilaDeshacer)
    const pilaRehacer = mostrarPila(editor.pilaRehacer)

    console.log(paso)
    console.log("Historial:", resultado)
    console.log("Deshacer:", pilaDeshacer)
    console.log("Rehacer:", pilaRehacer)

    if (resultado !== esperado || pilaDeshacer !== deshacer || pilaRehacer !== rehacer) {
        throw new Error("Revisar el paso " + paso)
    }
}

editor.agregar("Lola", atencionA)
revisar("1. Agregar A", "A", "agregar A", "")

editor.agregar("Lola", atencionB)
revisar("2. Agregar B", "A, B", "agregar B, agregar A", "")

editor.eliminar("Lola", function (atencion) {
    return atencion.id === "A"
})
revisar("3. Eliminar A", "B", "eliminar A, agregar B, agregar A", "")

editor.deshacer()
revisar("4. Deshacer", "A, B", "agregar B, agregar A", "eliminar A")

editor.deshacer()
revisar("5. Deshacer", "A", "agregar A", "agregar B, eliminar A")

editor.rehacer()
revisar("6. Rehacer", "A, B", "agregar B, agregar A", "eliminar A")

editor.agregar("Lola", atencionC)
revisar("7. Agregar C", "A, B, C", "agregar C, agregar B, agregar A", "")

const ultimaAccion = editor.rehacer()
revisar("8. Rehacer", "A, B, C", "agregar C, agregar B, agregar A", "")
console.log("Última acción:", ultimaAccion)
