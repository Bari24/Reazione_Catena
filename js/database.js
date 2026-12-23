let parole = [];


function caricaDatabase(){

    return fetch(ID_FOGLIO)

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
