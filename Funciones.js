//Procedimientos en JS
function saludar(mensaje){
    console.log(`Mensaje recibido: ${mensaje}`);
}

//llamar a la función
saludar("Hola Mundo");

function sumar(a, b){
    let resultadoSuma = a + b;
    return resultadoSuma;
}

//llamar a la función
let arg1 = 5, arg2 = 3;
let resultado = sumar(arg1, arg2);    
console.log(`El resultado de la suma es: ${resultado}`);