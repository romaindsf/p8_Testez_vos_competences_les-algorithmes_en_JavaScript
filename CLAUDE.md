# CLAUDE.md — Projet 8 : Algorithmes en JavaScript

## Vue d'ensemble

Projet d'exercices JavaScript avec 7 exercices progressifs testés avec Cypress (E2E).

## Commandes essentielles

```bash
npm install       # Installer les dépendances
npm start         # Lance http-server sur http://127.0.0.1:8080
npm run test      # Ouvre Cypress (E2E Testing > choisir un navigateur)
```

Les deux commandes (`npm start` ET `npm run test`) doivent tourner en même temps pour que les tests fonctionnent.

## Structure du projet

```
exercices-js-P8/
├── Exercice1/      index.js (fonctions JS pures)
├── Exercice2/      index.js
├── Exercice3/      index.js
├── Exercice4/      index.js + index.html (DOM)
├── Exercice5/      index.js + index.html (accessibilité)
├── Exercice6/      index.js + index.html + style.css (calculatrice)
├── Exercice7/      index.js + index.html + style.css (convertisseur)
├── cypress/e2e/    Tests Cypress (un fichier par exercice)
└── cypress.config.js   baseUrl: http://127.0.0.1:8080
```

## Résumé des exercices

### Exercice 1 — Nombres pairs
- **Fonction :** `pairNumbers(min, max)`
- **Retourne :** string des nombres pairs séparés par des virgules (ex: `"2,4,6,8,10"`)
- **Cas limites :** retourner `""` si min >= max
- **Bonus :** gérer les paramètres passés en string (`'1'`, `'10'`)
- **Export :** `export default pairNumbers`

### Exercice 2 — Calculatrice (fonction)
- **Fonction :** `calculate(a, b, operator)`
- **Opérateurs valides :** `+`, `-`, `*`, `/`
- **Cas limites :** `"Division by zero is not allowed"` si division par 0, `"Invalid operator"` sinon
- **Bonus :** gérer les nombres passés en string, tout opérateur invalide (y compris chiffres, chaîne vide)
- **Export :** `export default calculate`

### Exercice 3 — Moyenne
- **Fonction :** `calculateAverage(array)`
- **Retourne :** la moyenne des nombres du tableau
- **Cas limite :** retourner `"No numbers to calculate average"` si tableau vide
- **Export :** `export default calculateAverage`

### Exercice 4 — Événement DOM
- **Objectif :** Au clic sur le bouton "Cliquez ici", afficher `"Bonjour, vous avez cliqué sur le bouton !"` dans un `<p>`
- **Méthode :** `addEventListener` dans `index.js`
- **Test Cypress :** visite `/Exercice4`, clique le bouton, vérifie le `<p>`

### Exercice 5 — Accessibilité HTML
- **Objectif :** Corriger le fichier `index.html` pour respecter les bonnes pratiques d'accessibilité (WCAG)
- **Points clés :** attributs `alt` sur les images, labels sur les formulaires, structure sémantique, contrastes, etc.

### Exercice 6 — Calculatrice interactive
- **Objectif :** Implémenter les fonctions JS dans `index.js` pour une calculatrice HTML/CSS fournie
- **Fonctionnalités :** chiffres 0-9, opérateurs `+` `-` `*` `/`, bouton `=` pour calculer, bouton `C` pour reset
- **Gestion événements :** `onclick()` sur les boutons

### Exercice 7 — Convertisseur décimal → binaire
- **Fonction :** `convertToBinary()`
- **Objectif :** lire un input décimal, convertir en binaire manuellement (division répétée par 2), afficher le résultat
- **Algorithme :** diviser par 2, noter les restes, lire de bas en haut
- **Exemple :** `10` → `1010`

## Conventions du code

- Les exercices 1-3 utilisent `export default` (modules ES)
- Les exercices 4-7 manipulent le DOM directement via `index.html`
- Les tests Cypress importent directement les fonctions des exercices 1-3
- Les tests des exercices 4-7 passent par le navigateur (visites de pages)

## Pièges courants

- **Exercice 1 :** Ne pas inclure les nombres impairs, bien gérer le cas `min >= max`
- **Exercice 2 :** Gérer TOUS les opérateurs invalides (symboles, chiffres, chaîne vide)
- **Exercice 3 :** Vérifier tableau vide avant de calculer (division par zéro)
- **Exercice 7 :** Implémenter l'algo manuellement (pas `Number.toString(2)` si interdit par les tests)
