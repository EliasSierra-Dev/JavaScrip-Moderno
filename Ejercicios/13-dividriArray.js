

//? Dado un array, dividirlo en tantos sub-arrays cómo sea necesario
//?  basandono en un numero que indique su tamaño



let array = [1,2,3,4,5]

function dividirArray(arrayPrincipal, numeroElelmento) {

    let arreglos = [];

for (let elemento of arrayPrincipal) {
  
    let ultimo = arreglos[arreglos.length - 1];

    if (!ultimo || ultimo.length === numeroElelmento){
        arreglos.push([elemento]);
    } else {
        ultimo.push(elemento)
    }
   
}
    return arreglos;
}
console.log( dividirArray(array, 2));