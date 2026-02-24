const players = [
    "Ronaldo De Lime - Forward",
    "Cristiano Ronaldo - Forward",
    "David Beckham - Forward",
    "Paul Scholes - Midfielder",
    "Casemiro - Midfielder",
    "Rio Ferdinand - Defender",
    "Van der sar - Goalkeeper",
];
function getReversedNames(result) {
    let newName = []
    for (let i = result.length - 1; i >= 0; i--) {
        let name = result[i].split("-")[0].trim();
        newName.push(name)
    }
    return newName
}
let resul = getReversedNames(players)
console.log(result);
