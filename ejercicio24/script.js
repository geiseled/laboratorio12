// Ejercicio 24: Generador de secuencia aritmetica con closure

function crearSecuencia(inicio, paso) {
    let actual = inicio; // guarda el estado interno
    return function() {
        let valor = actual;
        actual += paso;
        return valor;
    };
}

// prueba
const secuencia = crearSecuencia(2, 3);

console.log(secuencia()); 
console.log(secuencia()); 
console.log(secuencia()); 
console.log(secuencia()); 
console.log(secuencia());

