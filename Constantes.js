//Constantes
const PI = 3.1416;
const GRAVEDAD = 9.81;
const VELOCIDAD_LUZ = 299792458;    

console.log("Valor de PI: " + PI);
console.log("Valor de la gravedad: " + GRAVEDAD);
console.log("Valor de la velocidad de la luz: " + VELOCIDAD_LUZ);

//Operadores logicos
const ES_MAYOR_DE_EDAD = true;
const ES_MENOR_DE_EDAD = false;     
console.log("¿Es mayor de edad? " + ES_MAYOR_DE_EDAD);
console.log("¿Es menor de edad? " + ES_MENOR_DE_EDAD);

//Operardor && (AND)
const ES_ESTUDIANTE = true;
const ES_TRABAJADOR = false;
console.log("¿Es estudiante y trabajador? " + (ES_ESTUDIANTE && ES_TRABAJADOR));
//Operador || (OR)
console.log("¿Es estudiante o trabajador? " + (ES_ESTUDIANTE || ES_TRABAJADOR));    
//Operador ! (NOT)
console.log("¿No es estudiante? " + (!ES_ESTUDIANTE));
console.log("¿No es trabajador? " + (!ES_TRABAJADOR));