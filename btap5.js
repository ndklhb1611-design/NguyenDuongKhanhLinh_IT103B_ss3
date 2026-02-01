let totalTraites = 0;
let totalSucces = 0;
let totalRefus = 0;
let totalEnAttente = 0;

while (true) {
    let continuer = prompt("Y a-t-il une nouvelle demande de réservation ? (oui/non)");

    if (continuer === null || continuer.toLowerCase() !== "oui") {
        break;
    }

    let nomLecteur = prompt("Nom du lecteur :");
    let codeLivre = prompt("Code du livre :");
    let titreLivre = prompt("Titre du livre (référence) :");
    let joursAttente = parseInt(prompt("Nombre de jours d'attente prévus (ex: 15) :"));
    let priorite = parseInt(prompt("Niveau de priorité :\n1 = Étudiant\n2 = Enseignant/Chercheur\n3 = Personnel/Spécial"));

    totalTraites++;

    if (joursAttente > 45) {
        totalRefus++;
        console.log("Résultat : Refusé - Temps d'attente trop long (>45 jours)");
        alert("Refusé : Temps d'attente trop long (>45 jours)");
    } 
    else if (priorite === 3) {
        totalSucces++;
        console.log("Résultat : Réservation réussie - Priorité spéciale la plus élevée");
        alert("Succès : Priorité spéciale la plus élevée");
    } 
    else if (priorite === 2 && joursAttente <= 30) {
        totalSucces++;
        console.log("Résultat : Réservation réussie - Priorité enseignant/chercheur");
        alert("Succès : Priorité enseignant/chercheur");
    } 
    else if (priorite === 1 && joursAttente <= 21) {
        totalSucces++;
        console.log("Résultat : Réservation réussie - Étudiant");
        alert("Succès : Réservation normale enregistrée");
    } 
    else {
        totalEnAttente++;
        console.log("Résultat : Réservation temporaire - En attente de révision supplémentaire");
        alert("Temporaire : En attente de révision supplémentaire");
    }
}

console.log("--- RAPPORT DE FIN DE SESSION ---");
console.log("Total des demandes traitées : " + totalTraites);
console.log("Nombre de réservations réussies : " + totalSucces);
console.log("Nombre de réservations refusées : " + totalRefus);
console.log("Nombre de réservations en attente : " + totalEnAttente);
console.log("---------------------------------");

alert("Rapport Final :\n- Total traités : " + totalTraites + 
      "\n- Succès : " + totalSucces + 
      "\n- Refus : " + totalRefus + 
      "\n- En attente : " + totalEnAttente);