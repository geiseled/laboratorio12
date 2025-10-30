// Ejercicio 17: Funcion saludo con parametro por defecto

function saludo(nombre = "Amigo") {
    return "Hola, " + nombre + "!";
}

console.log(saludo());
console.log(saludo("Geisel"));
