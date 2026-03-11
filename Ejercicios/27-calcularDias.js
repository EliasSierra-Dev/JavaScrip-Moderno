

//? Dado un número, mostrar a cuantos años, meses y días equivale

function convertirDias(totalDias) {

    let años = Math.floor(totalDias / 365); // floor: redondea al primer número que aparece
 
    let diasRestantes = totalDias % 365;

    let meses = Math.floor(diasRestantes / 30);

    let dias = diasRestantes % 30;


    return `Equivale a ${años} años, ${meses} meses y ${dias} días`;
}

console.log(convertirDias(920));