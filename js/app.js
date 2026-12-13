document.addEventListener("DOMContentLoaded", function () {

  const bouton = document.getElementById("discoverBtn");
  const message = document.getElementById("message");

  bouton.addEventListener("click", function () {
    message.textContent = "Bienvenue dans BIKPI GLOBAL ! Ton avenir commence ici.";
  });

});