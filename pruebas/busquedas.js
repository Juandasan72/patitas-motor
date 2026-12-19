const catalogo = require("../src/dominio/catalogo")

const consultas = catalogo.subcategorias[0]
const cirugias = catalogo.subcategorias[1]
const esterilizacion = cirugias.subcategorias[0]
const vacia = { nombre: "Sin servicios", servicios: [], subcategorias: [] }

// prueba 1 busco un servicio directo, uno más profundo y uno que no existe
console.log("------------------- Prueba 1 -------------------------")
console.log(catalogo.buscarServicio(catalogo, "Consulta general"))
console.log(catalogo.buscarServicio(catalogo, "Gata"))
console.log("Peluquería:", catalogo.buscarServicio(catalogo, "Peluquería"))

// prueba 2 reviso el camino que seguí para encontrar cada servicio
console.log("------------------- Prueba 2 -------------------------")
console.log(catalogo.rutaDeServicio(catalogo, "Consulta general"))
console.log(catalogo.rutaDeServicio(catalogo, "Gata"))
console.log("Peluquería:", catalogo.rutaDeServicio(catalogo, "Peluquería"))

// prueba 3 reviso el descuento en una categoría y en sus subcategorías
console.log("------------------- Prueba 3 -------------------------")
console.log("Consultas:", catalogo.precioPaquete(consultas))
console.log("Esterilización:", catalogo.precioPaquete(esterilizacion))
console.log("Cirugías:", catalogo.precioPaquete(cirugias))

// prueba 4 incluyo los dos límites y pruebo un rango sin resultados
console.log("------------------- Prueba 4 -------------------------")
console.log("Entre 80000 y 150000:", catalogo.serviciosEnRango(catalogo, 80000, 150000))
console.log("Precio de Consulta general:", catalogo.serviciosEnRango(catalogo, 60000, 60000))
console.log("Precio de Gata:", catalogo.serviciosEnRango(catalogo, 280000, 280000))
console.log("Sin resultados:", catalogo.serviciosEnRango(catalogo, 1, 1000))

// prueba 5 reviso las cuatro funciones con una categoría vacía
console.log("------------------- Prueba 5 -------------------------")
console.log("Servicio:", catalogo.buscarServicio(vacia, "Gata"))
console.log("Ruta:", catalogo.rutaDeServicio(vacia, "Gata"))
console.log("Paquete:", catalogo.precioPaquete(vacia))
console.log("Rango:", catalogo.serviciosEnRango(vacia, 80000, 150000))
