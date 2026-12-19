const RegistroClinico = require("./dominio/RegistroClinico")

const registro1 = new RegistroClinico()


// ATENCIONES DE LOLA (GATA)

// Primera atención de Lola
const atencion1 = {
    mascota: "Lola (gata)",
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
};

// Segunda atención de Lola
const atencion2 = {
    mascota: "Lola (gata)",
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
};

// Tercera atención de Lola
const atencion3 = {
    mascota: "Lola (gata)",
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
};

registro1.registrarAtencion("Lola", atencion1);
registro1.registrarAtencion("Lola", atencion2);
registro1.registrarAtencion("Lola", atencion3);


// ATENCIONES DE TOBY (PERRO)

// Primera atención de Toby
const atencion4 = {
    mascota: "Toby (perro)",
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
};

// Segunda atención de Toby
const atencion5 = {
    mascota: "Toby (perro)",
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
};

// Tercera atención de Toby
const atencion6 = {
    mascota: "Toby (perro)",
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
};

registro1.registrarAtencion("Toby", atencion4);
registro1.registrarAtencion("Toby", atencion5);
registro1.registrarAtencion("Toby", atencion6);


// MÍA (GATA)

// Primera atención de Mía
const atencion7 = {
    mascota: "Mia (gata)",
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
};

// Segunda atención de Mía
const atencion8 = {
    mascota: "Mia (gata)",
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
};

registro1.registrarAtencion("Mia", atencion7);
registro1.registrarAtencion("Mia", atencion8);

module.exports = registro1
