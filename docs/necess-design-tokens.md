# NÉCESS. — Design Tokens & Guide Couleur
> Documentation de référence pour tous les choix visuels de l'application.
> Basée sur Material Design 3 (MD3) · Source couleur : `#5F7161`

---

## 1. Système de grille (MD3 Compact — Mobile)

L'application est conçue exclusivement pour mobile (**Compact < 600dp**).
La grille est **invisible** mais doit guider le placement de chaque élément sur chaque écran.

### Paramètres de la grille

| Paramètre | Valeur | En pixels (iPhone 390dp) |
|-----------|--------|--------------------------|
| **Colonnes** | 4 | — |
| **Marge** (bord écran → contenu) | **16dp** | ~16px |
| **Gouttière** (entre colonnes) | **16dp** | ~16px |
| **Largeur d'une colonne** | `(screen - 2×16 - 3×16) / 4` | ~71dp sur 390dp |
| **Unité de base** | **4dp** | Tous les espacements = multiple de 4 |

### Calcul de la largeur de contenu

```
screen_width = 390dp (iPhone 14)
content_width = 390 - 2×16 (marges) = 358dp
column_width = (358 - 3×16 (gouttières)) / 4 = 310/4 = 77.5dp
```

### Tokens d'espacement (à utiliser dans StyleSheet)

```ts
// constants/spacing.ts
export const spacing = {
  xs:  4,   // spacing-100
  sm:  8,   // spacing-200
  md:  12,  // spacing-300
  base: 16, // spacing-400 — marge écran, padding standard
  lg:  20,  // spacing-500
  xl:  24,  // spacing-600 — séparation de sections
  xxl: 32,  // spacing-800
  xxxl: 40, // spacing-1000
} as const;
```

### Règles fondamentales

- ✅ Tout espacement est un **multiple de 4** (4, 8, 12, 16, 20, 24, 32, 40…)
- ✅ Padding horizontal des screens : **16dp** (marge compacte)
- ✅ Séparation entre sections majeures : **24dp minimum**
- ✅ Hauteur minimale zone tactile : **48dp** (= 3 unités de 16dp)
- ✅ Espacement entre deux boutons adjacents : **8dp**
- ❌ Jamais de valeur impaire (3, 7, 14, 15…) pour les espacements

### Scaffold (structure de chaque écran)

```
┌─────────────────────────────────┐
│  Top App Bar           64dp     │  ← Small variant (navigation standard)
├─────────────────────────────────┤
│  ← 16dp   CONTENU   16dp →     │  ← 4 colonnes, gouttières 16dp
│                                 │
│  [col1] [col2] [col3] [col4]   │
│                                 │
│                                 │
├─────────────────────────────────┤
│  Navigation Bar (tabs)   56dp  │  ← Bas de l'écran
└─────────────────────────────────┘
```

---

## 2. Placement du logo — Splash Screen

Le logo NÉCESS. doit être centré sur la grille 4 colonnes.

### Règle de centrage MD3

Le logo occupe **2 colonnes centrales** (colonnes 2 et 3), soit :
```
logo_width = 2 × 77.5dp + 1 gouttière = 171dp
logo_x = 16 (marge) + 77.5 (col1) + 16 (gouttière) = 109.5dp depuis gauche
```

En pratique React Native, on utilise simplement `alignItems: 'center'` sur un conteneur full-width. La grille garantit que le logo ne dépasse jamais 171dp de large sur mobile compact.

```ts
// Recommandation splash
splashLogo: {
  width: 172,       // 2 colonnes + 1 gouttière (multiple de 4)
  height: 172,      // carré ou adapter selon ratio logo
  alignSelf: 'center',
}
```

Verticalement : le logo se positionne à **40% de la hauteur de l'écran** (pas au centre exact — légèrement au-dessus du centre perçu est plus élégant).

---

## 3. Palette tonale — Source : `#5F7161`

### Analyse de la couleur source

| Propriété | Valeur |
|-----------|--------|
| HEX | `#5F7161` |
| RGB | R: 95 · G: 113 · B: 97 |
| Caractère | Vert sauge, désaturé, apaisé |
| Ton HCT estimé | ~T48 (luminosité moyenne) |
| Teinte HCT | ~140° (vert naturel) |
| Chroma | Faible-moyen (~16) — sobre, pas flashy |

### 3.1 Palette Primaire (Vert Sauge)

Dérivée de `#5F7161`. Ce sont les tons utilisés pour les actions principales.

| Tone | HEX | Usage MD3 |
|------|-----|-----------|
| T0 | `#000000` | — |
| T10 | `#0C2011` | On-primary (dark theme container) |
| T20 | `#203525` | On-primary-container (light) |
| T30 | `#354A38` | — |
| T40 | `#4A6050` | **Primary (light theme)** ← boutons filled, FAB |
| T50 | `#5F7161` | ← source exacte |
| T60 | `#76897A` | — |
| T70 | `#8FA494` | — |
| T80 | `#AABFAE` | **Primary (dark theme)** |
| T90 | `#C6DBCA` | **Primary Container (light)** |
| T95 | `#D4E9D8` | — |
| T98 | `#EBF5ED` | — |
| T99 | `#F4FAF5` | — |
| T100 | `#FFFFFF` | On-primary (light) |

### 3.2 Palette Secondaire (Vert Neutre / Gris-vert)

Même teinte, chroma réduit (~8). Accents discrets, filtres, sélections.

| Tone | HEX | Usage MD3 |
|------|-----|-----------|
| T40 | `#566358` | **Secondary (light theme)** |
| T80 | `#B9CCB9` | **Secondary (dark theme)** |
| T90 | `#D5E8D5` | **Secondary Container (light)** |
| T20 | `#243727` | On-secondary-container (light) |

### 3.3 Palette Tertiaire (Sable Chaud / Beige Doré)

Couleur complémentaire — apporte chaleur et contraste au vert sauge. Idéal pour les prix, badges, highlights.

| Tone | HEX | Usage MD3 |
|------|-----|-----------|
| T40 | `#6B5D3F` | **Tertiary (light theme)** |
| T80 | `#D4BC8B` | **Tertiary (dark theme)** |
| T90 | `#F0D8A5` | **Tertiary Container (light)** |
| T20 | `#3A2F13` | On-tertiary-container (light) |

> **Pourquoi ce choix ?** Le sable doré/beige est le complémentaire naturel du vert sauge. Il évoque le luxe discret, parfait pour afficher les prix ou mettre en avant un produit important. C'est ce contraste qu'utilisent des marques comme Aesop ou L'Occitane.

### 3.4 Palette Erreur (Standard MD3)

| Tone | HEX | Usage MD3 |
|------|-----|-----------|
| T40 | `#BA1A1A` | **Error (light theme)** |
| T80 | `#FFB4AB` | **Error (dark theme)** |
| T90 | `#FFDAD6` | **Error Container (light)** |
| T10 | `#410002` | On-error-container (light) |

### 3.5 Palette Neutre (Surfaces & Fonds)

Dérivée du vert sauge, chroma quasi-nul (~4). Ce sont les couleurs des backgrounds et surfaces.

| Tone | HEX | Usage MD3 |
|------|-----|-----------|
| T6 | `#111411` | **Surface (dark theme)** |
| T10 | `#191C1A` | On-surface (dark) |
| T17 | `#252925` | Surface-container (dark) |
| T22 | `#2A2E2A` | Surface-container-high (dark) |
| T87 | `#DAE0DA` | Surface-container-high (light) |
| T92 | `#E8EEE8` | Surface-container (light) |
| T94 | `#EEF3EE` | Surface-container-low (light) |
| T96 | `#F2F7F2` | Surface-container-lowest (light) |
| **T98** | **`#F4F8F4`** | **← BLANC DE FOND (Surface light theme)** |
| T99 | `#F7FBF7` | Surface-bright (light) |
| T100 | `#FFFFFF` | — |

---

## 4. LE BLANC DE L'APPLICATION

> **`#F4F8F4`** — Neutral Tone 98

C'est le fond officiel de NÉCESS. en mode clair.

Ce n'est pas un blanc pur `#FFFFFF`. C'est le **tone 98** de la palette neutre dérivée du vert sauge. En pratique, il est **imperceptiblement teinté de vert** (1–2% de saturation), ce qui crée une cohérence subliminal avec la couleur de marque. À l'œil nu, il se lit comme un blanc propre et élégant.

| Contexte | Couleur | Token |
|----------|---------|-------|
| Fond de page principal | `#F4F8F4` | `surface` |
| Fond de carte / composant | `#EEF3EE` | `surface-container-low` |
| Fond de card plus prominente | `#E8EEE8` | `surface-container` |
| Fond dialog / modal | `#DAE0DA` | `surface-container-high` |

---

## 5. Rôles Couleur — Mapping Complet NÉCESS.

### Mode Clair (Light Theme)

| Rôle | HEX | Usage dans NÉCESS. |
|------|-----|-------------------|
| `primary` | `#4A6050` | Bouton "Ajouter", FAB, bouton principal |
| `on-primary` | `#FFFFFF` | Texte/icône sur bouton primaire |
| `primary-container` | `#C6DBCA` | Chips de catégorie sélectionnée, badge |
| `on-primary-container` | `#203525` | Texte sur chips |
| `secondary` | `#566358` | Boutons secondaires, filtres |
| `on-secondary` | `#FFFFFF` | Texte sur bouton secondaire |
| `secondary-container` | `#D5E8D5` | Tab active, sélection |
| `on-secondary-container` | `#243727` | Texte sur tab active |
| `tertiary` | `#6B5D3F` | Prix, badges "À acheter", highlights |
| `on-tertiary` | `#FFFFFF` | Texte sur prix |
| `tertiary-container` | `#F0D8A5` | Fond badge prix |
| `on-tertiary-container` | `#3A2F13` | Texte prix sur fond badge |
| `error` | `#BA1A1A` | Erreur, suppression |
| `surface` | `#F4F8F4` | **FOND PRINCIPAL** |
| `surface-container-low` | `#EEF3EE` | Fond des cards produit |
| `surface-container` | `#E8EEE8` | Nav bar, menus |
| `on-surface` | `#191C1A` | Texte principal (noms produits, titres) |
| `on-surface-variant` | `#3F4940` | Texte secondaire (catégorie, description) |
| `outline` | `#6F796F` | Bordures fonctionnelles |
| `outline-variant` | `#BEC9BE` | Séparateurs, dividers |

### Mode Sombre (Dark Theme)

| Rôle | HEX | Usage dans NÉCESS. |
|------|-----|-------------------|
| `primary` | `#AABFAE` | Bouton principal (dark) |
| `on-primary` | `#203525` | Texte sur bouton (dark) |
| `primary-container` | `#354A38` | Chips catégorie (dark) |
| `on-primary-container` | `#C6DBCA` | Texte chips (dark) |
| `secondary` | `#B9CCB9` | Boutons secondaires (dark) |
| `tertiary` | `#D4BC8B` | Prix, badges (dark) |
| `tertiary-container` | `#513E24` | Fond badge prix (dark) |
| `surface` | `#111411` | Fond principal (dark) |
| `surface-container-low` | `#1C201C` | Cards produit (dark) |
| `on-surface` | `#E2E3DE` | Texte principal (dark) |
| `on-surface-variant` | `#C2C9C0` | Texte secondaire (dark) |

---

## 6. Guide d'application — Quoi mettre où

### Hiérarchie des actions

```
Primary (#4A6050)   → L'action la PLUS importante sur l'écran
                      Ex: "Ajouter un produit", "Créer une liste"

Secondary (#566358) → Action secondaire, confirmation
                      Ex: "Modifier", "Trier", "Filtrer"

Tertiary (#6B5D3F)  → Accent informatif, non-interactif
                      Ex: Prix d'un produit, badge "En stock"

Surface Container   → Composants passifs
                      Ex: Cards de produits, sections de liste
```

### Règles typographiques par couleur

| Texte | Couleur token | Exemple |
|-------|---------------|---------|
| Titre principal (nom produit) | `on-surface` = `#191C1A` | "Gel douche Dove" |
| Sous-titre (catégorie) | `on-surface-variant` = `#3F4940` | "Douche · Soin corps" |
| Prix | `tertiary` = `#6B5D3F` sur fond `surface` | "12,90 €" |
| Prix sur badge | `on-tertiary-container` sur `tertiary-container` | badge coloré |
| Texte sur bouton vert | `on-primary` = `#FFFFFF` | "Ajouter" |
| Texte désactivé | `on-surface-variant` à 38% opacité | — |

### Ne jamais faire

- ❌ Texte `on-surface` sur fond `primary` → mauvais contraste
- ❌ Texte `primary` sur fond `primary-container` → inter-groupe interdit
- ❌ Utiliser `#5F7161` directement dans les composants (utiliser les rôles)
- ❌ Couleurs hexadécimales libres dans les StyleSheet (toujours passer par `colors.ts`)

---

## 7. Résumé — Fichier `constants/colors.ts`

```ts
// Couleurs NÉCESS. — Light theme (référence principale)
// Basé sur MD3, source #5F7161 (Vert Sauge)

export const Colors = {
  light: {
    // Primary — Vert Sauge
    primary:              '#4A6050',
    onPrimary:            '#FFFFFF',
    primaryContainer:     '#C6DBCA',
    onPrimaryContainer:   '#203525',

    // Secondary — Vert neutre
    secondary:            '#566358',
    onSecondary:          '#FFFFFF',
    secondaryContainer:   '#D5E8D5',
    onSecondaryContainer: '#243727',

    // Tertiary — Sable doré (prix, highlights)
    tertiary:             '#6B5D3F',
    onTertiary:           '#FFFFFF',
    tertiaryContainer:    '#F0D8A5',
    onTertiaryContainer:  '#3A2F13',

    // Error
    error:                '#BA1A1A',
    onError:              '#FFFFFF',
    errorContainer:       '#FFDAD6',
    onErrorContainer:     '#410002',

    // Surfaces — LE FOND DE L'APP = #F4F8F4
    surface:                    '#F4F8F4',  // ← BLANC DE FOND
    surfaceDim:                 '#D5DBD5',
    surfaceBright:              '#F7FBF7',
    surfaceContainerLowest:     '#F2F7F2',
    surfaceContainerLow:        '#EEF3EE',
    surfaceContainer:           '#E8EEE8',
    surfaceContainerHigh:       '#DAE0DA',
    surfaceContainerHighest:    '#D4DDD4',

    onSurface:                  '#191C1A',  // texte principal
    onSurfaceVariant:           '#3F4940',  // texte secondaire
    inverseSurface:             '#2E312E',
    inverseOnSurface:           '#EFF2EF',
    inversePrimary:             '#AABFAE',

    // Contours
    outline:                    '#6F796F',
    outlineVariant:             '#BEC9BE',

    // Utilitaires
    shadow:                     '#000000',
    scrim:                      '#000000',
  },

  dark: {
    primary:              '#AABFAE',
    onPrimary:            '#203525',
    primaryContainer:     '#354A38',
    onPrimaryContainer:   '#C6DBCA',

    secondary:            '#B9CCB9',
    onSecondary:          '#243727',
    secondaryContainer:   '#3D5640',
    onSecondaryContainer: '#D5E8D5',

    tertiary:             '#D4BC8B',
    onTertiary:           '#3A2F13',
    tertiaryContainer:    '#513E24',
    onTertiaryContainer:  '#F0D8A5',

    error:                '#FFB4AB',
    onError:              '#690005',
    errorContainer:       '#93000A',
    onErrorContainer:     '#FFDAD6',

    surface:                    '#111411',  // ← FOND DARK
    surfaceDim:                 '#111411',
    surfaceBright:              '#363A36',
    surfaceContainerLowest:     '#0C0F0C',
    surfaceContainerLow:        '#1C201C',
    surfaceContainer:           '#202420',
    surfaceContainerHigh:       '#2A2E2A',
    surfaceContainerHighest:    '#353935',

    onSurface:                  '#E2E3DE',
    onSurfaceVariant:           '#C2C9C0',
    inverseSurface:             '#E2E3DE',
    inverseOnSurface:           '#2E312E',
    inversePrimary:             '#4A6050',

    outline:                    '#899289',
    outlineVariant:             '#3F4940',

    shadow:                     '#000000',
    scrim:                      '#000000',
  }
};
```

---

## 8. Grille invisible — Checklist par écran

Avant de coder chaque écran, vérifier :

- [ ] **Marges** : padding horizontal = 16dp de chaque côté
- [ ] **Espacement vertical** entre sections ≥ 24dp
- [ ] **Espacement vertical** entre éléments d'une même section : 8dp ou 12dp
- [ ] **Padding interne** des cards : 16dp sur tous les côtés
- [ ] **Hauteur zone tactile** de tout bouton/icône ≥ 48dp
- [ ] Toutes les valeurs d'espacement sont **multiples de 4**
- [ ] Texte principal → `on-surface`, texte secondaire → `on-surface-variant`
- [ ] Fond de page → `surface` (#F4F8F4 en light)
- [ ] Actions → `primary` uniquement pour la plus importante de l'écran

---

*Dernière mise à jour : Juillet 2026 — NÉCESS. v1*
