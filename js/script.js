let dark = document.getElementById("darkMode");
let light = document.getElementById("lightMode");
let blue = document.getElementById("blueMode");

let body = document.body;

dark.addEventListener("click", function () {
    body.classList.add("dark");
    body.classList.remove("blue", "light");
})

light.addEventListener("click", function () {
    body.classList.add("light");
    body.classList.remove("blue", "dark");
})

blue.addEventListener("click", function () {
    body.classList.add("blue");
    body.classList.remove("dark", "light");
})