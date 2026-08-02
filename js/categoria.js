const URL_DATABASE = "https://script.google.com/macros/s/AKfycbwpRK2AIwnKMXNU17JWdHHQesWAJXU1sfaoQ5G-8-bKp82V96aYs0O-EXRfn9WQITc/exec";


let parole = [];
let paroleDisponibili = [];
let parolaAttuale;


// Carica parole dal Google Foglio
fetch(URL_DATABASE)
.then(response => response.json())
.then(data => {

    console.log(data);

    parole = data;

    creaCategorie();

})
.catch(error => {

    console.log("Errore database:", error);

});


// Crea i menu delle categorie
function creaCategorie(){

    let numero = document.getElementById("numeroCategorie").value;

    let div = document.getElementById("categorie");

    div.innerHTML = "";


    let categorie = [...new Set(parole.map(p => p.categoria))];


    for(let i = 0; i < numero; i++){

        let titolo = document.createElement("p");
        titolo.textContent = "Categoria " + (i + 1);

        div.appendChild(titolo);


        let select = document.createElement("select");

        select.className = "categoriaSelect";


        categorie.forEach(categoria => {

            let option = document.createElement("option");

            option.value = categoria;
            option.textContent = categoria;

            select.appendChild(option);

        });


        div.appendChild(select);

    }

}



// Inizia partita
function iniziaPartita(){

    let selezionate = [];


    document.querySelectorAll(".categoriaSelect")
    .forEach(select => {

        selezionate.push(select.value);

    });


    console.log("Categorie selezionate:", selezionate);
    console.log("Parole disponibili prima filtro:", parole);


    paroleDisponibili = parole.filter(parola =>
        selezionate.includes(parola.categoria)
    );


    console.log("Parole trovate:", paroleDisponibili);


    if(paroleDisponibili.length === 0){

        alert("Nessuna parola trovata per questa categoria");
        return;

    }


    document.getElementById("configurazione").style.display = "none";

    document.getElementById("gioco").style.display = "block";


    nuovaParola();

}



// Estrae parola casuale
function nuovaParola(){

    let indice = Math.floor(Math.random() * paroleDisponibili.length);


    parolaAttuale = paroleDisponibili[indice];


    document.getElementById("parola").textContent =
    parolaAttuale.parola;


    document.getElementById("spiegazione").style.display = "none";

}



// Mostra spiegazione
function mostraSpiegazione(){

    document.getElementById("spiegazione").style.display = "block";

    document.getElementById("testoSpiegazione").value =
    parolaAttuale.spiegazione || "";


}

function modificaSpiegazione(){


    let nuova =

    document.getElementById("testoSpiegazione")
    .value;



    fetch(URL_DATABASE, {


        method:"POST",


        mode:"no-cors",


        headers:{


            "Content-Type":"application/json"


        },


        body:JSON.stringify({


            id: parolaAttuale.id,


            spiegazione: nuova


        })


    })


    .then(()=>{


        parolaAttuale.spiegazione = nuova;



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