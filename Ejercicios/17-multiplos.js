

//? Dado un número, mostrar los números de 1 hasta el número.
//? Pero para multiplos de tres imprimir 'buzz' en lugar dl número
//? para los multiplos de cinco imprimir 'lihgtyear
//? para los múltiplos de tres y cinco mostrar BuzzLightyear.


function multiplos(numero) {

    let resultado = '';

    if (numero % 3 === 0 && numero % 5 === 0) {
        resultado = 'BuzzLightyear'

    } else if (numero % 3 === 0) {
        resultado = 'Buzz'

    } else if (numero % 5 === 0) {
        resultado = 'lihgtyear'

    } else {
        return numero;
    }

    return resultado;
}


function imprimir(numero) {

    for (let i = 1; i <= numero; i++) {
        console.log(multiplos(i));

    }

}

imprimir(45)