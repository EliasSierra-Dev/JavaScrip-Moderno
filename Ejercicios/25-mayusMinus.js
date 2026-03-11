

//? Dado un string, ponerlo completo en mayúsculas o minúsculas 
// dependiendo de si hay más mayu o minu por defecto en el string
//Si hay más mayusculas ponerlo en mayuscula
// si hay más minusculas ponerlo en minuscula.


function mayusMinus(texto) {

    let mayuscula = 0;
    let minuscula = 0;
    let resultado = '';

    for (let letra of texto) {
         
        if(/[A-Z]/.test(letra)){
            mayuscula ++;
       
        } else {
            minuscula ++;
        } 
    }

    if (mayuscula > minuscula){
       
             resultado = texto.toUpperCase()
        } else {
             resultado = texto.toLowerCase()
        }

   return resultado;
    
}

console.log(mayusMinus('eliassierraaeenciaeEEEEEE'));