// Ejercicio 21: filtrarArreglo con callback

function filtrarArreglo(arr, callback) {
    let resultado = [];
    for (let elemento of arr) {
        if (callback(elemento)) {
            resultado.push(elemento);
        }
    }
    return resultado;
}

// Arreglo de ejemplo
const numeros = [5, 12, 8, 130, 44];

// Callback: numeros mayores que 10
const mayoresQueDiez = n => n > 10;

console.log("Arreglo original:", numeros);
console.log("Numeros mayores que 10:", filtrarArreglo(numeros, mayoresQueDiez));
