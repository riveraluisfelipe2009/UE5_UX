"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : json
// Date : 25.11.2026

fetch('films.json')
    .then(function (films) {
        for (const film of films) {
            const carte = document.createElement("div");
            carte.className = "col-md-3 mb-3";
            carte.innerHTML = `
                <div class="card"><div class="card-body">
                    <h5 class="card-title">${film.titre}</h5>
                    <p class="card-text">${film.annee} · ${film.genre}</p>
                </div></div>`;
            liste.appendChild(carte);
        }
    });