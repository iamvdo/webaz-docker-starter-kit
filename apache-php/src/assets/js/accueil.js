//RECUPERER ET AFFICHER LE SCORE
function afficherScore() {
  fetch("/api/score")
    .then((response) => response.json())
    .then((scores) => {
      const tbody = document.getElementById("scores");
      tbody.innerHTML = "";

      scores.forEach((score, index) => {
        const ligne = tbody.insertRow();
        ligne.insertCell().textContent = index + 1;
        ligne.insertCell().textContent = score.pseudo;
        ligne.insertCell().textContent = score.temps;
      });
    });
}

afficherScore();
