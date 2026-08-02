let parolaAttuale = null;
let ultimaParola = "";

let tempo = 60;
let timer = null;

let inCorso = false;
let primaPartenza = true;

let punteggio = 0;

let raddoppioAttivo = false;
let parolaRaddoppio = false;


// =====================
// PLAY / PAUSA
// =====================

function playPause(){

    if(parole.length === 0){

        alert("Database non ancora caricato");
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


    bloccaTasti(true);



    // prima parola oppure raddoppio richiesto

    if(primaPartenza || raddoppioAttivo){

        nuovaParola();

        primaPartenza = false;

    }



    timer = setInterval(()=>{


        tempo--;

        aggiornaTimer();



        if(tempo <= 0){


            clearInterval(timer);

            timer = null;

            inCorso = false;


            bloccaTasti(false);


            document.getElementById("stato").textContent =
            "Tempo finito";


        }


    },1000);


}






function pausa(){


    clearInterval(timer);


    timer = null;


    inCorso = false;


    bloccaTasti(false);


    document.getElementById("stato").textContent =
    "Valuta la parola";


}







// =====================
// ESTRAZIONE PAROLA
// =====================

function nuovaParola(){


    let disponibili = [];



    parolaRaddoppio = false;



    if(raddoppioAttivo){


        disponibili = parole.filter(p =>

            String(p.raddoppio).trim().toUpperCase() === "SI"

        );


        parolaRaddoppio = true;


    }else{


        disponibili = parole.filter(p =>

            String(p.raddoppio).trim().toUpperCase() !== "SI"

        );


    }



    if(disponibili.length === 0){

        alert("Nessuna parola disponibile");

        return;

    }



    let scelta;



    do{


        let numero = Math.floor(

            Math.random() * disponibili.length

        );


        scelta = disponibili[numero];


    }

    while(

        scelta.parola === ultimaParola && disponibili.length > 1

    );



    parolaAttuale = scelta;


    ultimaParola = scelta.parola;



    document.getElementById("parola").textContent =
    parolaAttuale.parola;



    document.getElementById("spiegazione").style.display =
    "none";


    document.getElementById("testoSpiegazione").value =
    "";



    if(parolaRaddoppio){

        document.getElementById("raddoppioStato").textContent =
        "RADDOPPIO";

    }else{

        document.getElementById("raddoppioStato").textContent =
        "";

    }



    aggiornaBottoni();



    raddoppioAttivo = false;


}







// =====================
// RISPOSTA
// =====================

function risposta(giusta){


    if(!parolaAttuale){

        return;

    }



    let punti = parolaRaddoppio ? 2 : 1;



    if(!giusta){

        punti = -punti;

    }



    punteggio += punti;



    document.getElementById("punteggio").textContent =
    "Punti: " + punteggio;



    parolaRaddoppio = false;



    document.getElementById("raddoppioStato").textContent =
    "";



    // se sto giocando cambia parola

    if(inCorso){

        nuovaParola();

    }


}







// =====================
// RADDOPPIO
// =====================

function attivaRaddoppio(){


    if(inCorso){

        return;

    }



    raddoppioAttivo = true;



    document.getElementById("raddoppioStato").textContent =
    "RADDOPPIO ATTIVO";


}







// =====================
// BOTTONI
// =====================

function aggiornaBottoni(){


    let bottoni =
    document.querySelectorAll(".valutazione");



    if(bottoni.length >= 2){


        if(parolaRaddoppio){


            bottoni[0].textContent = "+2";
            bottoni[1].textContent = "-2";


        }else{


            bottoni[0].textContent = "+1";
            bottoni[1].textContent = "-1";


        }


    }


}





function bloccaTasti(stato){


    document.querySelectorAll(".valutazione")

    .forEach(tasto=>{


        tasto.disabled = stato;


    });


}








// =====================
// TIMER
// =====================

function aggiornaTimer(){


    let minuti = Math.floor(tempo / 60);

    let secondi = tempo % 60;



    document.getElementById("timer").textContent =

    "0" + minuti + ":" +

    (secondi < 10 ? "0" : "") +

    secondi;


}








// =====================
// SPIEGAZIONE
// =====================

function mostraSpiegazione(){


    if(!parolaAttuale){

        return;

    }



    document.getElementById("spiegazione").style.display =
    "block";



    document.getElementById("testoSpiegazione").value =
    parolaAttuale.spiegazione;


}







// =====================
// SALVA SPIEGAZIONE
// =====================

function salvaSpiegazione(){


    let nuova =

    document.getElementById("testoSpiegazione").value;



    fetch(URL_DATABASE,{

        method:"POST",

        body:JSON.stringify({

            id: parolaAttuale.id,

            spiegazione: nuova

        })

    })


    .then(r=>r.text())


    .then(()=>{


        parolaAttuale.spiegazione = nuova;


        alert("Spiegazione salvata");


    })


    .catch(()=>{


        alert("Errore salvataggio");


    });


}