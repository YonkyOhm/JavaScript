//Alcance de Varaible
let variableGlobal = 5;

//Modificar el valor
variableGlobal = 10;
//Dfinicion funcion
function miFuncion(variableLocal){
   console.log("Variable Local: " + variableLocal);
   //Modificamos el valor de la variable global
    variableGlobal = 20;
    //No podemos redifinir una variable global (let)
}
//Llamamos a la funcion
miFuncion(variableGlobal);

//ejercicio anagrama 
function esAnagrama(palabra1, palabra2) {
    // Convertir las palabras a minúsculas y eliminar espacios
    const normalizedPalabra1 = palabra1.toLowerCase().replace(/\s/g, '');
    const normalizedPalabra2 = palabra2.toLowerCase().replace(/\s/g, '');  
    // Ordenar las letras de cada palabra
    const sortedPalabra1 = normalizedPalabra1.split('').sort().join('');
    const sortedPalabra2 = normalizedPalabra2.split('').sort().join('');
    // Comparar las palabras ordenadas
    return sortedPalabra1 === sortedPalabra2;
}

// Ejemplo de uso
const palabra1 = "listen";
const palabra2 = "silent";
if (esAnagrama(palabra1, palabra2)) {
    console.log(`${palabra1} y ${palabra2} son anagramas.`);
} else {    console.log(`${palabra1} y ${palabra2} no son anagramas.`);
}   