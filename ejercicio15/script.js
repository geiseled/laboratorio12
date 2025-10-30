// Ejercicio 15: Funcion crearContador con closures

const crearContador = (valorInicial = 0) => {
    let contador = valorInicial;

    const incrementar = () => ++contador;
    const resetear = () => contador = valorInicial;

    return { incrementar, resetear };
};

// Creamos un contador con valor inicial 5
const contador = crearContador(5);

console.log("Valor inicial:", 5);
console.log("Incrementar:", contador.incrementar()); // 6
console.log("Incrementar:", contador.incrementar()); // 7
console.log("Resetear:", contador.resetear());       // 5
console.log("Incrementar:", contador.incrementar()); // 6
