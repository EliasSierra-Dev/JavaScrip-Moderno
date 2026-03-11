

//? Dado una cadena de texto y un número, recortar el string mostrando los x primeros caracteres


function cortarSring(texto, hasta) {

    let resultado = '';

    if ( typeof texto === 'string' && typeof hasta === 'number') {

        resultado = texto.substring(0, hasta) // recorta

    } else { 
        resultado = 'Ingresa datos válidos en texto y número'
        
    }

    return resultado;
    
}

console.log(cortarSring('eliassierra', 6));