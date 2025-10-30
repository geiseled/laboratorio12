// Ejercicio 8: Funcion expresada convertirAMayusculas

const convertirAMayusculas = function(texto) {
    return texto.toUpperCase();
};

let texto = prompt("Ingrese un texto:");
console.log("Texto original:", texto);
console.log("Texto en mayusculas:", convertirAMayusculas(texto));
