// Portal de Notícias — carrossel de destaques + busca que filtra as notícias

var slideItem = 0;

window.onload = function () {
    ajustarLarguraSlides();
    setInterval(passarSlide, 2000);
    ativarBusca();
};

window.onresize = function () {
    ajustarLarguraSlides();
    mostrarSlide(slideItem);
};

function ajustarLarguraSlides() {
    var slideshow = document.getElementById("slideshow");
    if (!slideshow) return;
    var largura = slideshow.offsetWidth;
    var slides = document.getElementsByClassName("slide");
    for (var i = 0; i < slides.length; i++) {
        slides[i].style.width = largura + "px";
    }
}

function mostrarSlide(posicao) {
    var slideshow = document.getElementById("slideshow");
    var area = document.getElementsByClassName("slideshowarea")[0];
    if (!slideshow || !area) return;
    area.style.marginLeft = "-" + (slideshow.offsetWidth * posicao) + "px";
}

function passarSlide() {
    var total = document.getElementsByClassName("slide").length;
    slideItem = (slideItem + 1) % total;
    mostrarSlide(slideItem);
}

function mudarSlide(posicao) {
    slideItem = posicao;
    mostrarSlide(slideItem);
}

// Busca do topo: filtra os itens de notícia conforme o texto digitado.
// Ignora acentos e maiúsculas/minúsculas para facilitar a busca.
function ativarBusca() {
    var campo = document.getElementsByClassName("topobusca")[0];
    if (!campo) return;

    campo.addEventListener("input", function () {
        var termo = normalizar(campo.value.trim());
        var itens = document.getElementsByClassName("noticia_item");

        for (var i = 0; i < itens.length; i++) {
            var texto = normalizar(itens[i].textContent);
            itens[i].style.display = texto.indexOf(termo) !== -1 ? "" : "none";
        }
    });
}

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}
