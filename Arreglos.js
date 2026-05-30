//Arreglos en JS 
let numerosArreglo = [100, 2, 3, 4, 5];
console.log(numerosArreglo);
console.log(numerosArreglo[0]);

//Modificar un valor del arreglo
numerosArreglo[2] = 10;
numerosArreglo[5] = "Hola";
console.log(numerosArreglo);

//Leer los valores del arreglo con un ciclo for
for (let i = 0; i < numerosArreglo.length; i++) {
    console.log(numerosArreglo[i]);
}

console.log(6 - `1`);
console.log(6 + `1`);
console.log(3 || `Hola`);

const miFuncion = () => {
    let temp = null;
    if(typeof temp === 'object'){
        return 10;
    } else {
        return 11;
    }
};
console.log(miFuncion());

(function() {
    let a = b =3;
})();
console.log('a defined? ', typeof a !== 'undefined');
console.log('b defined? ', typeof b !== 'undefined');

const length =4;
const numbers = [];
for (let i = 0; i < length; i++){
    numbers.push(i +1);
}
console.log(numbers);