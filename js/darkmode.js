// DARKMODE ----------------------

const buttonDarkmode = document.getElementById("button_darkmode");
const iconDarkmode = document.getElementById("darkmode");
const iconLogo = document.getElementById("logo");

buttonDarkmode.addEventListener("click", function() {
    const isAtivo = document.body.classList.toggle("dark-mode");

    if (isAtivo) {
        iconDarkmode.src = "../img/svg/moon-stars.svg"
        iconLogo.src = "../img/logoDarkmode.png"
    } else {
        iconDarkmode.src = "../img/svg/moon-stars-fill.svg"
        iconLogo.src = "../img/logo.png"
    }
});
