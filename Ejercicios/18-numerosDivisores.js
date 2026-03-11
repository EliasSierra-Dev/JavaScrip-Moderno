

//? Dado un número, mostrar toos su número divisores 


function mostrarDivisores(numero, posibleDivisor) {

        if (numero %  posibleDivisor === 0) {
            return posibleDivisor;
    
    }

    return false;
    
}

function mostrarDivisor(numero) {

    for (let i = 1; i < numero; i++) {
       
        let esDivisor = mostrarDivisores(numero, i)

        if (esDivisor )
            console.log(esDivisor);
        }
        
    }

mostrarDivisor(50)