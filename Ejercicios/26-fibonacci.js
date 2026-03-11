

//? Dado un número, mostrar su serie fibonacci.
// La serie fibonacci es un orden de números donde
// cada número es la suma e los dos enteros anteriores

// Ejemplo: 0,1,1,2,3,5,8,13,21,34,55
// reultado fibanacci: 55


function fibonacci(numero) {
    let serie = [0, 1]

    for (let i = 2; i <= numero; i++) {
        serie.push(serie[i -1] + serie[i -2])
        /* i en ese momnto vale 2 luego a i le restamos 1 quedaría siendo 1
           luego serie i le restamos 2 quedaría ciendo 0 y sumamos 1 + 0, es así?

        */
 
    }

 return [serie, serie[numero]];
        
    }


console.log( fibonacci(10)[0]);

console.log( fibonacci(10)[1]);