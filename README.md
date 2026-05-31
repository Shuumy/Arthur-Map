# Carta Arthuriana

Carte interactive des lieux majeurs des légendes arthuriennes médiévales.

## Structure

```text
carta-arthuriana/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js
│   └── app.js
└── assets/
    └── svg/
        ├── compass-rose.svg
        ├── frame-corner.svg
        ├── inset-rome.svg
        └── inset-sarras.svg
```

## Lancer localement

Le projet est statique. Il peut être ouvert directement dans le navigateur, ou servi avec un petit serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Déploiement GitHub Pages

Déposer le dossier à la racine d’un dépôt GitHub, puis activer **Settings → Pages → Deploy from branch**.

## Notes techniques

- `data.js` contient les catégories et les lieux.
- `app.js` contient la logique Leaflet, les marqueurs, les filtres et la sidebar.
- `styles.css` contient tout le thème visuel.
- Les SVG décoratifs ont été sortis du HTML pour garder `index.html` lisible.
