//Valor dentro de RangoVariable
let minimo = 0, maximo=5;

let dato = 1;
//Revisar si el dato esta dentro del rango
let dentroRango = (dato >= minimo) && (dato <= maximo);
console.log(dentroRango); 

//Sentencia if para revisar si el dato esta dentro del rango
if (dentroRango) {
    console.log(`El dato esta dentro del rango`);
} else {
    console.log(`El dato esta fuera del rango`);
}

//operador ternario para revisar si el dato esta dentro del rango
let resultado = (dentroRango) ? `El dato esta dentro del rango` : `El dato esta fuera del rango`;
console.log(resultado);