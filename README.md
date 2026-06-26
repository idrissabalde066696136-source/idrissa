est une application web interactive et moderne conçue pour tester et améliorer sa vitesse de frappe au clavier directement depuis un navigateur. L'utilisateur reproduit un texte généré aléatoirement selon son niveau de compétence. L'application calcule en temps réel la précision et la vitesse en Mots Par Minute (WPM), gère un historique de performance via le stockage local, et s'adapte parfaitement à tous les types d'écrans (ordinateurs et smartphones).

 DI1 (Développement Informatique)
 2025/2026
 Développer une application Web avec l'aide d'un modèle d'IA
 M. Debbarh Mamoun
 [https://votre-site-typerush.netlify.app](https://votre-site-typerush.netlify.app)

---


Conformément au cahier des charges opérationnel de l'épreuve :

 Trois difficultés distinctes — Facile (sans ponctuation), Moyen (phrases courantes) et Difficile (textes techniques contenant des caractères spéciaux et chiffres).
 Sélection aléatoire parmi 5 textes uniques configurés pour chaque niveau.
 Analyse et coloration en temps réel (caractère par caractère) : vert pour une saisie correcte, rouge pour une erreur.
 Déclenchement automatique dès la saisie de la première lettre et arrêt instantané dès la fin du texte cible.

 Basé sur la formule standardisée où 1 mot équivaut strictement à 5 caractères.
 Pourcentage dynamique des caractères corrects saisis sur le volume total.
 Fenêtre modale soignée affichant le récapitulatif détaillé avec un message de performance adapté.
 Réinitialisation fluide et complète de l'interface et choix d'un nouveau texte sans recharger la page de navigation.
 Persistence du meilleur score (WPM max) propre à chaque niveau de difficulté au sein du `localStorage` du navigateur.
 Interface fluide, minimaliste et optimisée à partir de $375\text{ px}$ de largeur d'écran.

---


Le projet a été codé en respectant la contrainte stricte de n'utiliser  :
 (Structure sémantique)
 (Style personnalisé responsive, Variables CSS, Grid & Flexbox)
 (Manipulation dynamique du DOM, Événements, API Web Storage)
 (Typographies `Poppins` et `Roboto Mono`)

---


*Note : Conformément aux directives, voici l'arborescence des prompts exacts exploités avec l'assistant IA pour l'élaboration de TypeRush.*


> "Génère-moi une structure HTML5 propre et moderne pour une application web appelée 'TypeRush'. C'est un test de vitesse de frappe. L'interface doit afficher un titre, un sélecteur de niveau (Facile, Moyen, Difficile), un indicateur de meilleur score, un chronomètre dynamique en direct, une grande zone de texte pour afficher le texte cible à taper, un textarea pour l'écriture de l'utilisateur, et un bouton 'Nouveau Test'. Ajoute également une structure cachée pour une modale qui affichera les résultats de WPM et de précision à la fin."


> "Fournis-moi un fichier CSS3 moderne avec un thème sombre (style Monkeytype) pour la structure HTML précédente. Utilise des polices comme Poppins et Roboto Mono pour la partie texte. Rends l'application entièrement responsive (surtout pour les mobiles à partir de 375px). Prévois des classes spécifiques comme '.char-correct' en vert, '.char-incorrect' en rouge avec un fond léger, et '.char-current' avec une bordure gauche animée qui clignote pour simuler le curseur d'écriture."


> "Écris le script JavaScript Vanilla complet pour faire fonctionner TypeRush. Inclus une base de données de 5 textes d'environ 30 à 120 mots pour chaque niveau (Facile : mots simples sans ponctuation, Moyen : phrases normales, Difficile : code ou expressions avec chiffres et caractères spéciaux). Le chronomètre doit démarrer tout seul au premier caractère tapé. Compare la saisie à chaque frappe avec le texte pour appliquer les couleurs verte/rouge. À la fin, coupe le chrono, ouvre la modale et calcule le WPM (1 mot = 5 caractères) et la précision. Sauvegarde le meilleur score par niveau dans le localStorage."

---

```text
typerush-[IDRISSA]-[BALDE]/
│
├── index.html         # Structure de l'application
├── style.css          # Design global, thématique et responsive
├── script.js          # Logique de jeu, calculs et stockage local
└── README.md          # Présentation, livrables et traçabilité