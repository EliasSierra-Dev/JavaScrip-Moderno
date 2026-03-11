

//? Dadas dos cadenas de texto, crear un algoritmo que compruebe si son anágramas entre si

// una cadena es anágram de otra si usan los mismos caracteres en la misma cantidad



function limiparTexto(texto) {

    return texto  
                .replace(/[!¡,.*#$%()]/gi, '')
                .toLowerCase()
                .split(' ')
                .sort()     // ordena de forma alfabética
                .join('');  
}

    function anaGrama(texto1, texto2) {
        return limiparTexto(texto1) === limiparTexto(texto2);    
    }
    
    console.log(anaGrama('Elias s  sierra a  atencia#### ', 'Elias s  sierra a  atencia####'));
   