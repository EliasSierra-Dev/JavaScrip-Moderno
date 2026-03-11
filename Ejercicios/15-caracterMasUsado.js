

//? Dado una cadena de texto, devolver el caracter mas usado


function masUsado(texto) {

    let mapeoLetra = {};
    let maximoRepeticiones = 0;
    let letraMasRepetida = 0


    for (let letra of texto) {
        
        if(!mapeoLetra[letra]) {
            mapeoLetra[letra] = 1;
        } else {
            mapeoLetra[letra]++
        }

       for (let letra in mapeoLetra) {

        if(mapeoLetra[letra] > maximoRepeticiones) {
            maximoRepeticiones = mapeoLetra[letra];
            letraMasRepetida = letra;
        }
        
       } 

    }
    return letraMasRepetida;
    
    }


console.log(masUsado('eliassierraatencia'));