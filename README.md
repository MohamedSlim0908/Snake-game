# 🐍 Snake Game

Un jeu Snake classique implémenté avec HTML, CSS et JavaScript vanilla. Le jeu inclut des fonctionnalités avancées comme un système de score, des niveaux progressifs, une vitesse qui augmente, et la sauvegarde du meilleur score.

## 🎮 Fonctionnalités

### Core Game
- **Canvas HTML5** pour le rendu du jeu
- **Système de grille** 20x20 pour le positionnement
- **Contrôles clavier** avec les flèches directionnelles
- **Détection de collisions** (murs et corps du snake)
- **Génération aléatoire** de la nourriture

### Fonctionnalités Avancées
- **Système de score** : Gagnez 10 points par nourriture mangée
- **Vitesse progressive** : La vitesse augmente avec chaque niveau
- **Système de niveaux** : Passez au niveau suivant tous les 50 points
- **Meilleur score** : Sauvegardé automatiquement dans localStorage
- **Menu de démarrage** : Écran d'accueil avec instructions
- **Écran Game Over** : Affiche votre score final et niveau atteint
- **Pause** : Mettez le jeu en pause avec ESPACE ou le bouton Pause

### Design Moderne
- **Gradients colorés** pour un design vibrant
- **Animations fluides** pour les transitions
- **Design responsive** qui s'adapte à différentes tailles d'écran
- **Effets visuels modernes** avec ombres et transparences
- **Interface intuitive** et attrayante

## 🚀 Utilisation

1. Ouvrez `index.html` dans un navigateur web moderne
2. Cliquez sur "Démarrer" ou appuyez sur une flèche directionnelle
3. Utilisez les flèches du clavier pour contrôler le snake :
   - ⬆️ Flèche Haut : Monter
   - ⬇️ Flèche Bas : Descendre
   - ⬅️ Flèche Gauche : Aller à gauche
   - ➡️ Flèche Droite : Aller à droite
4. Mangez la nourriture rouge pour grandir et gagner des points
5. Évitez les murs et votre propre corps !

## ⌨️ Contrôles

- **Flèches directionnelles** : Déplacer le snake
- **ESPACE** : Mettre en pause / Reprendre
- **Bouton Pause** : Mettre en pause / Reprendre
- **Bouton Nouveau Jeu** : Redémarrer le jeu

## 📊 Système de Score

- **10 points** par nourriture mangée
- **Niveau supérieur** tous les 50 points
- **Vitesse augmente** avec chaque nouveau niveau
- **Meilleur score** sauvegardé automatiquement

## 🎨 Configuration

Le jeu peut être facilement configuré en modifiant les constantes dans `script.js` :

```javascript
const GRID_SIZE = 20;           // Taille de la grille
const INITIAL_SPEED = 150;      // Vitesse initiale (ms)
const MIN_SPEED = 80;           // Vitesse maximale atteignable
const POINTS_PER_FOOD = 10;     // Points par nourriture
const LEVEL_UP_SCORE = 50;      // Points pour monter de niveau
```

## 🌐 Compatibilité

Le jeu fonctionne sur tous les navigateurs modernes qui supportent :
- HTML5 Canvas
- CSS3 (gradients, animations, backdrop-filter)
- JavaScript ES6+
- localStorage

## 📱 Responsive Design

Le jeu s'adapte automatiquement à différentes tailles d'écran :
- Desktop
- Tablette
- Mobile

## 🛠️ Technologies Utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles modernes avec gradients et animations
- **JavaScript (ES6+)** : Logique du jeu avec classes et fonctions modernes
- **Canvas API** : Rendu graphique
- **localStorage API** : Sauvegarde du meilleur score

## 📝 Structure des Fichiers

```
snake-game/
├── index.html      # Structure HTML
├── style.css       # Styles CSS
├── script.js       # Logique du jeu
└── README.md       # Documentation
```

## 🎯 Améliorations Futures Possibles

- Mode multi-joueur
- Différents types de nourriture avec effets spéciaux
- Obstacles sur le terrain
- Power-ups temporaires
- Tableau des meilleurs scores
- Thèmes visuels personnalisables

---

Bon jeu ! 🎮

