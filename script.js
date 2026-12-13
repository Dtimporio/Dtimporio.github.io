const hoje = new Date();
let idade = hoje.getFullYear() - 2003;

if (hoje.getMonth() < 1 || (hoje.getMonth() == 1 && hoje.getDate() < 21)) {
    idade = idade - 1;
}

document.getElementById("idade").innerHTML = idade;

const legendas = [
    "Literalmente o autor",
    "O autor depois de Sistemas Operacionais",
    "O autor às 3 da manhã no plantão do hotel",
    "O autor esperando o código compilar",
    "O autor vendo a nota da prova",
    "O autor depois de uma ranqueada no LoL"
];

let numero = Math.floor(Math.random() * legendas.length);
document.getElementById("legenda").innerHTML = legendas[numero];

const botaoSecreto = document.getElementById("botao-secreto");
const textoSecreto = document.getElementById("texto-secreto");

botaoSecreto.addEventListener("click", function() {
  textoSecreto.innerHTML = "Saudades Isa...";
  textoSecreto.style.display = "block";

  setTimeout(function() {
    textoSecreto.style.display = "none";
  }, 3000);
});

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;
    let resposta = document.getElementById("resposta");

    if (nome == "" || mensagem == "") {
        resposta.innerHTML = "Preenche tudo ai né...";
    }
    else {
        resposta.innerHTML = "Valeu, " + nome + "! Spoiler: esse site não tem servidor, então ninguém vai ler isso. Se for sério, me chama no Instagram.";
        formulario.reset();
    }
});
