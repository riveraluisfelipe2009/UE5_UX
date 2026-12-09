"use strict";
// Nom Prénom : Rivera Alonzo Luis Felipe
// classe : I.FDA-P2A
// Objectif du projet : json
// Date : 2.12.2026

let toutesMeteos = []


//phase A
console.log("---------phase A---------")
fetch("meteo.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (meteo) {
        toutesMeteos = meteo
        const total = meteo.reduce(function (acc, pluie) {
            return acc + pluie.pluie_mm;
        }, 0)
        console.log(total);
    });

//phase B
console.log("---------phase B---------")
// const parVille = toutesMeteos.reduce(function (acc, pluie) {
//     if (acc[pluie.ville] === undefined) {
//         acc[pluie.ville] = 0;
//     }
//     acc[pluie.ville] = acc[pluie.ville] + pluie.pluie_mm;
//     return acc;
// }, {});
// console.log(parVille);
fetch("meteo.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (meteo) {
        const parVille = meteo;
        for (meteo of pluie) {
            if (parVille[pluie.ville] === undefined) {
                parVille[pluie.ville] = 0; // la ville n'existe pas encore
            }
            parVille[pluie.ville] = parVille[pluie.ville] + pluie.pluie_mm;
        }
    });
