let succes = 0;
let echec = 0;

console.log("--- Système de Gestion des Prolongations ---");

while (true) {
    let reponse = prompt("Y a-t-il une nouvelle demande de prolongation ? (oui/non)");
    
    if (reponse === null || reponse.toLowerCase() === "non") {
        break;
    }

    if (reponse.toLowerCase() === "oui") {
        let lecteur = prompt("Nom du lecteur :");
        let livre = prompt("Titre du livre :");
        let joursActuels = parseInt(prompt("Nombre de jours déjà empruntés (ex: 10) :"));
        let joursSup = parseInt(prompt("Nombre de jours de prolongation souhaités (ex: 5) :"));

        let totalJours = joursActuels + joursSup;

        if (totalJours > 60) {
            alert("Prolongation refusée : Le temps total dépasse le maximum de 60 jours");
            echec++;
        } 
        else if (joursActuels > 45) {
            alert("Prolongation refusée : Déjà emprunté depuis trop longtemps (>45 jours)");
            echec++;
        } 
        else {
            alert("Prolongation réussie !");
            succes++;
        }
    } else {
        alert("Veuillez répondre par 'oui' ou 'non'.");
    }
}

console.log("--- STATISTIQUES DE LA SESSION ---");
console.log("Nombre de prolongations réussies : " + succes);
console.log("Nombre de prolongations échouées : " + echec);
console.log("----------------------------------");

alert("Statistiques finales :\n- Réussites : " + succes + "\n- Échecs : " + echec);