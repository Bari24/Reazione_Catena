let paroleDisponibili = [];
let parolaAttuale = null;

let raddoppioAttivo = false;

let ultimeParole = [];




// VIENE CHIAMATA DA database.js

function inizializzaGioco(){

    creaNumeroCategorie();

    creaCategorie();

}








// CREA NUMERO CATEGORIE

function creaNumeroCategorie(){


    let categorie = [
        ...new Set(parole.map(p => p.categoria))
    ];



    let select =
    document.getElementById("numeroCategorie");



    select.innerHTML = "";



    for(let i = 1; i <= categorie.length; i++){


        let option =
        document.createElement("option");


        option.value = i;


        option.textContent = i;


        select.appendChild(option);


    }


}









// CREA MENU CATEGORIE

function creaCategorie(){


    let numero =
    document.getElementById("numeroCategorie").value;



    let div =
    document.getElementById("categorie");



    div.innerHTML = "";



    let categorie =
    [...new Set(parole.map(p => p.categoria))];




    for(let i = 0; i < numero; i++){


        let titolo =
        document.createElement("p");


        titolo.textContent =
        "Categoria " + (i + 1);



        div.appendChild(titolo);




        let select =
        document.createElement("select");


        select.className =
        "categoriaSelect";




        categorie.forEach(categoria => {


            let option =
            document.createElement("option");


            option.value = categoria;


            option.textContent = categoria;


            select.appendChild(option);


        });




        div.appendChild(select);


    }


}









// AVVIA GIOCO

function iniziaPartita(){


    let selezionate = [];



    document
    .querySelectorAll(".categoriaSelect")
    .forEach(select => {


        selezionate.push(select.value);


    });





    paroleDisponibili =
    parole.filter(parola =>


        selezionate.includes(parola.categoria)


    );





    if(paroleDisponibili.length === 0){


        alert("Nessuna parola trovata");


        return;


    }





    document.getElementById("configurazione")
    .style.display = "none";



    document.getElementById("gioco")
    .style.display = "block";



    ultimeParole = [];



    nuovaParola();


}









// ESTRAE PAROLA

function nuovaParola(){



    let disponibili;



    if(raddoppioAttivo){


        disponibili =
        paroleDisponibili.filter(p =>


            String(p.raddoppio)
            .trim()
            .toUpperCase() === "SI"


        );


    }

    else{


        disponibili =
        paroleDisponibili.filter(p =>


            String(p.raddoppio)
            .trim()
            .toUpperCase() !== "SI"


        );


    }





    if(disponibili.length === 0){


        alert("Nessuna parola disponibile");


        raddoppioAttivo = false;


        return;


    }







    let scelta;



    do{


        scelta =
        disponibili[
            Math.floor(
                Math.random() * disponibili.length
            )
        ];



    }while(

        ultimeParole.includes(scelta.id)

        && disponibili.length > 1

    );





    parolaAttuale = scelta;




    ultimeParole.push(
        parolaAttuale.id
    );



    if(ultimeParole.length > 5){


        ultimeParole.shift();


    }






    document.getElementById("parola")
    .textContent =
    parolaAttuale.parola;






    document.getElementById("spiegazione")
    .style.display =
    "none";





    raddoppioAttivo = false;



    document.getElementById("raddoppioStato")
    .textContent = "";



}









// RADDOPPIO

function attivaRaddoppio(){


    raddoppioAttivo = true;



    document.getElementById("raddoppioStato")
    .textContent =
    "RADDOPPIO ATTIVO";


}









// MOSTRA SPIEGAZIONE

function mostraSpiegazione(){


    document.getElementById("spiegazione")
    .style.display =
    "block";



    document.getElementById("testoSpiegazione")
    .value =
    parolaAttuale.spiegazione || "";


}









// SALVA SPIEGAZIONE

function modificaSpiegazione(){



    let nuovaSpiegazione =

    document.getElementById("testoSpiegazione")
    .value;





    fetch(URL_DATABASE,{


        method:"POST",


        mode:"no-cors",


        headers:{


            "Content-Type":"application/json"


        },


        body:JSON.stringify({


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



    .catch(error=>{


        console.error(error);


        alert("Errore salvataggio");


    });


}