//paso por valor
//ya que solamente estamos pasando una copia del valor y no la referencia de ningun objeto, el valor original no se ve afectado por los cambios realizados dentro de la función.
function cambiarValor(parametro){
  parametro = 10;
}   
let argumento = 5;
cambiarValor(argumento);
console.log(argumento); //5 

//paso por referencia
//en este caso, estamos pasando la referencia del objeto, lo que significa que cualquier cambio realizado dentro de la función afectará al objeto original fuera de la función.
function cambiarValorObjeto(objeto){
  objeto[0] = 10;
}
let arreglo = [5];
console.log(`Antes: ${arreglo[0]}`); //5
cambiarValorObjeto(arreglo);
console.log(`Después: ${arreglo[0]}`); //10

//Cadenas y funciones
//cadenas inmutables 
function cambiarValorCadena(cadena){
  cadena = 'Adios';
}
let texto = "mundo!";
console.log(`Antes: ${texto}`); //Hola, mundo!
cambiarValorCadena(texto);
console.log(`Después: ${texto}`); //Hola, mundo!