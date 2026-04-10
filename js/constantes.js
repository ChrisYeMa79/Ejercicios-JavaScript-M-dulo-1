/* 
  Ejercicio 4: Variables y Constantes
  Autor: Christian Yepez
  Descripción: Uso de variable y constante en JavaScript
*/

// 1. Crear una variable web con un valor inicial
let web = "https://www.google.com";

// 2. Crear una constante ip con un valor fijo
const ip = "192.168.1.100";

// Mostrar resultados iniciales
console.log("Valor inicial de web:", web);
console.log("Valor inicial de ip:", ip);

// 3Cambiar el valor de la variable web
web = "https://wwww.facebook.com";
console.log("Nuevo valor de web: ", web);

//4. Intentar cambiar el valor de la costante ip
try {  //try sirve para ejecutar código que podría causar un error
    ip = "10.10.1.100"; //Esto generará un error
} catch (error) {  //catch permite capturar ese error y manejarlo sin que el programa se detenga
    console.error("Error al intentar cambiar ip:", error.message); 
    // en este caso, se captura el intento de modificar la constante y se muestra en la consola
}

//5. Mostrar mensaje en pantalla
document.write("<h2>Ejercicio 4 en ejecución</h2>");
document.write("<p>Revisa la consola para obervar el comportamiento de la variable y la constante</p>");

