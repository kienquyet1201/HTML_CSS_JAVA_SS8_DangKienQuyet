const players = [
    "Ronaldo De Lime - Forward - 25 - 15 - 34",
    "Cristiano Ronaldo - Forward - 30 - 10 - 38",
    "David Beckham - Forward - 18 - 20 - 32",
    "Paul Scholes - Midfielder - 8 - 25 - 35",
    "Casemiro - Midfielder - 2 - 5 - 36",
    "Rio Ferdinand - Defender - 5 - 3 - 33",
    "Van der sar - Goalkeeper - 0 - 1 - 37",
];

function reportByPosition(players) {
    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");
    let group = {};
    let totalTeamGoals = 0;
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split(" - ");
        let pos = parts[1].trim();
        let goals = Number(parts[2]);
        let assists = Number(parts[3]);
        let matches = Number(parts[4]);
        totalTeamGoals += goals;
        if (!group[pos]) {
            group[pos] = {
                count: 0,
                goals: 0,
                assists: 0,
                matches: 0
            };
        }
        group[pos].count++;
        group[pos].goals += goals;
        group[pos].assists += assists;
        group[pos].matches += matches;
    }
    let positions = Object.keys(group); 
    for (let j = 0; j < positions.length; j++) {
        let posName = positions[j];
        let stats = group[posName];
        let avg = ((stats.goals + stats.assists) / stats.matches).toFixed(2);
        console.log(`\n${posName}:`);
        console.log(`- Số cầu thủ: ${stats.count}`);
        console.log(`- Tổng bàn thắng: ${stats.goals}`);
        console.log(`- Tổng kiến tạo: ${stats.assists}`);
        console.log(`- Tổng số trận: ${stats.matches}`);
        console.log(`- Trung bình hiệu suất/trận: ${avg}`);
    }
    console.log(`Tổng bàn thắng toàn đội : ${totalTeamGoals}`);
}
reportByPosition(players);