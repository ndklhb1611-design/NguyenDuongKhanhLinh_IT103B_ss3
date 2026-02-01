let nombreRetours = parseInt(prompt("Combien de retours de livres y a-t-il aujourd'hui ?"));
let retardsTotaux = 0;

for (let i = 0; i < nombreRetours; i++) {
    let nomEmprunteur = prompt("Nom de l'emprunteur :");
    let titreLivre = prompt("Titre du livre :");
    let joursEmprunt = parseInt(prompt("Nombre de jours d'emprunt réels :"));

    while (isNaN(joursEmprunt) || joursEmprunt < 1) {
        joursEmprunt = parseInt(prompt("Nombre de jours invalide. Veuillez entrer un nombre entier >= 1 :"));
    }

    if (joursEmprunt <= 14) {
        alert("Retour à temps");
    } else if (joursEmprunt <= 21) {
        alert("Léger retard" + " + " + "Avertissement de pénalité");
        retardsTotaux++;
    } else {
        alert("Retard grave" + " + " + "Nécessite un procès-verbal de pénalité");
        retardsTotaux++;
    }
}

console.log("Total des retours de livres : " + nombreRetours);
console.log("Nombre de retards (>= 15 jours) : " + retardsTotaux);