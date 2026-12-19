const Nodo = require("../src/estructuras/Nodo")
const ListaEnlazada = require("../src/estructuras/ListaEnlazada")
const Cola = require("../src/estructuras/Cola")
const Pila = require("../src/estructuras/Pila")
const RegistroClinico = require("../src/dominio/RegistroClinico")
const Recepcion = require("../src/dominio/Recepcion")
const Editor = require("../src/dominio/Editor")
const catalogo = require("../src/dominio/catalogo")
const manana = require("../src/manana")

let fallas = 0
let pruebas = 0

function revisar(nombre, cumple) {
    pruebas++
    if (cumple) {
        console.log("OK", nombre)
    } else {
        console.log("FALLA", nombre)
        fallas++
    }
}

const nodo = new Nodo("A")
revisar("Nodo sin siguiente", nodo.siguiente === null)
nodo.siguiente = new Nodo("B")
revisar("Conexión de dos nodos", nodo.siguiente.dato === "B")

const lista = new ListaEnlazada()
const a = { motivo: "Control", costo: 40000 }
const b = { motivo: "Vacuna", costo: 85000 }
function esControl(atencion) {
    return atencion.motivo === "Control"
}

revisar("Lista vacía", lista.estaVacia() && lista.eliminar(esControl) === null)
revisar("Recursión sin nodos", lista.tamanioRecursivo() === 0 && lista.costoTotalRecursivo() === 0 && lista.buscarRecursivo(esControl) === null)
lista.agregarAlInicio(a)
lista.insertarDespuesDe(esControl, b)
revisar("Insertar al final", lista.cola.dato === b && lista.obtenerTamanio() === 2)
revisar("Costo y tamaño recursivos", lista.costoTotalRecursivo() === 125000 && lista.tamanioRecursivo() === 2)
revisar("Buscar control", lista.buscar(esControl) === a && lista.buscarRecursivo(esControl) === a)
lista.eliminar(esControl)
revisar("Eliminar cabeza", lista.cabeza.dato === b && lista.buscarRecursivo(esControl) === null)

const cola = new Cola()
revisar("Cola vacía", cola.desencolar() === null && cola.verFrente() === null)
cola.encolar(a)
cola.encolar(b)
revisar("Primero sale A", cola.desencolar() === a && cola.verFrente() === b)
cola.desencolar()
revisar("Último turno retirado", cola.frente === null && cola.final === null && cola.tamanio() === 0)

const pila = new Pila()
revisar("Pila vacía", pila.desapilar() === null && pila.verTope() === null)
pila.apilar(a)
pila.apilar(b)
revisar("Primero sale B", pila.desapilar() === b && pila.verTope() === a && pila.tamanio() === 1)

const registro = new RegistroClinico()
const editor = new Editor(registro)
revisar("Sin historial", editor.eliminar("Lola", esControl) === null)
revisar("Sin acciones", editor.deshacer() === null && editor.rehacer() === null)
editor.agregar("Lola", a)
editor.agregar("Lola", b)
editor.agregar("Toby", b)
const lola = registro.historiales.Lola
revisar("Historiales separados", lola.obtenerTamanio() === 2 && registro.historiales.Toby.obtenerTamanio() === 1)
editor.eliminar("Lola", esControl)
editor.deshacer()
revisar("Recuperar la posición", lola.cabeza.dato === a && lola.cola.dato === b)
editor.rehacer()
revisar("Rehacer la eliminación", lola.cabeza.dato === b && lola.obtenerTamanio() === 1)
editor.deshacer()
editor.agregar("Lola", a)
revisar("Cambio nuevo después de deshacer", editor.rehacer() === null && lola.obtenerTamanio() === 3)

registro.registrarAtencion("constructor", b)
revisar("Nombre que coincide con una propiedad de JavaScript", registro.historiales["constructor"].cabeza.dato === b)

const recepcion = new Recepcion()
revisar("Sala vacía", recepcion.llamarSiguiente() === null)
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" })
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" })
revisar("Prioridad", recepcion.llamarSiguiente().mascota === "Luna")

const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] }
revisar("Categoría vacía", catalogo.contarServicios(vacia) === 0 && catalogo.precioPaquete(vacia) === 0 && catalogo.profundidad(vacia) === 1)
revisar("Catálogo original", catalogo.contarServicios(catalogo) === 9 && catalogo.profundidad(catalogo) === 3)
revisar("Servicio inexistente", catalogo.buscarServicio(catalogo, "Peluquería") === null && catalogo.rutaDeServicio(catalogo, "Peluquería") === null)
const ruta = catalogo.rutaDeServicio(catalogo, "Gata")
revisar("Ruta de Gata", ruta !== null && ruta.join("/") === "Patitas/Cirugías/Esterilización/Gata")
revisar("Descuento único", catalogo.precioPaquete(catalogo.subcategorias[1]) === 702000)
revisar("Precios entre 80000 y 150000", catalogo.serviciosEnRango(catalogo, 80000, 150000).length === 5)

const resultado = manana.simularManana()
const orden = ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]
const esperas = [0, 10, 15, 0, 75, 80, 80]
revisar("Siete atenciones", resultado.reporte.length === 7)
for (let i = 0; i < orden.length; i++) {
    const historial = resultado.historiales[orden[i]]
    const atencion = resultado.reporte[i]
    revisar("Turno e historial de " + orden[i], historial && historial.obtenerTamanio() === 1 &&
        historial.cabeza.dato === atencion && atencion.mascota === orden[i] && atencion.espera === esperas[i])
}
revisar("Promedios de la mañana", resultado.promedioUrgencias === 25 / 3 && resultado.promedioGenerales === 235 / 4)

console.log("Pruebas:", pruebas, "| Fallas:", fallas)
if (fallas > 0) {
    process.exitCode = 1
}
