
//? Dada una cadena de texto, devolver cuantas vocales tiene


function devolverVocales(texto) {

let coincidencia = texto.match(/[aeiou]/gi);
         
return coincidencia ? coincidencia.length : 0 // Número de vocales que hay en texto
return coincidencia; // muestra las vocales 


}
console.log(devolverVocales('eliasatencia'));
