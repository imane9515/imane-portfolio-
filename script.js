const themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme") === true) {
        themeBtn.textContent = "Mode clair";
    } else {
        themeBtn.textContent = "Mode nuit";
    }

});