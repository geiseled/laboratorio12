// Ejercicio 4: Funcion areaRectangulo

// Funcion que calcula el area de un rectangulo
function areaRectangulo(base, altura) {
    return base * altura;
}

// Mensajes de ingreso
let base = parseFloat(prompt("Ingrese la base del rectangulo:"));
let altura = parseFloat(prompt("Ingrese la altura del rectangulo:"));

let area = areaRectangulo(base, altura);
console.log("Base:", base);
console.log("Altura:", altura);
console.log("El area del rectangulo es:", area);
