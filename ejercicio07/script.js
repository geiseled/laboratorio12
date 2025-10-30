// Ejercicio 7: Funcion expresada promedio

// Funcion promedio de tres notas
const promedio = function(a, b, c) {
    return (a + b + c) / 3;
};

// Pedimos tres notas 
let nota1 = parseFloat(prompt("Ingrese la primera nota:"));
let nota2 = parseFloat(prompt("Ingrese la segunda nota:"));
let nota3 = parseFloat(prompt("Ingrese la tercera nota:"));

console.log("Notas ingresadas:", nota1, nota2, nota3);
console.log("Promedio:", promedio(nota1, nota2, nota3).toFixed(2));
