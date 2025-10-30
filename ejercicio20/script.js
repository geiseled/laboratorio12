// Ejercicio 20: ejecutarOperacion con funciones aritmeticas

function ejecutarOperacion(fn, x, y) {
    return fn(x, y);
}

// Definimos operaciones
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => a / b;

// Probamos las operaciones
console.log("Suma:", ejecutarOperacion(sumar, 8, 2));
console.log("Resta:", ejecutarOperacion(restar, 8, 2));
console.log("Multiplicacion:", ejecutarOperacion(multiplicar, 8, 2));
console.log("Division:", ejecutarOperacion(dividir, 8, 2));
