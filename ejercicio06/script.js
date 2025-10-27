// Ejercicio 6: Funcion mayorDeTres

// Funcion que devuelve el mayor de tres numeros
function mayorDeTres(a, b, c) {
    let mayor = a;

    if (b > mayor) mayor = b;
    if (c > mayor) mayor = c;

    return mayor;
}

// Pedimos tres numeros
let a = parseFloat(prompt("Ingrese el primer numero:"));
let b = parseFloat(prompt("Ingrese el segundo numero:"));
let c = parseFloat(prompt("Ingrese el tercer numero:"));

console.log("Numeros ingresados:", a, b, c);
console.log("El mayor es:", mayorDeTres(a, b, c));
