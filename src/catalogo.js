const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
}

function contarServicios(categoria) {
    // primero cuento los servicios propios de esta categoría
    let total = categoria.servicios.length

    // sumo los servicios que tiene cada subcategoría
    for (const subcategoria of categoria.subcategorias) {
        total = total + contarServicios(subcategoria)
    }

    return total
}

function listarCatalogo(categoria, nivel = 0) {
    // dejo dos espacios por cada nivel de la categoría
    const sangria = "  ".repeat(nivel)
    console.log(sangria + categoria.nombre)

    for (const servicio of categoria.servicios) {
        console.log(sangria + "  " + servicio.nombre + " - $" + servicio.precio)
    }

    // bajo un nivel para mostrar cada subcategoría con sus servicios
    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1)
    }
}

function profundidad(categoria) {
    let mayor = 0

    // guardo la cantidad de niveles del camino más largo
    for (const subcategoria of categoria.subcategorias) {
        const niveles = profundidad(subcategoria)

        if (niveles > mayor) {
            mayor = niveles
        }
    }

    // sumo el nivel de la categoría actual
    return mayor + 1
}

module.exports = catalogo
module.exports.contarServicios = contarServicios
module.exports.listarCatalogo = listarCatalogo
module.exports.profundidad = profundidad
