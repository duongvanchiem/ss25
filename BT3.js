const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper"
  ];
  function filterPlayersByPosition(position, players) {
    return players.filter(function(player) {
      const playerPosition = player.split(" - ")[1];
      return playerPosition === position;
    });
  }
  console.log(filterPlayersByPosition("Midfielder", players));
  console.log(filterPlayersByPosition("Forward", players));