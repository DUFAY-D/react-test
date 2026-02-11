## Test technique React - Developpeur Senior (~30 minutes)

### Installation

```sh
npm install
npm run dev
```

### Contexte

L'application affiche une liste de 10 000 produits chargés depuis un fichier JSON local.
Le code actuel est fonctionnel mais perfectible.

Votre objectif est d'ameliorer cette application en 30 minutes.

> [!IMPORTANT]
> Il n'est pas necessaire de tout terminer. La qualite du code et la pertinence des choix comptent plus que la quantite.

---

### Exercice 1 - Hook custom (~8 min)

La logique de chargement des produits se trouve directement dans le composant `ProductList`.

Proposez une meilleure separation des responsabilites.

---

### Exercice 2 - Recherche (~10 min)

Ajoutez une fonctionnalite de recherche permettant de filtrer les produits par nom.

Gardez en tete que la liste contient 10 000 elements.

---

### Exercice 3 - Performance (~12 min)

L'application est lente. Identifiez les problemes et corrigez-les.

---

### Bonus (si le temps le permet)

Ameliorations libres : typage, architecture, fonctionnalites supplementaires...

> [!NOTE]
> Vous etes libre d'installer des dependances supplementaires si besoin.
> N'hesitez pas a expliquer vos choix a l'oral pendant l'exercice.
