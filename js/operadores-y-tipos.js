let numero1 = 7;
let numero2 = 15;

let suma = numero1 + numero2;
let resta = numero1 - numero2;
let multiplicacion = numero1 * numero2;
let division = numero1 / numero2;

alert("El resultado de la suma es; " + suma);
alert("El resultado de la resta es; " + resta);
alert("El resultado de la multiplicación es; " + multiplicacion);
alert("El resultado de la divsión es; " + division);

// 4. Declarar variables de diferentes tipos
let numero_entero = 24;
let cadena_texto = "Hola 'que' tal";
let verdadero_o_falso = true;
let numero_falso = "33";

// 5. Sumar numero_entero + numero_falso
let suma_incorrecta = numero_entero + numero_falso;
// Resultado: "2433" → porque al sumar un número + string, JS hace **concatenación**, no suma aritmética
alert("El resultado de numero_entero + numero_falso es: " + suma_incorrecta);

// 6. Convertir numero_falso a entero
let numero_falso_entero = parseInt(numero_falso);
// Ahora la suma será aritmética
let suma_correcta = numero_entero + numero_falso_entero;
alert("Convertido a entero: numero_entero + numero_falso_entero = " + suma_correcta);
// 7. Convertir numero_entero a string y sumarlo a 9
let numero_entero_string = numero_entero.toString();
let suma_string = numero_entero_string + 9;
// Resultado: "249" → concatenación, no suma aritmética
alert("Convertido a string y sumado a 9: " + suma_string);

// 8. Mostrar el tipo de dato de cada variable
console.log("Tipo de numero_entero:", typeof numero_entero); // number
console.log("Tipo de cadena_texto:", typeof cadena_texto); // string
console.log("Tipo de verdadero_o_falso:", typeof verdadero_o_falso); // boolean
console.log("Tipo de numero_falso:", typeof numero_falso); // string
console.log("Tipo de numero_falso_entero:", typeof numero_falso_entero); // number

