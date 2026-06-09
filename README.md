# SHEVA — Site web officiel

> *« Day Seven, Every Day »* — Plein d'amour, plein de goût.

Site vitrine du restaurant-rooftop **SHEVA** : ambiance israélienne et orientale, entre Tel Aviv et Biarritz. Challa fraîche faite maison le jour, mezze à partager au coucher du soleil, et la table prestige du **Salon Neshama**.

Projet de **Noah Touati & Alexandra Benguigui**.

---

## 🚀 Lancement

Site **100 % statique** (HTML / CSS / JavaScript vanilla, aucune dépendance, aucun build).

**Option 1 — ouvrir directement**
Ouvrez `index.html` dans un navigateur.

**Option 2 — serveur local (recommandé pour le i18n & les images)**
```bash
# Python
python3 -m http.server 8000
# ou Node
npx serve .
```
Puis ouvrez http://localhost:8000

---

## 📁 Structure

```
SHEVA/
├── index.html            # Accueil (hero, concept, challa, signatures, ambiance, citation)
├── notre-histoire.html   # Storytelling, timeline, valeurs
├── menu.html             # Onglets + builder "Fais ton Sheva"
├── reservations.html     # Formulaire + Salon Neshama + infos
├── galerie.html          # Masonry + filtres + lightbox
├── 404.html              # Page Nomi "Oups"
├── assets/
│   ├── css/   main.css · components.css · animations.css
│   ├── js/    main.js · i18n.js · menu-builder.js · cursor.js
│   ├── images/ nomi/ · logo/ · placeholders/
│   └── fonts/
└── README.md
```

## ✨ Fonctionnalités

- **i18n FR / EN** vanilla JS (`assets/js/i18n.js`) — bascule via le header, préférence mémorisée (`localStorage`). Textes balisés `data-i18n` / `data-i18n-attr`.
- **Nomi** (mascotte) : hero animé (flottement + miettes), icônes CTA, curseur custom desktop, coins de cartes menu, overlays galerie, loading screen, footer, page 404.
- **Builder « Fais ton Sheva »** : choix challa + garnitures (max 4), prix calculé en direct, bilingue.
- **Responsive** mobile-first (320 / 768 / 1024 / 1440) + menu hamburger.
- **Animations** : Intersection Observer (reveal au scroll), parallax léger hero, marquee, transitions hover.
- **Loading screen**, **curseur Nomi** (desktop / pointeur fin uniquement), **lightbox** galerie.
- **SEO** : `title` + `meta description` uniques, Open Graph, Schema.org Restaurant (home), H1 unique par page.
- **A11y** : focus visibles, `prefers-reduced-motion` respecté, labels de formulaire.

## 🎨 Charte

Toutes les couleurs sont des **CSS variables** dans `assets/css/main.css` (palettes v1 + v2). Polices : Inter (Google Fonts), Georgia en fallback de **Bembo** (titres), Dancing Script en fallback de **Théodoasia** (script).

---

## ✅ TODO (à finaliser)

**Assets / images**
- [ ] Remplacer les placeholders SVG de Nomi (`assets/images/nomi/`) par les **PNG officiels fond transparent** fournis (full body + poses).
- [ ] Remplacer `assets/images/logo/sheva-logo.svg` par le **logo officiel** (SVG + PNG).
- [ ] Remplacer `assets/images/placeholders/sandwich.svg` et les images Unsplash par les **vraies photos** (WebP + fallback JPG).
- [ ] Créer une **image Open Graph** dédiée 1200×630.

**Polices**
- [ ] Acheter / intégrer la licence **Bembo** (titres) — Georgia en fallback actuellement.
- [ ] Intégrer **Théodoasia** (script) — Dancing Script en fallback actuellement.

**Contenu**
- [ ] Adresse, téléphone, email réels (footer, réservations, Salon Neshama).
- [ ] Liens **réseaux sociaux** réels.
- [ ] **Prix définitifs** des sandwichs, mezze, douceurs, boissons (à valider).
- [ ] Carte (Google Maps / OSM) sur la page Réservations.

**Technique**
- [ ] Brancher l'**envoi réel** des formulaires de réservation (email / API).
- [ ] Brancher la **commande** du builder (panier / paiement) si souhaité.
