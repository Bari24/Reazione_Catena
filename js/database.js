const URL_DATABASE = "https://script.google.com/macros/s/AKfycbwpRK2AIwnKMXNU17JWdHHQesWAJXU1sfaoQ5G-8-bKp82V96aYs0O-EXRfn9WQITc/exec";


let parole = [];


function caricaDatabase(){

    return fetch(URL_DATABASE)

    .then(response => response.json())

    .then(data => {

        parole = data;

        console.log("Database caricato:", parole);


        if(typeof inizializzaGioco === "function"){

            inizializzaGioco();

        }


        return parole;

    })

    .catch(error => {

        console.error(
            "Errore caricamento database:",
            error
        );

    });

}


caricaDatabase();