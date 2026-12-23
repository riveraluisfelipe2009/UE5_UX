"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : js
// Date : 16.12.2026

function afficherTab(livre) {
    // livre.forEach(element => {
        const carte = document.createElement("div");
        carte.className = "col-md-3 mb-3";
        carte.innerHTML = `
                <div class="card"><div class="card-body">
                    <h5 class="card-title">${livre.titre}</h5>
                    <p class="card-text">${livre.annee} · ${livre.categorie} . ${livre.budget}</p>
                </div></div>`;
        liste.appendChild(carte);
    // });
}

const form = document.getElementById("monFormulaire");
let erreurTitre = document.getElementById("message titre");
let erreurAnnee = document.getElementById("message annee");
let erreurCategorie = document.getElementById("message categorie");
let erreurBudget = document.getElementById("message budget");
let messageSucces = document.getElementById("message succes");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // bloque l'envoi / le rechargement

    const formData = new FormData(form);

    // … suite du traitement
    messageSucces.textContent = "";
    let titre = formData.get("titre");
    let annee = formData.get("annee");
    let categorie = formData.get("categorie");
    let budget = formData.get("budget");

    if (titre.length < 2) {
        erreurTitre.textContent = "Le titre doit contenir au moins 2 caractères";
        erreurTitre.style.color = "red";
        return;
    }

    if (annee < 1900 && annee > 2027) {
        erreurAnnee.textContent = "L'année doit être entre 1900 et 2027";
        erreurAnnee.style.color = "red";
        return;
    }

    const livreDemande = { titreLivre: titre, anneePublication: annee, categorieLivre: categorie, budgetLivre: budget };
    localStorage.setItem("livreDemande", JSON.stringify(livreDemande));
    erreurTitre.textContent = "";
    erreurAnnee.textContent = "";
    erreurCategorie.textContent = "";
    erreurBudget.textContent = "";
    messageSucces.textContent = "Votre demande a été envoyé avec succes";
    messageSucces.style.color = "green";

    // Lire
    const texte = localStorage.getItem("livreDemande");
    const data = JSON.parse(texte);
    // console.log(data.titreLivre);
    afficherTab(data);
});



