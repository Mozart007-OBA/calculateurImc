//Récupération de la sortie
const sortie = document.querySelector("#sortie");
function afficher(html) {
  sortie.innerHTML += html;
}

/**
 * Calcule l'IMC et retourne la catégorie
 * @param {number} poids - poids en kg
 * @param {number} taille - taille en mètres
 * @returns {{ imc: number, categorie: string, classe: string }}
 */

function calculerIMC(poids, taille) {
  const imc = poids / (taille * taille);
  let categorie;
  let classe;

  if (imc < 18.5) {
    categorie = "Maigreur";
    classe = "maigreur";
  } else if (imc < 25) {
    categorie = "Normal";
    classe = "normal";
  } else if (imc < 30) {
    categorie = "Surpoids";
    classe = "surpoids";
  } else {
    categorie = "Obésité";
    classe = "obesite";
  }
  return {
    imc: Math.round(imc * 10) / 10, // 1 décimale
    categorie,
    classe
  };
}

/**
 * Affiche un résultat formaté dans la page
 */
function afficherResultat(poids, taille) {
  const { imc, categorie, classe } = calculerIMC(poids, taille);

  afficher(`
    <p class="resultat ${classe}">
      Poids : <strong>${poids} kg</strong> —
      Taille : <strong>${taille} m</strong><br>
      IMC = <strong>${imc}</strong> → 
      <span class="${classe}">${categorie}</span>
    </p>
  `);
}

// === Tests des 4 profils ===
afficherResultat(50, 1.75);  // Maigreur   (~16.3)
afficherResultat(68, 1.70);  // Normal     (~23.5)
afficherResultat(85, 1.75);  // Surpoids   (~27.8)
afficherResultat(110, 1.80); // Obésité    (~34.0)