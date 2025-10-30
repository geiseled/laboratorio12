// Ejercicio 14: Funcion operacionesMatematicas con closures y funciones flecha

const operacionesMatematicas = () => {
    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;
    const multiplicar = (a, b) => a * b;
    const dividir = (a, b) => b !== 0 ? a / b : "No se puede dividir entre cero";

    return { sumar, restar, multiplicar, dividir };
};

// Creamos las operaciones
const op = operacionesMatematicas();

let a = parseFloat(prompt("Ingrese el primer numero:"));
let b = parseFloat(prompt("Ingrese el segundo numero:"));

console.log("Numeros ingresados:", a, b);
console.log("Suma:", op.sumar(a, b));
console.log("Resta:", op.restar(a, b));
console.log("Multiplicacion:", op.multiplicar(a, b));
console.log("Division:", op.dividir(a, b));
