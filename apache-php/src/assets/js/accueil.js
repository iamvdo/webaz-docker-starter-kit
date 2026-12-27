function afficherScore() {
  fetch("/api/score")
    .then((response) => JSON.stringify(response.json()))
    .then((data) => {
      console.log("Score enregistré", data);
    });
}

afficherScore();
