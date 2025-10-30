// Ejercicio 18: Funcion media con operador rest

function media(...numeros) {
    let suma = 0;
    for (let num of numeros) {
        suma += num;
    }
    return suma / numeros.length;
}

console.log("Promedio:", media(10, 15, 20));
console.log("Promedio:", media(5, 8));
console.log("Promedio:", media(4, 6, 9, 12));
