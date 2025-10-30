// Ejercicio 23: Potencia recursiva sin ** ni Math.pow()

function potencia(base, exponente) {
    // Caso base: cualquier numero elevado a 0 es 1
    if (exponente === 0) {
        return 1;
    }
    // recursivo: base * potencia(base, exponente - 1)
    return base * potencia(base, exponente - 1);
}

// Prueba de la funcion
let base = parseInt(prompt("Ingrese la base:"));
let exponente = parseInt(prompt("Ingrese el exponente:"));

console.log(`Potencia de ${base} elevado a ${exponente} es:`, potencia(base, exponente));
