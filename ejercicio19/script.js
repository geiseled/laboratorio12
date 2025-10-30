// Ejercicio 19: mostrarDatos con operador rest

function mostrarDatos(nombre, edad, ...hobbies) {
    console.log("Nombre:", nombre);
    console.log("Edad:", edad);
    console.log("Hobbies:", hobbies.join(", "));
}

mostrarDatos("Geisel", 20, "programar", "leer", "dibujar");
