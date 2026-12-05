# Portfolio Personnel — Firas Hadj Sassi

Portfolio personnel moderne, responsive et accessible développé uniquement en **HTML5**, **CSS3** et **JavaScript Vanilla** (sans framework Front-End).

## Aperçu du profil

- **Propriétaire :** Firas Hadj Sassi
- **Formation :** Étudiant en 3ème année Licence en Informatique de Gestion — **FSEGS** (Faculté des Sciences Économiques et de Gestion de Sfax)
- **Domaine :** Développement Web & Développement Logiciel (Full-Stack)
- **GitHub :** https://github.com/Firas487-cmd
- **LinkedIn :** https://linkedin.com/in/firas-hadj-sassi

## Structure du projet

```text
portfolio/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── project-sous-traitance.svg
│   │   ├── project-stages.svg
│   │   └── project-stockflow.svg
│   ├── icons/
│   │   └── favicon.svg
│   └── cv/
│       └── CV-Firas-Hadj-Sassi.pdf
└── README.md
```

## Fonctionnalités incluses

- **Design Dark Premium** avec dégradés bleu cyan (`#38BDF8`) et violet (`#8B5CF6`), typographies **Space Grotesk**, **Inter** et **JetBrains Mono**.
- **Mode Sombre / Mode Clair** avec sauvegarde automatique dans `localStorage`.
- **Navbar sticky** transparente en haut de page puis floutée au scroll, avec détection de la section active et menu mobile animé.
- **Section Hero** avec fenêtre de code stylisée, éléments flottants, effets lumineux et animation du rôle.
- **Section Compétences** organisée par catégories (Frontend, Backend, Base de données, Outils) sans pourcentages arbitraires.
- **Section Projets** avec filtres par catégorie et structure facilement extensible.
- **Timeline verticale** présentant le parcours universitaire (FSEGS), le stage MERN et les projets académiques.
- **Formulaire de contact** avec validation JavaScript complète et lien `mailto:` pré-rempli (aucun faux message de succès tant qu'un service d'envoi n'est pas configuré).
- **Accessibilité & performance** : HTML5 sémantique, navigation clavier, attributs ARIA et respect de `prefers-reduced-motion`.

## Lancer le projet dans VS Code avec Live Server

1. Ouvrez le dossier `portfolio` dans **Visual Studio Code**.
2. Installez l'extension **Live Server** (par Ritwick Dey) depuis le Marketplace VS Code si ce n'est pas déjà fait.
3. Faites un clic droit sur `index.html` puis cliquez sur **Open with Live Server** (ou cliquez sur **Go Live** en bas à droite de la barre d'état).
4. Le portfolio s'ouvrira automatiquement dans votre navigateur (généralement sur `http://127.0.0.1:5500`).

## Personnalisation rapide

1. **E-mail, téléphone et localisation :** modifiez l'objet `PROFILE_CONFIG` en haut du fichier `js/script.js` (et les valeurs par défaut dans `index.html`).
2. **CV PDF :** remplacez le fichier `assets/cv/CV-Firas-Hadj-Sassi.pdf` par votre véritable CV au format PDF.
3. **Liens des projets :** mettez à jour les URLs GitHub et Démo dans la section `#projets` de `index.html`.
4. **Dates et organisme de stage :** complétez les champs marqués `<!-- À MODIFIER -->` dans la section `#experience` de `index.html`.
5. **Envoi réel du formulaire (optionnel) :** connectez un service comme **Formspree** ou **EmailJS** dans la fonction `initContactForm()` de `js/script.js`.
