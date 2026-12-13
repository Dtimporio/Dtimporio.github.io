const botaoTopo = document.getElementById("botao-topo");

window.addEventListener("scroll", function() {
  if (window.scrollY > 400) {
    botaoTopo.style.display = "block";
  }
  else {
    botaoTopo.style.display = "none";
  }
});

botaoTopo.addEventListener("click", function() {
  window.scrollTo(0, 0);
});
