# Roue Libre

Microsite de lancement du jeu **Roue Libre**, réalisé pour le projet final du cours Web 3 (582-311), Techniques d'intégration multimédia, Collège Montmorency.

> Répare. Fuis. Avant la fin du temps.

**Site en ligne :** https://8k1ko.github.io/roue-libre/

**Le jeu sur itch.io :** https://8k1ko.itch.io/roue-libre

## Le jeu

Roue Libre est un jeu d'aventure 3D à la troisième personne, réalisé dans le cours Interactivité ludique. Un survivant doit retrouver les pièces manquantes de sa voiture dans une ville post-apocalyptique, la réparer et fuir avant la fin d'un compte à rebours de 5 minutes.

## Les pages

- **Accueil** (`index.html`) : hero, concept en 3 étapes, section Lancement avec le widget itch.io
- **Le jeu** (`jeu.html`) : concept, bande-annonce, parcours des 3 niveaux, graphique Chart.js, contrôles
- **Contact** (`contact.html`) : formulaire daisyUI qui envoie un courriel avec EmailJS

## Technologies

Vite, Tailwind CSS, daisyUI, GSAP (ScrollTrigger, TextPlugin), Chart.js, EmailJS, Fontsource (Playfair Display, Space Mono), Lucide.

## Lancer le projet

```bash
npm install
npx vite
```

## IA

Conformément au plan de cours, toute création assistée par l'IA est déclarée ici.

**Claude (Anthropic), modèle Claude Opus 5.5**

- « Configurer le projet Vite pour le projet final » : `vite.config.js`, `src/main.js`, `src/gsap.js`
- « Créer les 2 thèmes daisyUI à partir de l'image du jeu » : `src/style.css`
- « Créer le header, le footer et un logo inspiré de l'image du jeu » : `index.html`, `jeu.html`, `contact.html`, `public/favicon.svg`
- « Thème mémorisé, musique d'ambiance et effet sonore » : `src/main.js`
- « Contenu des pages Accueil et Le jeu, graphique Chart.js » : `index.html`, `jeu.html`, `src/graphiques.js`
- « Conversion et compression des médias » : `src/assets/images/*.webp`, `src/assets/videos/trailer.mp4`
- « Template de courriel aux couleurs du jeu » : template HTML dans EmailJS

**Copilot SDK dans VS Code**

- « Corriger les textes, les sons, les thèmes, les formulaires et les liens du projet » : `index.html`, `jeu.html`, `contact.html`, `src/main.js`, `src/gsap.js`, `src/contact.js`, `src/style.css`, `README.md`

Tout le code a été relu et compris, et je peux l'expliquer.

## Auteur

Karim Elchoueiri – Techniques d'intégration multimédia, Collège Montmorency
