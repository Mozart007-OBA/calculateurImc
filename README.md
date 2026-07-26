# Calculateur d'IMC

![alt text](imc-img.png)

## Description

Petit calculateur d'Indice de Masse Corporelle (IMC) réalisé en HTML, CSS et JavaScript vanilla.  
L'application calcule l'IMC à partir d'un poids (en kg) et d'une taille (en mètres), détermine la catégorie correspondante selon les seuils de l'OMS, puis affiche le résultat coloré dans la page.

---

## Fonctionnalités

- Calcul de l'IMC : `poids / (taille × taille)`
- Classification automatique en 4 catégories :
  - **Maigreur** → IMC < 18,5
  - **Normal** → 18,5 ≤ IMC < 25
  - **Surpoids** → 25 ≤ IMC < 30
  - **Obésité** → IMC ≥ 30
- Affichage des résultats avec code couleur
- Tableau récapitulatif des catégories d'IMC
- Tests de 4 profils différents affichés les uns sous les autres

---

## Technologies utilisées

- **HTML5** — structure sémantique (`header`, `main`, `footer`, `section`)
- **CSS3** — variables CSS, classes de couleur, zébrage de tableau, responsive
- **JavaScript (vanilla)** — calcul, classification et injection dynamique dans le DOM

---

## Structure du projet

```
calculateurImc/ 
├── index.html # Structure de la page 
├── style.css # Styles et variables CSS 
├── script.js # Logique de calcul et affichage 
└── README.md # Documentation
```

---

## Comment lancer le projet

1. Télécharge ou clone le dossier du projet
2. Ouvre le fichier `index.html` dans ton navigateur  
   (double-clic ou clic droit → Ouvrir avec…)

Aucun serveur ni installation n’est nécessaire.

---
## Comment ça fonctionne

### Fonction principale

```js
calculerIMC(poids, taille)
```

- Reçoit le poids (kg) et la taille (m)
- Calcule l’IMC
- Retourne un objet contenant :
    - imc → valeur arrondie à 1 décimale
    - categorie → nom de la catégorie
    - classe → nom de la classe CSS correspondante

### Affichage

La fonction afficher() injecte le HTML dans la zone #sortie. Chaque résultat reçoit la classe CSS de sa catégorie (.maigreur, .normal, .surpoids, .obesite).

| Catégorie | Bornes      | Classe CSS  |
| --------- | ----------- | ----------- |
| Maigreur  | < 18,5      | `.maigreur` |
| Normal    | 18,5 – 24,9 | `.normal`   |
| Surpoids  | 25,0 – 29,9 | `.surpoids` |
| Obésité   | ≥ 30,0      | `.obesite`  |
## Auteur
**Sinso Païder OBA IBARA**
