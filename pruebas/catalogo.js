const catalogo = require("../src/dominio/catalogo")

// prueba 1 cuento todos los servicios de Patitas
console.log("------------------- Prueba 1 -------------------------")

console.log("Total de servicios:", catalogo.contarServicios(catalogo))

// prueba 2 cuento los servicios de cada categoría
console.log("------------------- Prueba 2 -------------------------")

const consultas = catalogo.subcategorias[0]
const cirugias = catalogo.subcategorias[1]
const vacunas = catalogo.subcategorias[2]

console.log("Consultas:", catalogo.contarServicios(consultas))
console.log("Cirugías:", catalogo.contarServicios(cirugias))
console.log("Vacunas:", catalogo.contarServicios(vacunas))

// prueba 3 muestro el catálogo con los precios
console.log("------------------- Prueba 3 -------------------------")

catalogo.listarCatalogo(catalogo, 0)

// prueba 4 reviso cuántos niveles tiene el catálogo y cada categoría
console.log("------------------- Prueba 4 -------------------------")

console.log("Patitas:", catalogo.profundidad(catalogo))
console.log("Consultas:", catalogo.profundidad(consultas))
console.log("Cirugías:", catalogo.profundidad(cirugias))
console.log("Vacunas:", catalogo.profundidad(vacunas))

// prueba 5 agrego Oftalmología dentro de Especializada y vuelvo a probar las tres funciones
console.log("------------------- Prueba 5 -------------------------")

const especializada = consultas.subcategorias[0]

const oftalmologia = {
    nombre: "Oftalmología",
    servicios: [
        { nombre: "Consulta de oftalmología", precio: 120000 }
    ],
    subcategorias: []
}

especializada.subcategorias.push(oftalmologia)

console.log("Total de servicios:", catalogo.contarServicios(catalogo))
console.log("Niveles de Patitas:", catalogo.profundidad(catalogo))
catalogo.listarCatalogo(catalogo, 0)
