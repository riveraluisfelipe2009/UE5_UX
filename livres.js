"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : json
// Date : 25.11.2026

let tousLivres = [];
let liste = document.getElementById('liste');
let livres = document.getElementById('livres');
let btnfiltre = document.getElementById('romans');

function afficherTab(livre) {
    const carte = document.createElement("div");
    carte.className = "col-md-3 mb-3";
    carte.innerHTML = `
                <div class="card"><div class="card-body">
                    <h5 class="card-title">${livre.titre}</h5>
                    <p class="card-text">${livre.annee} · ${livre.genre}</p>
                </div></div>`;
    liste.appendChild(carte);
}

fetch("livres.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (livres) {
        tousLivres = livres;
        console.log(livres);
        livres.forEach(livre => {
            afficherTab(livre);
        });
    });

livres.addEventListener("click", function () {
    liste.innerHTML = "";
    
    tousLivres.forEach(livre => {
        afficherTab(livre);
    });
})

btnfiltre.addEventListener("click", function () {
    liste.innerHTML = "";

    const recents = tousLivres.filter(function (livre) {
        return livre.genre === "Roman";
    });

    recents.forEach(livre => {
        afficherTab(livre);
    });
});