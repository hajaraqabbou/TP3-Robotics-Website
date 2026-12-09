
const formulaire = document.getElementById("formContact");

if (formulaire) {
    formulaire.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("resultat").textContent =
            "Formulaire validé. Aucun message envoyé (démonstration).";
    });
}
