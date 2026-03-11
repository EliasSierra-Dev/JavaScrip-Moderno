

// Mostrar que películas has visto 

const peliculas = [
    {
        nombre: "El Padrino",
        autor: "Francis Ford Coppola",
        visto: true
    },
    {
        nombre: "Inception",
        autor: "Christopher Nolan",
        visto: false
    },
    {
        nombre: "Forrest Gump",
        autor: "Robert Zemeckis",
        visto: true
    },
    {
        nombre: "La La Land",
        autor: "Damien Chazelle",
        visto: false
    },
    {
        nombre: "Avatar",
        autor: "James Cameron",
        visto: true
    }
];




function mostratPelicula(pelicula) {

    for (const peli of pelicula) {

        let mostrarPeli = `${peli.nombre} de ${peli.autor}`

        if (peli.visto) {
            console.log('ya has visto', mostrarPeli);

        } else {
            console.log('Te falta por ver', mostrarPeli);
        }
    }

    return peliculas;

}


mostratPelicula(peliculas);