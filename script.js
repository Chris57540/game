let numSec = Math.floor(Math.random()*10) + 1;
console.log(numSec);

function start() {

let palpite = parseInt(document.getElementById("chute").value);

if(numSec == palpite){
    document.getElementById("batata").innerText = "acertou impressionante";
    document.getElementById("cabra").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCj4VkrT2-SVGAAc5ccSAMUFvbO1m41WW6Eg&s";
    acerto.currentTime = 0;
    acerto.play();
} else {
    document.getElementById("batata ").innerText = "errou";
    document.getElementById("cabra").src = "https://thumbs.dreamstime.com/b/loser-88065765.jpg";
    erro.play();
}
}