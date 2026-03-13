let gladiator1 = {
    name: "Herodote",
    heal_point: 100,
    attack: 25,
    precision: 0.2,
}

let gladiator2 = {
    name: "Thirus",
    heal_point: 150,
    attack: 15,
    precision: 0.7,
}
let gladiator = [gladiator1, gladiator2]
let winner = []

function attack(attacker, defenser) {
    if (attacker.precision > Math.random()) {
        console.log(attacker.name, "attaque. L'attaque a réussi.")
        defenser.heal_point = defenser.heal_point - attacker.attack;
        if (defenser.heal_point < 0) {
            defenser.heal_point = 0;
        }
        console.log("Les point de vie de " + defenser.name + " sont maintenant de " + defenser.heal_point);
    }
    else {
        console.log("L'attaque a echouer.");
    }
}

while (gladiator1.heal_point >= 0 && gladiator2.heal_point >= 0) {
    attack(gladiator1, gladiator2)
    if (gladiator2.heal_point <= 0) {
        break;
    }
    attack(gladiator2, gladiator1)
    if (gladiator1.heal_point <= 0) {
        break
    }
}

gladiator.forEach(function (a) {
    if (a.heal_point > 0)
        winner.push(a.name)
})

console.log("Le vainqueur du combat est :")

winner.forEach(function (a) {
    console.log(a)
})