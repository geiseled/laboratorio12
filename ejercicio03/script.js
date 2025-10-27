// Ejercicio 3: Funcion esPar

// Funcion declarada que devuelve true si el numero es par
function esPar(num) {
    return num % 2 === 0;
}

let numero = parseInt(prompt("Ingrese un numero:"));

// Resultado
console.log("Numero ingresado:", numero);
console.log("Es par:", esPar(numero));
