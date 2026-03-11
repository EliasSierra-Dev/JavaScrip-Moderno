

//? dada un array de enteros y un número, 
// //? detectar si esa lista de números es una permutación de 1 al numero apoertado.

// Una permutación es una secuencia de números en orden sin que falte ninguno entre ellos.

let secuencia = [1,2,3,4,5,6]

function  permutacion(secuencia, numero) {

    for (let i = 0; i < numero; i++) {

        if(secuencia.indexOf(i + 1 ) < 0){
            return false;
        }
        
        }

        return true;
        
    }
    

console.log( permutacion(secuencia, 7));