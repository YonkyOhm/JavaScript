//Ciclo for
let repeticiones = 5;

for (let contador = 0; contador <= repeticiones; contador++) {
    console.log(contador);
}

//Ejemplo con arreglo
let frutas = ["Manzana", "Banana", "Cereza", "Durazno"];
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

//Imprimir los primeros 10 numeros de 3 en 3
let maximo = 10, minimo=-10;
console.log("Incremento de 3 en 3:");
for (let numero = 1; numero <= maximo; numero += 3) {
    console.log(numero);
}

console.log("Decremento de 3 en 3:");
for (let numero = 1; numero >= minimo; numero -= 3) {
    console.log(numero);
}

