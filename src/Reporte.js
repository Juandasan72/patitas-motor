const registro1 = require("./historiales")

//mostrar el historial

function mostrarAtencion (atencion){
    console.log(atencion)
}


let precio = 0;
function totalCosto (atencion){
    precio = precio + (atencion.costo)
}

//LOLA
console.log("---------- lola atenciones ---------")
registro1.historiales["Lola"].recorrer(mostrarAtencion);
console.log("---------- Numero De Atenciones  ---------")
console.log(registro1.historiales["Lola"].obtenerTamanio());
registro1.historiales["Lola"].recorrer(totalCosto);
console.log("el total de todas las atenciones es:", precio);


//TOBY
precio = 0;
console.log(" ");

console.log("---------- TOBY atenciones ---------")
registro1.historiales["Toby"].recorrer(mostrarAtencion);
console.log("---------- Numero De Atenciones Toby  ---------")
console.log(registro1.historiales["Toby"].obtenerTamanio());
registro1.historiales["Toby"].recorrer(totalCosto);
console.log("el total de todas las atenciones de Toby es:", precio);

//Mia
precio = 0;
console.log(" ");

console.log("---------- Mia atenciones ---------")
registro1.historiales["Mia"].recorrer(mostrarAtencion);
console.log("---------- Numero De Atenciones Mia  ---------")
console.log(registro1.historiales["Mia"].obtenerTamanio());
registro1.historiales["Mia"].recorrer(totalCosto);
console.log("el total de todas las atenciones de Mia es:", precio);

//REPORTE VACUNACION LOLA

//FUNCION PARA COMPARAR SI TIENEN ALGUNA ATENCION POR VACUNACION ACTUAL
function vacuna (atencion){
    return atencion.motivo  === "Vacunación anual"
}

//el valor del return se guarda en una variable
const vacuna1 = registro1.historiales["Lola"].buscar(vacuna)
console.log(" ");
console.log("------- REGISTRO DE VACUNACION (LOLA) ------")
if (vacuna1 === null) {
    console.log('Sin registro')
} else {
    console.log(vacuna1)
}

//REPORTE VACUNACION TOBY
const vacuna2 = registro1.historiales["Toby"].buscar(vacuna)



console.log(" ");
console.log("------- REGISTRO DE VACUNACION (TOBY) ------")
if (vacuna2 === null) {
    console.log('Sin registro')
} else {
    console.log(vacuna2)
}

//REPORTE VACUNACION MIA
const vacuna3 = registro1.historiales["Mia"].buscar(vacuna)

console.log(" ");
console.log("------- REGISTRO DE VACUNACION (MIA) ------")
if (vacuna3 === null) {
    console.log('Sin registro')
} else {
    console.log(vacuna3)
}
