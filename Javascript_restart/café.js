// let eau_total = 1000
// let eau_use = 60
// let café_total = 200
// let café_use = 8
// let argent = 0
// let argent_win = 145
// let number_client = 30
// let number_café = 0

// while (eau_total >= 60 && café_total >= 8 && number_client <= 30) {
//     eau_total = (eau_total - eau_use);
//     café_total = (café_total - café_use);
//     number_café = (number_café + 1);
//     argent = (argent + argent_win);
//     console.log("Préparation du café numéro " + number_café);
//     console.log("Café distribué !");
//     console.log("Eau restante :" + eau_total + "ml " + " , Café restant :" + café_total + "g " + " , Argent gagné :" + (argent / 100) + "€");
// }

// console.log("Client servi : " + number_café)

let quantitédeau = 1250
let quantité_de_cafe = 0
let euros = 0
let quantite_total = 160

while (quantitédeau >= 60 && quantite_total >= 8 && quantité_de_cafe <= 30) {
    quantite_total -= 8;
    quantitédeau -= 60;
    euros += 145; //centimes d'euros
    quantité_de_cafe++;

    console.log("Préparation du café" + quantité_de_cafe);

    console.log("Café prêt !");

    console.log("quantité d'eau restante :" + quantitédeau + "ml " + " , quantité de café restante :" + quantite_total + "g " + " , euros générés :" + (euros / 100) + "€");
}
console.log("Total de cafés préparés : " + quantité_de_cafe)

console.log("quantité d'eau restante :" + quantitédeau + "ml " + " , quantité de café restante :" + quantite_total + "g " + " , euros générés :" + (euros / 100) + "€");