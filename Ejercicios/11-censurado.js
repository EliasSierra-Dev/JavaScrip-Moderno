
//? Enunciado del ejercicio
//? Dado un texto y una búsqueda , cesurar todas las coincidencias de la busqueda con el texto [-CENSURDO-]
// Si el texto y la busqueda están vacíos mostrar "No puedes leer el texto y la busqueda"
// En el caso de que ambos parámetros no lleguen 
// Si solo llega un prámetro, decir, no puede hacer la búsueda 


function censurado(texto= false, busqueda = false) {

   let resultado = ';'

    if(!texto && !busqueda){
        resultado = 'No puedes leer el texto y la busqueda"'
    } else if (!texto && busqueda){
        resultado = 'No puede hacer la búsueda'
    } else if (texto && !busqueda){
        resultado = 'No puede hacer la búsueda!!'
    } else if (texto && busqueda){
        resultado = texto.replace(new RegExp(busqueda, 'gi'), '[-CENSURADO-]');

    }
    return resultado;
}

console.log(censurado('elias ELIAS  ', 'ELIAS'));