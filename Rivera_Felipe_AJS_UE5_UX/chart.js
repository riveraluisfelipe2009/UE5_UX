"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : json
// Date : 25.11.2026

let tousLivres = [];

fetch("librairie_du_lac_ventes_2026.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (livres) {
        tousLivres = livres;/////////erreur je crois c ici
    });
console.log(tousLivres);
const graph1 = document.getElementById("graphique1");
const graph2 = document.getElementById("graphique2");

let venteParmois = [];
venteParmois = tousLivres.reduce(function (acc, vente) {
    if (acc[vente.mois] === undefined) {
        acc[vente.mois] = "mois introuvable";
    }
    acc[vente.mois] = acc[vente.mois] + vente.montant;
    return acc;
}, {});

console.table(venteParmois)
let mois = [];

// for (const element of venteParmois) {
//     mois.push(Object.keys(element));
// }


// console.log(mois)

new Chart(graph1, {
    type: "line"
    ,
    data: {
        labels: [],
        datasets: [{
            label: "Ventes par mois en fonction de type de livre",
            data: [Object.values(venteParmois)],
        }],
    },
});

new Chart(graph2, {
    type: "line"
    ,
    data: {
        labels: ['Janvier', 'Février', 'Mars',
            'Avril', 'Mai', 'Juin',
            'Juillet', 'Août', 'Septembre',
            'Octobre', 'Novembre', 'Décembre'],
        datasets: [{
            label: "Ventes 2 en CHF",
            data: [4200, 3800, 5600, 4900, 6300, 7200,
                5900, 8100, 7600, 9500, 8700, 11200],
        }],
    },
});

