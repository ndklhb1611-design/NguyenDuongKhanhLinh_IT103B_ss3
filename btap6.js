let totalGeneral = 0;
let plaintesGraves = 0;
let plaintesMoyennes = 0;
let plaintesLegeres = 0;
let suggestions = 0;
let compliments = 0;

while (true) {
    let reponse = prompt("Y a-t-il une nouvelle plainte ou un nouveau commentaire ? (oui/non)");

    if (reponse === null || reponse.toLowerCase() !== "oui") {
        break;
    }

    let nomLecteur = "";
    while (nomLecteur.trim() === "") {
        nomLecteur = prompt("Nom du lecteur (obligatoire) :");
    }

    let codeCarte = prompt("Numéro de carte du lecteur (optionnel) :");
    let type = parseInt(prompt("Type de retour :\n1 = Plainte / Réclamation\n2 = Suggestion d'amélioration\n3 = Commentaire positif / Compliment"));
    let contenu = prompt("Description courte du retour :");

    totalGeneral++;

    if (type === 1) {
        let severite = parseInt(prompt("Niveau de gravité (1 = Léger, 2 = Moyen, 3 = Grave) :"));

        if (severite === 3) {
            plaintesGraves++;
            console.log("→ Transfert immédiat à la direction - Plainte grave");
            alert("Action : Transfert immédiat à la direction (Urgent)");
        } 
        else if (severite === 2) {
            plaintesMoyennes++;
            console.log("→ Enregistré, sera traité dans la journée - Plainte moyenne");
            alert("Action : Traitement prévu avant la fin de journée");
        } 
        else {
            plaintesLegeres++;
            console.log("→ Traitement immédiat au guichet - Plainte légère");
            alert("Action : Résolution immédiate au comptoir");
        }
    } 
    else if (type === 2) {
        suggestions++;
        console.log("→ Merci ! Suggestion enregistrée dans le registre des idées");
        alert("Action : Suggestion notée avec succès");
    } 
    else if (type === 3) {
        compliments++;
        console.log("→ Merci pour votre retour positif !");
        alert("Action : Compliment enregistré");
    }
}

console.log("--- RAPPORT DÉTAILLÉ DE FIN DE SERVICE ---");
console.log("Nombre total de retours traités : " + totalGeneral);
console.log("- Plaintes graves (Niveau 3) : " + plaintesGraves);
console.log("- Plaintes moyennes (Niveau 2) : " + plaintesMoyennes);
console.log("- Plaintes légères (Niveau 1) : " + plaintesLegeres);
console.log("- Suggestions d'amélioration : " + suggestions);
console.log("- Commentaires positifs : " + compliments);
console.log("------------------------------------------");

alert("Synthèse du service :\nTotal : " + totalGeneral + 
      "\nGraves : " + plaintesGraves + 
      "\nMoyennes : " + plaintesMoyennes + 
      "\nLégères : " + plaintesLegeres + 
      "\nSuggestions : " + suggestions + 
      "\nPositifs : " + compliments);