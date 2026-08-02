// ==============================
// VARIABILI
// ==============================

let parolaAttuale = null;

let tempo = 60;

let timer = null;

let inCorso = false;

let punteggio = 0;


// gestione raddoppio

let raddoppioAttivo = false;

let parolaRaddoppio = false;


// gestione parole

let listaParole = [];

let indiceParola = 0;

let ultimeParole = [];


// ==============================
// AVVIO DATABASE
// ==============================

function inizializzaGioco(){


    if(typeof parole !== "undefined"){


        listaParole = [...parole];


        preparaLista();


        console.log(
            "Parole caricate:",
            listaParole
        );


    }else{


        console.error(
            "Database non trovato"
        );


    }


}








// ==============================
// PREPARA LISTA PAROLE
// ==============================

function preparaLista(){


    listaParole.sort(()=>Math.random()-0.5);


    indiceParola = 0;


}





// ==============================
// PLAY / PAUSA
// ==============================

function playPause(){


    if(listaParole.length === 0){


        alert(
            "Database non ancora caricato"
        );


        return;


    }



    if(inCorso){


        pausa();


    }else{


        avvia();


    }


}





function avvia(){


    inCorso = true;


    bloccaDuranteGioco(true);



    nuovaParola();



    timer = setInterval(()=>{


        tempo--;


        aggiornaTimer();



        if(tempo <= 0){


            clearInterval(timer);


            timer = null;


            inCorso = false;


            bloccaDuranteGioco(false);



            document.getElementById("stato").textContent =
            "Tempo finito";


        }


    },1000);



}





function pausa(){


    clearInterval(timer);


    timer = null;


    inCorso = false;



    bloccaDuranteGioco(false);



    document.getElementById("stato").textContent =
    "Valuta la parola";


}





// ==============================
// TIMER
// ==============================

function aggiornaTimer(){


    let minuti =
    Math.floor(tempo / 60);



    let secondi =
    tempo % 60;



    document.getElementById("timer").textContent =

    "0" + minuti + ":" +

    (secondi < 10 ? "0" : "") +

    secondi;


}

// ==============================
// ESTRAZIONE PAROLA
// ==============================

function nuovaParola(){


    let disponibili = [];



    // se è stato attivato il raddoppio

    if(raddoppioAttivo){


        disponibili = listaParole.filter(p =>

            String(p.raddoppio)
            .trim()
            .toUpperCase() === "SI"

        );


    }else{


        disponibili = listaParole.filter(p =>

            String(p.raddoppio)
            .trim()
            .toUpperCase() !== "SI"

        );


    }



    if(disponibili.length === 0){


        alert(
            "Nessuna parola disponibile"
        );


        raddoppioAttivo = false;


        return;


    }





    // evita ripetizione immediata

    let scelta;


    do{


        let numero = Math.floor(

            Math.random() * disponibili.length

        );


        scelta = disponibili[numero];


    }

    while(

        ultimeParole.includes(scelta.id)

        && disponibili.length > 1

    );





    parolaAttuale = scelta;



    ultimeParole.push(

        parolaAttuale.id

    );



    // mantiene memoria ultime 5

    if(ultimeParole.length > 5){


        ultimeParole.shift();


    }





    // controllo raddoppio reale

    if(

        String(parolaAttuale.raddoppio)
        .trim()
        .toUpperCase()
        === "SI"

    ){


        parolaRaddoppio = true;


        document.getElementById("raddoppioStato")
        .textContent =
        "RADDOPPIO";


    }else{


        parolaRaddoppio = false;


        document.getElementById("raddoppioStato")
        .textContent =
        "";


    }





    document.getElementById("parola")
    .textContent =
    parolaAttuale.parola;



    document.getElementById("spiegazione")
    .style.display =
    "none";



    document.getElementById("testoSpiegazione")
    .value =
    "";



    aggiornaBottoni();



    // il raddoppio vale solo una volta

    raddoppioAttivo = false;


}








// ==============================
// RISPOSTA GIUSTA / SBAGLIATA
// ==============================

function risposta(giusta){



    if(!parolaAttuale){

        return;

    }




    let punti = 1;



    if(parolaRaddoppio){


        punti = 2;


    }




    if(!giusta){


        punti = -punti;


    }




    punteggio += punti;




    document.getElementById("punteggio")
    .textContent =
    "Punti: " + punteggio;






    parolaRaddoppio = false;




    document.getElementById("raddoppioStato")
    .textContent =
    "";





    aggiornaBottoni();





    // cambia parola solo se il gioco è attivo

    if(inCorso){


        nuovaParola();


    }


}







// ==============================
// ATTIVA RADDOPPIO
// ==============================

function attivaRaddoppio(){


    if(inCorso){


        return;


    }





    raddoppioAttivo = true;



    document.getElementById("raddoppioStato")
    .textContent =
    "RADDOPPIO ATTIVO";


}








// ==============================
// TESTO PULSANTI
// ==============================

function aggiornaBottoni(){



    let bottoni =

    document.querySelectorAll(".valutazione");



    if(bottoni.length >= 2){



        if(parolaRaddoppio){


            bottoni[0].textContent =
            "+2";


            bottoni[1].textContent =
            "-2";



        }else{


            bottoni[0].textContent =
            "+1";


            bottoni[1].textContent =
            "-1";


        }


    }



}

// ==============================
// BLOCCO PULSANTI DURANTE GIOCO
// ==============================

function bloccaDuranteGioco(blocco){


    document.querySelectorAll(".valutazione")

    .forEach(tasto=>{


        tasto.disabled = blocco;


    });


}







// ==============================
// MOSTRA SPIEGAZIONE
// ==============================

function mostraSpiegazione(){


    if(!parolaAttuale){


        return;


    }




    document.getElementById("spiegazione")
    .style.display =
    "block";




    document.getElementById("testoSpiegazione")
    .value =
    parolaAttuale.spiegazione || "";



}








// ==============================
// SALVA SPIEGAZIONE
// ==============================

function salvaSpiegazione(){


    if(!parolaAttuale){

        return;

    }



    let nuovaSpiegazione =

    document.getElementById("testoSpiegazione").value;



    fetch(URL_DATABASE, {

        method: "POST",

        mode: "no-cors",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            id: parolaAttuale.id,

            spiegazione: nuovaSpiegazione

        })

    })


    .then(()=>{


        parolaAttuale.spiegazione =
        nuovaSpiegazione;


        document.body.classList.add("salvato");


        setTimeout(()=>{


            document.body.classList.remove("salvato");


        },3000);


    })


}








// ==============================
// RESET PARTITA
// ==============================

function resetPartita(){



    clearInterval(timer);



    tempo = 60;


    punteggio = 0;


    inCorso = false;


    parolaAttuale = null;


    ultimeParole = [];



    document.getElementById("timer")
    .textContent =
    "01:00";



    document.getElementById("punteggio")
    .textContent =
    "Punti: 0";



    document.getElementById("parola")
    .textContent =
    "-";



    document.getElementById("raddoppioStato")
    .textContent =
    "";



    bloccaDuranteGioco(false);



}