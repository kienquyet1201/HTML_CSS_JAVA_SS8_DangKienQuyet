const players = [
    "Ronaldo De Lime - Forward - 25 - 15",
    "Cristiano Ronaldo - Forward - 30 - 10",
    "David Beckham - Forward - 18 - 20",
    "Paul Scholes - Midfielder - 8 - 25",
    "Casemiro - Midfielder - 2 - 5",
    "Rio Ferdinand - Defender - 5 - 3",
    "Van der sar - Goalkeeper - 0 - 1",
];
 function reportTopPerformers(minPerformance , players){
    let all = 0
    for(let i = 0 ; i<= players.length-1 ; i++){
        let parts = players[i].split(" - ");
        let name = parts[0];
        let number1 = Number(parts[2]);
        let number2 = Number(parts[3]);
        let sum = number1 + number2;
        if(sum>=minPerformance){
            console.log(name+ ":" + sum);
            all += sum
        }
    }
    console.log(`Tổng hiệu suất : ${tong}`);
    return all
 }
 reportTopPerformers(30, players)