"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : json
// Date : 25.11.2026

const graph1 = document.getElementById("graphique1");
const graph2 = document.getElementById("graphique2");

new Chart(graph1, {
    type: "line"
    ,
    data: {
        labels: ['Janvier', 'Février', 'Mars',
            'Avril', 'Mai', 'Juin',
            'Juillet', 'Août', 'Septembre',
            'Octobre', 'Novembre', 'Décembre'],
        datasets: [{
            label: "Ventes 1 en CHF",
            data: [1800, 2900, 2400, 3700, 4500, 3900,
                6200, 5800, 7100, 6500, 8900, 10500],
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