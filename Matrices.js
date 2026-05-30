//Matrices js
let matriz = [[100, 200, 300], [400, 500, 600]];


console.log(`Elemento[0][0]: ${matriz[0][0]}`);
console.log(`Elemento[0][1]: ${matriz[0][1]}`);
console.log(`Elemento[1][0]: ${matriz[1][0]}`);
console.log(`Elemento[1][1]: ${matriz[1][1]}`);
console.log(`Elemento[1][2]: ${matriz[1][2]}`);

//ciclo for para recorrer la matriz
for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {    
        console.log(`Elemento[${i}][${j}]: ${matriz[i][j]}`);
    }   
}