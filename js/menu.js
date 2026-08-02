window.addEventListener("DOMContentLoaded", () => {


    let tastoHome = document.createElement("button");


    tastoHome.innerHTML = "←";


    tastoHome.className = "homeButton";


    tastoHome.onclick = function(){

        window.location.href = "index.html";

    };


    document.body.appendChild(tastoHome);


});