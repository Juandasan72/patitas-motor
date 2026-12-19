const catalogo = require("./src/dominio/catalogo")
const manana = require("./src/manana")

console.log("Patitas v1.0")
console.log("\n1. Catálogo de servicios")
catalogo.listarCatalogo(catalogo, 0)
console.log("Servicios:", catalogo.contarServicios(catalogo))
console.log("Niveles:", catalogo.profundidad(catalogo))

const resultado = manana.simularManana()
manana.mostrarResultados(resultado)

console.log("\n5. Búsqueda y precio del paquete")
const servicio = catalogo.buscarServicio(catalogo, "Gata")
const ruta = catalogo.rutaDeServicio(catalogo, "Gata")
console.log("Ruta:", ruta.join(" > "))
console.log("Precio del servicio: $" + servicio.precio)

for (const categoria of catalogo.subcategorias) {
    if (categoria.nombre === "Cirugías") {
        console.log("Paquete de Cirugías con 10 % de descuento: $" + catalogo.precioPaquete(categoria))
    }
}
