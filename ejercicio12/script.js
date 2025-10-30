// Ejercicio 12: Funcion flecha componerTransformaciones

const componerTransformaciones = (f1, f2) => (texto) => f2(f1(texto));

const mayusculas = (t) => t.toUpperCase();
const agregarSigno = (t) => t + "!";

const transformar = componerTransformaciones(mayusculas, agregarSigno);

let texto = prompt("Ingrese un texto:");
console.log("Texto original:", texto);
console.log("Texto transformado:", transformar(texto));
