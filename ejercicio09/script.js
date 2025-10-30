// Ejercicio 9: Funcion expresada calcularDescuento

const calcularDescuento = function(precio, porcentaje) {
    let descuento = (precio * porcentaje) / 100;
    return precio - descuento;
};

let precio = parseFloat(prompt("Ingrese el precio del producto:"));
let porcentaje = parseFloat(prompt("Ingrese el porcentaje de descuento:"));

console.log("Precio original:", precio);
console.log("Descuento aplicado:", porcentaje + "%");
console.log("Precio final:", calcularDescuento(precio, porcentaje).toFixed(2));
