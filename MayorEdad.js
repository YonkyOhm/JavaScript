//Algoritmo mayorEdad
const EDAD_ADULTO = 18;
let edadPersona = 30;

if (edadPersona >= EDAD_ADULTO) {       
    console.log(`La persona es mayor de edad ${edadPersona} años`);
}else {
    console.log(`La persona es menor de edad ${edadPersona} años`);
}   

//Días de la semana
let diaSemana = 5; // 1 = lunes, 7 = domingo
if (diaSemana == 1) {
    console.log("Es lunes.");
} else if (diaSemana == 2) {
    console.log("Es martes.");
} else if (diaSemana == 3) {
    console.log("Es miércoles.");
} else if (diaSemana == 4) {
    console.log("Es jueves.");
} else if (diaSemana == 5) {
    console.log("Es viernes.");
} else if (diaSemana == 6) {
    console.log("Es sábado.");
} else if (diaSemana == 7) {
    console.log("Es domingo.");
}else{
    console.log(`El número ${diaSemana} no corresponde a un día de la semana.`);
}

//Dias de la semana con switch
switch (diaSemana) {
    case 1: 
        console.log("Es lunes.");
        break;
    case 2:
        console.log("Es martes.");
        break;
    case 3:
        console.log("Es miércoles.");
        break;
    case 4:
        console.log("Es jueves.");
        break;
    case 5:
        console.log("Es viernes.");
        break;
    case 6:
        console.log("Es sábado.");
        break;
    case 7:
        console.log("Es domingo.");
        break;
    default:
        console.log(`El número ${diaSemana} no corresponde a un día de la semana.`);
}