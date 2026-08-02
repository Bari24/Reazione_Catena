let parolaAttuale = null;

let ultimeParole = [];

let raddoppioAttivo = false;

let parolePronte = false;


// ==============================
// CONTROLLO DATABASE
// ==============================

function controllaDatabase(){


    if(typeof parole !== "undefined" && parole.length > 0){


        parolePronte = true;


        console.log(
            "Database caso pronto:",
            parole
        );


    }else{


        setTimeout(
            controllaDatabase,
            200
        );


    }


}


controllaDatabase();







// ==============================
// NUOVA PAROLA
// ==============================

function nuovaParola(){


    if(!parolePronte){

        alert("Database non ancora caricato");
        return;

    }



    let disponibili;



    if(raddoppioAttivo){


        disponibili = parole.filter(p =>

            String(p.raddoppio)
            .trim()
            .toUpperCase() === "SI"

        );


    }else{


        disponibili = parole.filter(p =>

            String(p.raddoppio)
            .trim()
            .toUpperCase() !== "SI"

        );


    }



    if(disponibili.length === 0){

        alert("Nessuna parola disponibile");
        return;

    }



    let scelta;


    do{


        scelta = disponibili[
            Math.floor(Math.random()*disponibili.length)
        ];


    }while(

        ultimeParole.includes(scelta.id)

        && disponibili.length > 1

    );



    parolaAttuale = scelta;



    ultimeParole.push(parolaAttuale.id);



    if(ultimeParole.length > 5){

        ultimeParole.shift();

    }



    document.getElementById("parola")
    .textContent =
    parolaAttuale.parola;



    document.getElementById("spiegazione")
    .style.display =
    "none";



    if(raddoppioAttivo){


        document.getElementById("raddoppioStato")
        .textContent =
        "RADDOPPIO";


    }else{


        document.getElementById("raddoppioStato")
        .textContent =
        "";


    }



    raddoppioAttivo = false;


}







// ==============================
// RADDOPPIO
// ==============================

function attivaRaddoppio(){


    raddoppioAttivo = true;



    document.getElementById("raddoppioStato")
    .textContent =
    "RADDOPPIO ATTIVO";


}







// ==============================
// SPIEGAZIONE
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



    let nuova =

    document.getElementById("testoSpiegazione")
    .value;



    fetch(URL_DATABASE,{

        method:"POST",

        mode:"no-cors",

        headers:{

            "Content-Type":
            "application/json"

        },


        body:JSON.stringify({

            id:
            parolaAttuale.id,

            spiegazione:
            nuova

        })


    })



    .then(()=>{


        parolaAttuale.spiegazione = nuova;



        document.body.classList.add(
            "salvato"
        );



        setTimeout(()=>{


            document.body.classList.remove(
                "salvato"
            );


        },3000);



    });



}