const porta = document.getElementById("porta");
const video = document.getElementById("video");

let aberta = false;

porta.addEventListener("click", abrirGaragem);

function abrirGaragem(){

    if(aberta){
        return;
    }

    aberta = true;

    porta.style.transform = "translateY(-100%)";

    setTimeout(() => {

        video.style.display = "block";

        video.play();

    },2000);

}