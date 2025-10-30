// Ejercicio 16: Funcion acumulador con closure

const acumulador = (valorInicial = 0) => {
    let total = valorInicial;

    return (valor) => total += valor;
};

// Creamos un acumulador con valor inicial 10 para la prueba
const sumar = acumulador(10);

console.log("Valor inicial:", 10);
console.log("Suma 5:", sumar(5));    
console.log("Suma 3:", sumar(3));     
console.log("Suma 7:", sumar(7));    


