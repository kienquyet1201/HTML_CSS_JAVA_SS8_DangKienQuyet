const players = [
    "Ronaldo De Lime - Forward",
    "Cristiano Ronaldo - Forward",
    "David Beckham - Forward",
    "Paul Scholes - Midfielder",
    "Casemiro - Midfielder",
    "Rio Ferdinand - Defender",
    "Van der sar - Goalkeeper",
];
function filterPlayersByPosition(position , playerslist){
    return playerslist.filter(players => players.includes(position))
}
console.log(filterPlayersByPosition("Midfielder", players));
console.log(filterPlayersByPosition("Forward", players));
