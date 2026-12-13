const gatito = document.getElementById("gatito");
const placar = document.getElementById("placar");
const textoRecorde = document.getElementById("recorde");

let cliques = 0;
let tempo = 10;
let jogando = false;
let cronometro;

let recorde = localStorage.getItem("recorde");
if (recorde == null) {
    recorde = 0;
}
textoRecorde.innerHTML = "Recorde: " + recorde;

gatito.addEventListener("click", function() {
    if (jogando == false) {
        jogando = true;
        cliques = 0;
        tempo = 10;

        cronometro = setInterval(function() {
            tempo = tempo - 1;
            placar.innerHTML = "Cliques: " + cliques + " | Tempo: " + tempo + "s";

            if (tempo == 0) {
                clearInterval(cronometro);
                jogando = false;

                if (cliques > recorde) {
                    recorde = cliques;
                    localStorage.setItem("recorde", recorde);
                    textoRecorde.innerHTML = "Recorde: " + recorde;
                    placar.innerHTML = "NOVO RECORDE! " + cliques + " cliques. Clica de novo pra jogar.";
                }
                else {
                    placar.innerHTML = "Acabou! " + cliques + " cliques. Clica de novo pra jogar.";
                }
            }
        }, 1000);
    }

    if (jogando == true) {
        cliques = cliques + 1;
        placar.innerHTML = "Cliques: " + cliques + " | Tempo: " + tempo + "s";
    }
});
