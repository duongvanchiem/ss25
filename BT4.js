const players = [
    "Messi - Forward - 10",
    "Ronaldo - Forward - 12",
    "Neymar - Forward - 8",
    "De Bruyne - Midfielder - 7",
    "Kante - Midfielder - 3",
    "Van Dijk - Defender - 2",
    "Alisson - Goalkeeper - 0"
  ];
  function getReversedNames(players) {
    const names = players.map(player => player.split(" - ")[0]);
    return names.reverse();
  }
  console.log(getReversedNames(players));