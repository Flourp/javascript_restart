// // let pomme = ["Pomme Rouge", "Pomme Rouge", "Pomme Rouge", "Pomme Rouge", "Pomme Rouge", "Pomme Verte", "Pomme Verte", "Pomme Verte", "Pomme Jaune", "Pomme Jaune"]
// // let pomme_rouge = 0
// // let pomme_verte = 0
// // let pomme_jaune = 0

// // pomme.forEach(function (a) {
// //     if (a == "Pomme Rouge") {
// //         pomme_rouge = pomme_rouge + 1;
// //     } else if (a == "Pomme Verte") {
// //         pomme_verte = pomme_verte + 1;
// //     } else if (a == "Pomme Jaune") {
// //         pomme_jaune = pomme_jaune + 1;
// //     }
// // })

// // console.log(pomme_rouge)
// // console.log(pomme_verte)
// // console.log(pomme_jaune)

// let student1 = {
//     name: "Romain",
//     age: 19,
//     sentMsg: false,
// }
// let student2 = {
//     name: "Xavier",
//     age: 20,
//     sentMsg: false,
// }
// let student3 = {
//     name: "Louis",
//     age: 17,
//     sentMsg: false,
// }
// let student4 = {
//     name: "Louise",
//     age: 16,
//     sentMsg: false,
// }
// let liste_msg = []

// let liste_student = [student1, student2, student3, student4]

// liste_student.forEach(function (a) {
//     if (a.age >= 18)
//         sentMsg = true
//     else
//         liste_msg.push(a.name)

// })

// console.log("Tous les messages ont été envoyés, sauf aux personnes mineures suivantes :")

// liste_msg.forEach(function (a) {
//     console.log(a)
// })

// let gladiator1 = {
//     name: "Herodote",
//     heal_point: 100,
//     attack: 25,
//     precision: 0.6,
// }

// let gladiator2 = {
//     name: "Thirus",
//     heal_point: 150,
//     attack: 15,
//     precision: 0.7,
// }
// let gladiator = [gladiator1, gladiator2]
// let winner = []

// function attack(attacker, defenser) {
//     if (attacker.precision > Math.random()) {
//         console.log("L'attaque a réussi.")
//         defenser.heal_point = defenser.heal_point - attacker.attack;
//         if (defenser.heal_point < 0) {
//             defenser.heal_point = 0;
//         }
//         console.log("Les point de vie de " + defenser.name + " sont maintenant de " + defenser.heal_point);
//     }
//     else {
//         console.log("L'attaque a echouer.");
//     }
// }

// while (gladiator1.heal_point > 0 && gladiator2.heal_point > 0) {
//     attack(gladiator1, gladiator2)
//     if (gladiator1.heal_point <= 0)
//         break
//     attack(gladiator2, gladiator1)
//     if (gladiator2.heal_point <= 0)
//         break
// }

// gladiator.forEach(function (a) {
//     if (a.heal_point > 0)
//         winner.push(a.name)
// })

// console.log("Le vainqueur du combat est :")

// winner.forEach(function (a) {
//     console.log(a)
// })



