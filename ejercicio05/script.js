// Ejercicio 5: Funcion esMultiplo

// Funcion que indica si a es multiplo de b
function esMultiplo(a, b) {
    return a % b === 0;
}

// Pedimos los datos
let a = parseInt(prompt("Ingrese el primer numero (a):"));
let b = parseInt(prompt("Ingrese el segundo numero (b):"));

console.log("Numero a:", a);
console.log("Numero b:", b);
console.log("a es multiplo de b?:", esMultiplo(a, b));
