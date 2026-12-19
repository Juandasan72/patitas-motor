const Recepcion = require("../src/dominio/Recepcion")

const recepcion = new Recepcion()

// pruebo la sala antes de que llegue la primera mascota
console.log("Sala vacía:", recepcion.llamarSiguiente())

recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" })
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" })
recepcion.registrarLlegada({ mascota: "Max", tipo: "General" })
recepcion.registrarLlegada({ mascota: "Kira", tipo: "Urgencia" })

// deben salir Luna y Kira primero, después Toby y Max
console.log("Primera urgencia:", recepcion.llamarSiguiente().mascota)
console.log("Segunda urgencia:", recepcion.llamarSiguiente().mascota)
console.log("Primera consulta general:", recepcion.llamarSiguiente().mascota)
console.log("Segunda consulta general:", recepcion.llamarSiguiente().mascota)
console.log("Sala vacía al terminar:", recepcion.llamarSiguiente())
