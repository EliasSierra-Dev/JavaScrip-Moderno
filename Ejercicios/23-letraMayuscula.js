

//? Dada una cadena de texto, poner mayuscula la primera letra de cada palabra en la cadena y luego devolver la cadena.

function capitalizarFrase(frase) {
  return frase
    .split(" ")
    .map(palabra => 
      palabra.charAt(0).toUpperCase() + palabra.slice(1)
    )
    .join(" ");
}

console.log(capitalizarFrase("hola mundo desde javascript"));