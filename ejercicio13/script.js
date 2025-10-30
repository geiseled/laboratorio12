// Ejercicio 13: Funcion procesarTexto con funciones internas

function procesarTexto(texto) {
    function limpiarEspacios(str) {
        return str.trim().replace(/\s+/g, " ");
    }

    function contarPalabras(str) {
        return str.split(" ").length;
    }

    let limpio = limpiarEspacios(texto);
    let totalPalabras = contarPalabras(limpio);

    console.log("Texto limpio:", limpio);
    console.log("Numero de palabras:", totalPalabras);
}

let texto = prompt("Ingrese un texto:");
procesarTexto(texto);
