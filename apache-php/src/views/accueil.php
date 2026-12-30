<!DOCTYPE html>
<html lang="fr">
<!-- ENTETE ET RESSOURCES  -->
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accueil</title>
    <!-- Lien fichier de style -->
    <link rel="stylesheet" href="/assets/css/style.css">
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=aref-ruqaa:700" rel="stylesheet" />
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=actor:400" rel="stylesheet" /></head>
<body id='page_accueil'>
    <div id='accueil'>
        <h1>Jeu de Louisag et Sidodo, étoiles montantes du ping pong</h1>
    </div>

    <div id='tableau_score'>
        <h2>Hall of fame</h2>
        <!-- Création d'un tableau pour après le relier au fichier js -->
        <table>
        <td>
            <tr><th>Pseudo</th><th>Temps</th></tr>
        </td>
        <tbody id="scores"></tbody>
    </div>

    <!-- Bouton pour aller au jeu -->
    <div id='jeu'>        
        <button id="bouton_jeu" onclick="window.location.href='jeu'">Aller au jeu</button>
    </div>

    <!-- Lien fichier javascript -->
    <script src="/assets/js/accueil.js"></script>
</body>
</html>