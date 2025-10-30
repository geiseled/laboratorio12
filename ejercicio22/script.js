// Ejercicio 22: Simular descarga con callback

function descargarArchivo(url, callback) {
    console.log("Iniciando descarga de:", url);

    let segundos = 0;
    const intervalo = setInterval(() => {
        segundos++;
        console.log("Descargando... " + segundos + "s");
        if (segundos === 5) { // Simula 5 segundos de descarga
            clearInterval(intervalo);
            callback(url);
        }
    }, 1000); // Ejecuta cada 1000ms, 1 segundo
}

// Callback que se ejecuta al terminar la descarga
function descargaCompleta(url) {
    console.log("Descarga completa de", url);
}

// ejemplo
descargarArchivo("www.youtube.com/xyz", descargaCompleta);

