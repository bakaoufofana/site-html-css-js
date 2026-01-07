document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("contactForm");
    let erreur = document.getElementById("erreur");

    if (!erreur) {
        console.error("❌ Élément #erreur introuvable dans le HTML");
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let nom = document.getElementById("nom").value;
        let email = document.getElementById("email").value;
        let niveau = document.getElementById("niveau").value;

        erreur.textContent = "";
        erreur.style.color = "red";

        if (nom === "") {
            erreur.textContent = "❌ Le nom est obligatoire";
            return;
        }

        if (email === "") {
            erreur.textContent = "❌ L'email est obligatoire";
            return;
        }

        if (!email.includes("@")) {
            erreur.textContent = "❌ Email invalide";
            return;
        }

        if (niveau === "") {
            erreur.textContent = "❌ Veuillez choisir un niveau";
            return;
        }

        erreur.style.color = "green";
        erreur.textContent = "✅ Formulaire envoyé avec succès !";
    });

});
