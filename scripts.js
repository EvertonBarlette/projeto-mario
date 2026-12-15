const formulario = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-formulario")
const logo = document.querySelector(".caixa-info-texto-2");

function mostrarForm() {
    formulario.style.left = "50%";
    formulario.style.transform = "translateX(-50%)";
    mascara.style.visibility = "visible";
}

function esconderForm() {
    formulario.style.left = "-340px";
    formulario.style.transform = "translateX(0)"
    mascara.style.visibility = "hidden";
}
