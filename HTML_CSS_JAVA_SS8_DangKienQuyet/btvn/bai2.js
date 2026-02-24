const playerNames = [
    "Ronaldo De Lime",
    "Cristiano Ronaldo",
    "David Beckham",
    "Paul Scholes",
    "Casemiro",
    "Rio Ferdinand",
    "Van der sar",
];
function getUpperNames(name){
    return name.map(name => name.toUpperCase())
}
let result = getUpperNames(playerNames)
console.log(result);
