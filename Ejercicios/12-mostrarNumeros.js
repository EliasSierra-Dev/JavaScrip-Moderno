
//? Ennunciado: 
//? Dado un número mostrar doso los números desde ese al 0 de 8 en 8 en una lista con guines
//?  y cada uno debe de empezar por N°


function numero(numero) {
  

    for (let i = numero; i >= 0; i -= 8) {
        console.log(`- N° ${i}`);
    }

}

numero(40);



