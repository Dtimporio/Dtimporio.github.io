const botao = document.getElementById("botao-tema");

if (localStorage.getItem("tema") == "escuro") {
    document.body.classList.add("escuro");
    botao.innerHTML = '<span class="material-symbols-outlined">light_mode</span>';
}

botao.addEventListener("click", function() {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        localStorage.setItem("tema", "escuro");
        botao.innerHTML = '<span class="material-symbols-outlined">light_mode</span>';
    }
    else {
        localStorage.setItem("tema", "claro");
        botao.innerHTML = '<span class="material-symbols-outlined">dark_mode</span>';
    }
});
