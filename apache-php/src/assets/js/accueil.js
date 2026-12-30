//RECUPERER ET AFFICHER LE SCORE
//Fonction pour convertir le temps en secondes en temps en minutes
function SecToMin(secondes) {
  const min = Math.floor(secondes / 60);
  const sec = Math.floor(secondes % 60);

  const minformat = String(min).padStart(2, "0");
  const secformat = String(sec).padStart(2, "0");

  return minformat + ":" + secformat;
}

//Fonction pour récupérer la table sql de score et l'afficher dans un tableau
function afficherScore() {
  fetch("/api/score")
    .then((response) => response.json())
    .then((scores) => {
      const tbody = document.getElementById("scores");
      console.log(tbody);
      tbody.innerHTML = "";

      scores.forEach((score) => {
        const ligne = tbody.insertRow();
        ligne.insertCell().textContent = score.pseudo;
        ligne.insertCell().textContent = SecToMin(score.temps);
      });
    });
}

afficherScore();
