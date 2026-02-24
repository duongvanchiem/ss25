const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 28 - 12 - 36",
    "Neymar - Forward - 20 - 18 - 34",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Van Dijk - Defender - 5 - 3 - 33"
  ];
  
  function reportByPosition(players) {
  
    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");
    const grouped = players
      .map(p => {
        const [name, position, goals, assists, matches] = p.split(" - ");
        return {
          name,
          position,
          goals: Number(goals),
          assists: Number(assists),
          matches: Number(matches)
        };
      })
      .reduce((acc, player) => {
        if (!acc[player.position]) {
          acc[player.position] = {
            count: 0,
            totalGoals: 0,
            totalAssists: 0,
            totalMatches: 0
          };
        }
        acc[player.position].count++;
        acc[player.position].totalGoals += player.goals;
        acc[player.position].totalAssists += player.assists;
        acc[player.position].totalMatches += player.matches;
  
        return acc;
      }, {});
    Object.entries(grouped).forEach(([position, stats]) => {
  
      const avgPerformance = (
        (stats.totalGoals + stats.totalAssists) / stats.totalMatches
      ).toFixed(2);
  
      console.log(`${position}:`);
      console.log(`- Số cầu thủ: ${stats.count}`);
      console.log(`- Tổng bàn thắng: ${stats.totalGoals}`);
      console.log(`- Tổng kiến tạo: ${stats.totalAssists}`);
      console.log(`- Tổng số trận: ${stats.totalMatches}`);
      console.log(`- Trung bình hiệu suất/trận: ${avgPerformance}`);
      console.log("");
    });
    const totalGoalsAll = Object.values(grouped)
      .reduce((sum, stats) => sum + stats.totalGoals, 0);
  
    console.log("------------------------");
    console.log(`Tổng bàn thắng toàn đội : ${totalGoalsAll}`);
  }
  reportByPosition(players);