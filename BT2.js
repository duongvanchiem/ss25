const players = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson"
  ];
  function getUpperNames(playerNames) {
    const upperNames = playerNames.map(function(name) {
      return name.toUpperCase();
    });
    
    return upperNames;
  }
  console.log(getUpperNames(players));