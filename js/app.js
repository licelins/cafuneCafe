// DARKMODE ----------------------

const buttonDarkmode = document.getElementById("button_darkmode");
const iconDarkmode = document.getElementById("darkmode");

buttonDarkmode.addEventListener("click", function() {
    const isAtivo = document.body.classList.toggle("dark-mode");

    if (isAtivo) {
        iconDarkmode.src = "../img/svg/moon-stars.svg"
    } else {
        iconDarkmode.src = "../img/svg/moon-stars-fill.svg"
    }
});
