"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : json
// Date : 25.11.2026

fetch("librairie_du_lac_ventes_2026.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (ventes) {

        let ventesMois = [];
        let ventesRomans = [];
        let ventesBD = [];

        for (let i = 0; i < ventes.length; i++) {
            let livre = ventes[i];

            if (livre.categorie === "Romans") {
                ventesMois.push(livre.mois);
                ventesRomans.push(livre.montant);
            }
        }

        new Chart(document.getElementById('graphique1'),
            {
                type: 'line',
                data:
                {
                    labels: ventesMois,
                    datasets: [{
                        label: 'Romans',
                        data: ventesRomans,
                        borderColor: 'blue',
                    }]
                }
            });
    });


fetch("librairie_du_lac_ventes_2026.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (ventes) {

        let ventesMois = [];
        let ventesRomans = [];
        let ventesBD = [];

        for (let i = 0; i < ventes.length; i++) {
            let livre = ventes[i];

            if (livre.categorie === "BD") {
                ventesBD.push(livre.montant);
                ventesMois.push(livre.mois);
            }
        }

        new Chart(document.getElementById("graphique2"),
            {
                type: 'line',
                data:
                {
                    labels: ventesMois,
                    datasets: [{
                        label: 'BD',
                        data: ventesBD,
                        borderColor: 'blue',
                    }]
                }
            });

    });