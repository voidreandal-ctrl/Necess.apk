# NÉCESS. — Écran principal (post-splash)
> Documentation de conception · Basée sur MD3 Foundations · À valider avant implémentation

---

## 1. Objectif de l'écran

> "L'utilisateur vient ici pour **voir en un coup d'œil ce qu'il doit acheter**, et agir dessus."

Un seul objectif primaire → une seule dominante visuelle → tout le reste est support.
*(Source : Usability / H3 — Design basé sur les objectifs)*

---

## 2. Scaffold — Structure générale

Breakpoint : **Compact** (`< 600dp`) → 1 pane, Navigation Bar en bas.
*(Source : Layout / Breakpoints · Scaffold)*

```
┌──────────────────────────────────────┐
│  Top App Bar — Large (152dp)         │  ← Se réduit à Small (64dp) au scroll
│  "NÉCESS."  titre + icône recherche  │
├──────────────────────────────────────┤
│  ← 16dp  Filter chips  16dp →       │  ← Scroll horizontal, 48dp de hauteur
├──────────────────────────────────────┤
│                                      │
│  ← 16dp  Liste produits  16dp →     │  ← Body — zone de contenu principale
│  [ card produit ]                    │
│  [ card produit checked ]            │
│  [ card produit ]                    │
│  ...                                 │
│                                  ⊕  │  ← FAB bas-droite, 56dp, level3
├──────────────────────────────────────┤
│  Navigation Bar — 56dp              │  ← Ma liste · Produits · Historique
└──────────────────────────────────────┘
```

### Zones scaffold et leurs tokens

| Zone | Composant MD3 | Hauteur | Couleur de fond |
|------|--------------|---------|-----------------|
| Top App Bar | Large → Small (collapsing) | 152dp → 64dp | `surface` (`#F4F8F4`) |
| Filter chips | Scroll horizontal | 48dp | `surface` |
| Body | Liste scrollable | Reste | `surface` |
| FAB | Floating Action Button | 56dp | `primary` (`#4A6050`) |
| Navigation Bar | 3 destinations | 56dp + safe area | `surface-container` (`#E8EEE8`) |

---

## 3. Top App Bar — Large collapsing

### Choix de la variante
**Large App Bar (152dp)** en état initial, se réduit à **Small (64dp)** au scroll.

Justification MD3 (layout-scaffold / H1) :
- La page d'accueil est la **page principale** de l'app → Large communique l'importance et donne de la place à l'identité de marque.
- Le nom "NÉCESS." est court mais chargé sémantiquement → il mérite d'être grand à l'entrée.
- Le collapsing évite de perdre 152dp sur tout le scroll.

### Contenu

**État Large (initial) :**
```
┌──────────────────────────────────────┐  152dp
│                           🔍         │  ← icône recherche (right)
│                                      │
│                                      │
│  NÉCESS.                             │  ← Headline Large (32sp, #191C1A)
│  Ma liste d'achat                    │  ← Title Small (14sp, #3F4940)
└──────────────────────────────────────┘
```

**État Small (après scroll) :**
```
┌──────────────────────────────────────┐  64dp
│  NÉCESS.              🔍  ⊞         │  ← titre centré ou gauche + icônes
└──────────────────────────────────────┘
```

### Typographie Top App Bar

| Élément | Token MD3 | Valeur | Couleur |
|---------|-----------|--------|---------|
| "NÉCESS." (Large) | `headline-large` | 32sp · weight 400 | `on-surface` (`#191C1A`) |
| "Ma liste d'achat" | `title-small` | 14sp · weight 500 | `on-surface-variant` (`#3F4940`) |
| "NÉCESS." (Small collapsée) | `title-large` | 22sp · weight 400 | `on-surface` |

---

## 4. Filter chips — Barre de filtres

### Rôle
Permettre de filtrer par catégorie de produit **sans quitter l'écran**.
Répond au besoin 3 : retrouver un produit en quelques secondes.

### Layout
- Scroll horizontal libre, pas de pagination
- Hauteur : **48dp** (respect de la zone tactile minimale)
- Padding horizontal : **16dp** (aligné sur la marge de grille)
- Espacement entre chips : **8dp** (`spacing-200`)

### Chips disponibles (exemples)
```
[ Tous ]  [ Parfums ]  [ Douche ]  [ Soin corps ]  [ Déodorants ]  [ Autres ]
```

### États des chips

| État | Surface | Texte | Icône |
|------|---------|-------|-------|
| Inactif | `surface-container-low` (`#EEF3EE`) | `on-surface-variant` | — |
| Actif (sélectionné) | `secondary-container` (`#D5E8D5`) | `on-secondary-container` (`#243727`) | ✓ checkmark |

*(Source : Interaction / Selection — `secondary-container` comme surface sélectionnée)*

---

## 5. Liste de produits — Body

### Choix du pattern
**Feed canonique** en 1 colonne (Compact).
*(Source : Canonical Examples / H2 — Feed 1 colonne sur Compact)*

Chaque item est une **List item** (pas une Card), car :
- Les items s'enchaînent de façon homogène
- L'action principale (cocher) est directe
- Les Cards sont réservées aux contenus avec plus de hiérarchie interne
*(Source : layout-grids-spacing / H2 — listes plein écran ignorent la gouttière)*

### Structure d'un item produit

```
┌────────────────────────────────────────────────────┐ 80dp min
│ [Photo]  Nom du produit exact          [checkbox] │
│  56×56   Marque · Catégorie                        │
│          [badge prix]                              │
└────────────────────────────────────────────────────┘
```

**Détail des zones :**

```
← 16dp → [Photo 56×56] ← 12dp → [Textes flex] → [Checkbox 48×48] ← 16dp →
```

#### Zone photo
- Taille : **56dp × 56dp**
- Border radius : **8dp** (`corner-small` — `md.sys.shape.corner-small`)
- Fond si pas de photo : `surface-container` (`#E8EEE8`) + icône produit `on-surface-variant`
- Élévation : level0 (intégrée dans la surface de l'item)

#### Zone texte
| Élément | Token typographique | Couleur |
|---------|-------------------|---------|
| Nom du produit | `title-medium` (16sp · 500) | `on-surface` (`#191C1A`) |
| Marque · Catégorie | `body-medium` (14sp · 400) | `on-surface-variant` (`#3F4940`) |
| Badge prix | `label-medium` (12sp · 500) | `on-tertiary-container` (`#3A2F13`) |

#### Badge prix
- Fond : `tertiary-container` (`#F0D8A5`)
- Border radius : **4dp** (`corner-extra-small`)
- Padding : **4dp horizontal · 2dp vertical**
- Format : "12,90 €"

#### Checkbox
- Taille zone tactile : **48dp × 48dp** (minimum MD3)
- Checked : fond `primary` (`#4A6050`) + checkmark `on-primary` (`#FFFFFF`)
- Unchecked : bordure `outline` (`#6F796F`)
*(Source : Interaction / Selection — checkbox checked fill = `primary`)*

### États d'un item

| État | Surface item | Nom produit | Opacité |
|------|-------------|-------------|---------|
| À acheter | `surface` transparent | `on-surface` plein | 100% |
| En cours (hover/press) | `on-surface` 8% overlay | — | — |
| Acheté (coché) | — | `on-surface-variant` + barré | 60% |

*(Source : Interaction / States — état pressed = 12% overlay `on-surface`)*

### Séparateurs entre items
- Divider : `outline-variant` (`#BEC9BE`) · 1dp · pleine largeur
- Pas de marge horizontale sur le divider (list items pleine largeur)

### Espacement interne

| Propriété | Valeur | Token |
|-----------|--------|-------|
| Padding horizontal | 16dp | `spacing-400` |
| Padding vertical | 12dp | `spacing-300` |
| Gap photo → texte | 12dp | `spacing-300` |
| Gap entre items | 0 (divider) | — |
| Hauteur minimale item | 80dp | ≥ 3 × 16dp + contenu |

---

## 6. État vide (empty state)

Quand la liste est vide :

```
┌──────────────────────────────────────┐
│                                      │
│         [icône panier vide]          │  ← icône 64dp, on-surface-variant
│                                      │
│     Votre liste est vide             │  ← Title Medium, on-surface
│   Ajoutez un produit pour commencer  │  ← Body Medium, on-surface-variant
│                                      │
│   [ + Ajouter un produit ]           │  ← Filled Button, primary
│                                      │
└──────────────────────────────────────┘
```

*(Source : Expo skill — empty states : icon + text, jamais d'images placeholder)*

---

## 7. FAB — Action primaire

### Rôle
**Ajouter un produit** à la bibliothèque et/ou à la liste.
C'est l'action primaire de toute l'app. Elle doit être le composant visuellement le plus saillant.

### Spécifications

| Propriété | Valeur |
|-----------|--------|
| Variante | FAB standard (56dp) |
| Position | Bas-droite · 16dp du bord · 16dp au-dessus de la navigation bar |
| Couleur surface | `primary-container` (`#C6DBCA`) |
| Couleur icône | `on-primary-container` (`#203525`) |
| Élévation repos | level3 (6dp) |
| Élévation hover | level4 (8dp) |
| Icône | `+` (Ionicons: `add`) |
| Border radius | `corner-large` (16dp) |

**Pourquoi `primary-container` et pas `primary` ?**
MD3 spec : le FAB standard utilise `primary-container` / `on-primary-container`.
`primary` est réservé au Filled Button. Utiliser `primary` sur le FAB créerait une collision de hiérarchie.
*(Source : color-roles / H1 · elevation / tokens)*

### Comportement au scroll
- Le FAB reste visible en permanence (position fixe)
- Il ne se cache pas au scroll — l'action "ajouter" est disponible à tout moment

---

## 8. Navigation Bar

### Destinations (3 tabs)

| Tab | Label | Icône | Route |
|-----|-------|-------|-------|
| 1 | Ma liste | `list` (Ionicons) | `/` (index) |
| 2 | Produits | `grid` ou `archive` | `/products` |
| 3 | Historique | `time` ou `clock-history` | `/history` |

### États des tabs

| État | Indicateur | Label | Icône |
|------|-----------|-------|-------|
| Actif | `secondary-container` pill | `on-secondary-container` | filled |
| Inactif | — | `on-surface-variant` | outline |

*(Source : Interaction / Selection — `secondary-container` pour les nav items actifs)*

### Dimensions
- Hauteur totale : **56dp** + safe area bottom (variable selon device)
- Fond : `surface-container` (`#E8EEE8`)
- Bordure top : `outline-variant` (`#BEC9BE`) · 1dp

---

## 9. Hiérarchie visuelle — Synthèse des 3 niveaux

*(Source : Usability / H1 — maximum 3 niveaux par vue)*

```
NIVEAU 1 — PRIMAIRE (1 élément)
  └── FAB "+" → primary-container, level3, 56dp, bas-droite
      Signal : "c'est ici que ça commence"

NIVEAU 2 — SECONDAIRE (2–3 éléments)
  ├── Checkbox de chaque item → action directe
  ├── Titre de l'item → information clé (nom exact)
  └── Filter chips actif → contexte actuel

NIVEAU 3 — TERTIAIRE (tout le reste)
  ├── Photo du produit
  ├── Marque · Catégorie
  ├── Badge prix
  ├── Dividers
  └── Navigation Bar labels inactifs
```

---

## 10. Gestes supportés

*(Source : Interaction / Gestures)*

| Geste | Cible | Action |
|-------|-------|--------|
| Tap | Checkbox | Cocher / décocher |
| Tap | Corps de l'item | Ouvrir la fiche produit |
| Tap | FAB | Ouvrir le formulaire d'ajout |
| Long press | Item | Activer le mode multi-sélection |
| Swipe gauche | Item | Révéler action "Supprimer" (rouge, `error`) |
| Pull-to-refresh | Liste | Rafraîchir (future synchro) |

**Contrainte système :** Le swipe gauche ne doit pas intercepter la zone de 16dp du bord droit réservée au geste système Android back gesture.
*(Source : Gestures / H2 — conflits avec gestes système)*

---

## 11. Tokens d'espacement — Checklist de l'écran

*(Source : layout-grids-spacing · layout-scaffold / H3)*

| Propriété | Valeur | Multiple de 4 ? |
|-----------|--------|-----------------|
| Marge horizontale (body) | 16dp | ✅ |
| Padding interne item | 12dp vertical · 16dp horizontal | ✅ |
| Gap photo → texte | 12dp | ✅ |
| Espacement entre sections | 24dp | ✅ |
| Hauteur min zone tactile | 48dp | ✅ |
| Espacement chips | 8dp | ✅ |
| Inset FAB → bord | 16dp | ✅ |
| Inset FAB → nav bar | 16dp | ✅ |

---

## 12. Questions ouvertes avant implémentation

1. **Top App Bar** : préfère-tu garder "NÉCESS." comme titre principal ou utiliser "Ma liste d'achat" (plus fonctionnel) ?
2. **Photo vide** : icône générique produit ou fond coloré catégorie-dépendant ?
3. **Sections dans la liste** : grouper les produits par statut ("À acheter" / "Déjà acheté") avec une section header, ou mélanger avec les cochés apparaissant en bas ?
4. **Badge prix** : affiché systématiquement ou uniquement si le prix a été renseigné ?
5. **Ordre de tri par défaut** : ordre d'ajout, alphabétique, ou par catégorie ?

---

*Rédigé selon MD3 Foundations spec v0.192 · Juillet 2026 · NÉCESS. v1*
