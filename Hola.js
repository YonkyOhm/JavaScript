//Tipos de datos en JavaScript
//String
var saludo = "Hola Mundo";
console.log(typeof saludo);
//Number
var numero = 42;
console.log(typeof numero);
//Boolean
var esVerdadero = true;
console.log(typeof esVerdadero);
//Undefined
var indefinido;
console.log(typeof indefinido);

//Operadores aritméticos
var a = 10;
var b = 5;  
console.log("Suma: " + (a + b));
console.log("Resta: " + (a - b));
console.log("Multiplicación: " + (a * b));
console.log("División: " + (a / b));
console.log("Módulo: " + (a % b));
console.log(typeof b)
//Potencia (ES2016 -ECMAScript 2016)
console.log("Potencia: " + (a ** b));
b = Math.pow(a, b);
console.log("Potencia con Math.pow: " + b);

//Operadores de incremento y decremento
let c = 5;
console.log("Valor inicial de c: " + c);
c++;
console.log("Valor de c después del incremento: " + c);
c--;
console.log("Valor de c después del decremento: " + c);

//Operadores de asignación
let d = 10;
console.log("Valor inicial de d: " + d);
d += 5;
console.log("Valor de d después del incremento: " + d);
d -= 3;
console.log("Valor de d después del decremento: " + d);

//Operadores de comparación
let e = 10;
let f = 20; 
console.log("¿e es igual a f? " + (e == f));
console.log("¿e es estrictamente igual a f? " + (e === f));
console.log("¿e es diferente de f? " + (e != f));
console.log("¿e es estrictamente diferente de f? " + (e !== f));
console.log("¿e es mayor que f? " + (e > f));
console.log("¿e es menor que f? " + (e < f));
console.log("¿e es mayor o igual que f? " + (e >= f));
console.log("¿e es menor o igual que f? " + (e <= f));

//Operadores lógicos
let g = true;
let h = false;  
console.log("g AND h: " + (g && h));
console.log("g OR h: " + (g || h));
console.log("NOT g: " + (!g));  
console.log("NOT h: " + (!h));

