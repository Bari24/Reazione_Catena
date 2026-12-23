const URL_DATABASE = "";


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
