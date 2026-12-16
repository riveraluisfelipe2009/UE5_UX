"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : js
// Date : 16.12.2026

const form = document.getElementById("monFormulaire");
let erreurTitre = document.getElementById("message titre");
let erreurAnnee = document.getElementById("message annee");
let erreurCategorie = document.getElementById("message categorie");
let erreurBudget = document.getElementById("message budget");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // bloque l'envoi / le rechargement

    const formData = new FormData(form);

    // … suite du traitement
    let titre = formData.get("titre");
    let annee = formData.get("annee");
    let categorie = formData.get("categorie");
    let budget = formData.get("budget");

    if (titre.length < 2 ) {
        erreurTitre.textContent = "Le titre doit contenir au moins 2 caractères";
        erreurTitre.style.color = "red";
    }

    if (annee < 1900 && annee > 2027) {
        erreurAnnee.textContent = "L'année doit être entre 1900 et 2027";
        erreurAnnee.style.color = "red";
    }

    
});
