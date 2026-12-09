"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : json
// Date : 25.11.2026

const graph1 = document.getElementById("graphique1");
const graph2 = document.getElementById("graphique2");

new Chart(graph1, {
    type: "bar"
    ,
    data: {
        labels: ["Lundi"
            ,
            "Mardi"
            ,
            "Mercredi"
            ,
            "Jeudi"
            ,
            "Vendredi"],
        datasets: [{
            label: "Ventes 1"
            ,
            data: [12, 19, 7, 15, 10],
        }],
    },
});

new Chart(graph2, {
    type: "bar"
    ,
    data: {
        labels: ["Lundi"
            ,
            "Mardi"
            ,
            "Mercredi"
            ,
            "Jeudi"
            ,
            "Vendredi"],
        datasets: [{
            label: "Ventes 2"
            ,
            data: [12, 19, 7, 15, 10],
        }],
    },
});