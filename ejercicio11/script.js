// Ejercicio 11: Funcion flecha esPositivo

const esPositivo = (num) => num >= 0;

let numero = parseFloat(prompt("Ingrese un numero:"));
console.log("Numero ingresado:", numero);
console.log("Es positivo:", esPositivo(numero));
