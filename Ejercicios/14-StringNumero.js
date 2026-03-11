

//? Dado un string y un número, repetir el string tantas veces cómo el número indíque 

function repetirString(texto, numero) {

    return nombre = texto.repeat(numero)


}

console.log(repetirString('Elias ', 5));


// otra forma 

function repetir(texto, numeroRepeticiones) {

    let resultado = '';

    for (let i = 0; i < numeroRepeticiones; i++) {
        resultado += texto;

    }
    return resultado;
}


console.log(repetir('Matteo ', 4));