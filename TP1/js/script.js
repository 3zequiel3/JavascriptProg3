// console.log("Hola, mundo! Este es mi primer script en JavaScript.");
// console.log("Estoy aprendiendo a manipular el DOM y a trabajar con eventos.");



// Trabajo con Numeros
let a = prompt("Ingrese un numero: ");
console.log("El numero ingresado es: " + a);
let b = prompt("Ingrese otro numero: ");
console.log("El segundo numero ingresado es: " + b);


let suma = Number(a) + Number(b);
console.log("La suma de los dos numeros es: " + suma);
let resta = Number(a) - Number(b);
console.log("La resta de los dos numeros es: " + resta);
let multiplicacion = Number(a) * Number(b);
console.log("La multiplicacion de los dos numeros es: " + multiplicacion);

let division = Number(a) / Number(b);
console.log("La division de los dos numeros es: " + division);

let modulo = Number(a) % Number(b);
console.log("El modulo de los dos numeros es: " + modulo);

//Operadores
//! Igualdad Estricta
let cadena = "5";
let numero = 5;
console.log(cadena === numero); // false

//! Igualdad Suelta
console.log(cadena == numero); // true 

//! Desigualdad Estricta
console.log(cadena !== numero); // true
//! Desigualdad Suelta
console.log(cadena != numero); // false

//Operador ternario

let resultado = (a > b)? "Sos un gil": "Sos un gil mas grande";

console.log("Ternarios:");
console.log(resultado);


//!String

//ComillasSimples
let mensaje = 'C';

//ComillasDobles
let mensaje2 = "Coso2";

//Templates
let nombre = "Juan";
let mensaje3 = `Hola, ${nombre}. Bienvenido!`;

//! Length

let longitud = mensaje3.length; // 21
console.log("La longitud del mensaje es: " + longitud);

//? Propiedades de Number

let numeros = [1,2,3,4,5];
const max = Number.MAX_VALUE; // Valor máximo representable
const min = Number.MIN_VALUE; // Valor mínimo representable
const nan = Number.NaN; // Not-a-Number
const infinito = Number.POSITIVE_INFINITY;
const negativoInfinito = Number.NEGATIVE_INFINITY;
console.log("Propiedades de Number:");  
console.log("Max: " + max);
console.log("Min: " + min);
console.log("NaN: " + nan);
console.log("Infinito: " + infinito);
console.log("Negativo Infinito: " + negativoInfinito);

numeros[0] = parseFloat(numeros[0]); // Convierte a número de punto flotante

const PI = Math.PI; // Constante matemática PI
console.log("Valor de PI: " + PI);