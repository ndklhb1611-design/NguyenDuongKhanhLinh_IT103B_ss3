let totalLivres = 0;
let livresPerdus = 0;
let livresEpuises = 0;
let stockEleve = 0;
let stockNormal = 0;

while (true) {
    let continuer = prompt("Continuer l'inventaire du livre suivant ? (oui/non)");
    
    if (continuer === null || continuer.toLowerCase() !== "oui") {
        break;
    }

    let code = "";
    while (code.trim() === "") {
        code = prompt("Code du livre (obligatoire) :");
    }

    let titre = prompt("Titre du livre :");
    let quantite = parseInt(prompt("Quantité réelle en stock (nombre >= 0) :"));
    let statut = parseInt(prompt("État (1: Normal, 2: Perdu) :"));

    totalLivres++;

    if (statut === 2) {
        livresPerdus++;
        alert("Classification : Livre perdu");
    } 
    else if (statut === 1 && quantite === 0) {
        livresEpuises++;
        alert("Classification : Livre épuisé (en système)");
    } 
    else if (statut === 1 && quantite >= 10) {
        stockEleve++;
        alert("Classification : Stock élevé");
    } 
    else if (statut === 1 && quantite >= 1 && quantite <= 9) {
        stockNormal++;
        alert("Classification : Stock normal");
    }
}

console.log("--- RAPPORT D'INVENTAIRE ---");
console.log("Total des livres inventoriés : " + totalLivres);
console.log("Nombre de livres perdus : " + livresPerdus);
console.log("Nombre de livres épuisés : " + livresEpuises);
console.log("Livres en stock élevé : " + stockEleve);
console.log("Livres en stock normal : " + stockNormal);

alert("Bilan de l'inventaire :\n- Total : " + totalLivres + "\n- Perdus : " + livresPerdus + "\n- Épuisés : " + livresEpuises);