const players = [
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 28 - 12",
    "Neymar - Forward - 20 - 18",
    "De Bruyne - Midfielder - 10 - 23",
    "Kante - Midfielder - 3 - 5",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1"
  ];
  
  function reportTopPerformers(minPerformance, players) {
    const qualified = players
      .map(player => {
        const parts = player.split(" - ");
        const name = parts[0];
        const goals = Number(parts[2]);
        const assists = Number(parts[3]);
        const performance = goals + assists;
        return { name, performance };
      })
      .filter(player => player.performance >= minPerformance);
    qualified
      .map(player => `${player.name}: ${player.performance}`)
      .forEach(line => console.log(line));
    const total = qualified
      .map(player => player.performance)
      .reduce((sum, perf) => sum + perf, 0);
    console.log(`Tổng hiệu suất: ${total}`);
    return total;
  }
  reportTopPerformers(30, players);