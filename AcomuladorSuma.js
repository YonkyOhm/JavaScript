//Acomulador de suma
let suma = 0;
let numero = 5;
for (let i = 1; i <= numero; i++) {
    console.log(` ${suma} + ${i} = ${suma + i}`);
    suma += i; //suma = suma + i
    console.log(suma);
}
console.log(`La suma de los primeros ${numero} números es: ${suma}`);

//Acomulador con while y do while 
let suma2 = 0;
let contador = 1;   
while (contador <= numero) {
    console.log(` ${suma2} + ${contador} = ${suma2 + contador}`);
    suma2 += contador;          
    console.log(suma2);
    contador++;
}
console.log(`La suma de los primeros ${numero} números es: ${suma2}`);

let suma3 = 0;
contador = 1;       
do {
    console.log(` ${suma3} + ${contador} = ${suma3 + contador}`);
    suma3 += contador;          
    console.log(suma3);
    contador++;
} while (contador <= numero);
console.log(`La suma de los primeros ${numero} números es: ${suma3}`);  

