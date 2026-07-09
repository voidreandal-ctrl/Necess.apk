# NÉCESS. — Écran Ajout / Édition de produit
> Feature 2 · Flux de création et modification d'une fiche produit · MD3 v0.192

---

## 1. Objectif de l'écran

> "L'utilisateur vient ici pour **enregistrer un produit précis** qu'il veut retrouver et acheter."

L'enjeu central : capturer les deux informations qui permettent de **reconnaître le bon produit en magasin** — la **photo** et le **nom exact**. Tout le reste est secondaire.

Ce formulaire alimente :
- La liste *Ma liste* (le produit apparaît avec statut "À acheter")
- La bibliothèque *Produits* (réutilisation future)
- L'historique (si marqué acheté)

---

## 2. Deux modes : Ajout et Édition

| Mode | Point d'entrée | App Bar title | CTA |
|------|---------------|---------------|-----|
| **Ajout** | FAB de *Ma liste* | "Nouveau produit" | "Ajouter" |
| **Édition** | Tap "Modifier" depuis la fiche produit | "Modifier" | "Enregistrer" |

L'écran est identique structurellement. En mode Édition, les champs sont pré-remplis avec les données existantes.

---

## 3. Navigation et transition

### 3.1 Pattern de navigation

**Modal plein écran** (pas un Bottom Sheet pour le formulaire complet).

Justification MD3 : un Bottom Sheet est adapté aux formulaires courts (≤ 4 champs). Ce formulaire en compte jusqu'à 6 → Full-screen modal est prescrit.
*(Source : bottom-sheets.md H4 — "Ne pas surcharger avec des formulaires longs → Full-screen Dialog")*

Sur React Native / Expo : utiliser `modal` presentation dans le router Expo (Stack modal).

### 3.2 Transition d'ouverture — Shared Axis Z

- **Ouverture** : scale 0.92 → 1.0 + opacity 0 → 1, **300ms**, `easing-emphasized-decelerate` (cubic-bezier 0.05, 0.7, 0.1, 1.0)
- **Fermeture** : scale 1.0 → 0.92 + opacity 1 → 0, **250ms**, `easing-emphasized-accelerate` (cubic-bezier 0.3, 0.0, 0.8, 0.15)

En mode Ajout, l'animation part du point du FAB (bas-droit) → l'écran semble se déployer depuis le bouton.

---

## 4. Structure générale de l'écran

```
┌─────────────────────────────────────────────────┐
│  ×    Nouveau produit                [Ajouter]  │  ← Top App Bar Small, 64dp
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │                                         │   │
│  │          ZONE PHOTO — 200dp             │   │
│  │                                         │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  16dp ──────────────────────────────────────── │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │ Nom du produit *                         │  │  Text Field — Outlined
│  └──────────────────────────────────────────┘  │
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │ Marque                                   │  │  Text Field — Outlined
│  └──────────────────────────────────────────┘  │
│                                                 │
│  Catégorie                                      │  ← Body Medium, on-surface-variant
│  ← [Soin] [Douche] [Parfums] [Déo] [Autre] →  │  ← Filter Chips, scroll horizontal
│                                                 │
│  ┌──────────────────────────────────────────┐  │
│  │ Contenance · format                      │  │  Text Field — Outlined
│  └──────────────────────────────────────────┘  │
│                                                 │
│  ┌────────────────────────────────────┬──────┐ │
│  │ Prix habituel                      │   €  │ │  Text Field — Outlined + suffixe
│  └────────────────────────────────────┴──────┘ │
│                                                 │
│  16dp ──────────────────────────────────────── │
│                                                 │
└─────────────────────────────────────────────────┘
```

L'écran est scrollable. Le clavier est géré par `KeyboardAvoidingView` (le champ focusé reste toujours visible).

---

## 5. Top App Bar (Small)

```
┌─────────────────────────────────────────────────┐  64dp
│  [×]   Nouveau produit               [Ajouter]  │
└─────────────────────────────────────────────────┘
```

**Tokens :**

| Élément | Token | Valeur |
|---------|-------|--------|
| Container | `surface` | #F4F8F4 |
| Titre | `title-large` | GeistSans SemiBold 22sp |
| Titre couleur | `on-surface` | #191C1A |
| Icon bouton × | `on-surface` | #191C1A, 24px |
| Texte "Ajouter" | `primary` | #4A6050 |
| Texte "Ajouter" style | `label-large` | GeistSans SemiBold 14sp |

*(Source : app-bars.md — Small App Bar `title-large`, leading 1 icon button, trailing text action)*

**Comportements :**

- `×` (leading) : ferme l'écran sans sauvegarder. Si des champs ont été remplis → Dialog de confirmation "Abandonner les modifications ?"
- "Ajouter" / "Enregistrer" (trailing) : **désactivé** si le champ Nom est vide (`on-surface` à 38% opacity). **Actif** dès qu'un nom est saisi.
- L'App Bar reste sticky (non-scrollable) — le formulaire scroll dessous.

---

## 6. Zone photo

La photo est l'information la plus critique pour reconnaître le produit en magasin. Elle occupe le haut de l'écran pour en signaler l'importance.

### 6.1 État vide

```
┌──────────────────────────────────────────────────┐  200dp
│                                                  │
│              [📷]  (icône 32dp)                  │
│          Ajouter une photo                       │  ← Body Medium, on-surface-variant
│       Appareil photo ou galerie                  │  ← Label Medium, on-surface-variant
│                                                  │
└──────────────────────────────────────────────────┘
```

**Tokens :**

| Propriété | Token | Valeur |
|-----------|-------|--------|
| Fond | `surface-container-low` | #EEF3EE |
| Icône | `on-surface-variant` | #3F4940 |
| Texte principal | `on-surface-variant` / Body Medium | 14sp |
| Texte secondaire | `on-surface-variant` / Label Medium | 12sp |
| Border | `outline-variant` 1.5dp, tirets 6dp gap | #BEC9BE |
| Coins | `corner-medium` → **12dp** | cohérent avec les cards |
| Hauteur | **200dp** | |

Le rectangle entier est tappable (zone tactile 200dp de hauteur). En tapant → ouvre le **Bottom Sheet source picker** (voir §8).

### 6.2 État avec photo

```
┌──────────────────────────────────────────────────┐  200dp
│  [=== Photo du produit, resizeMode: cover ====] │
│                                    ┌──────────┐ │
│                                    │  ✏️  32dp │ │  ← Icon Button, coin bas-droit
│                                    └──────────┘ │
└──────────────────────────────────────────────────┘
```

**Tokens :**

| Propriété | Token | Valeur |
|-----------|-------|--------|
| Photo | `resizeMode: cover` | pleine largeur |
| Coins | `corner-medium` → 12dp | |
| Bouton "Changer" fond | `primary-container` | #C6DBCA |
| Bouton "Changer" icône | `on-primary-container` | #203525 |
| Bouton shape | `corner-full` | 9999dp |
| Bouton taille | 40dp (Icon Button standard) | |
| Positionnement | bottom: 8dp, right: 8dp | |

Tap sur le bouton "Changer" → même Bottom Sheet source picker.
Tap sur la photo hors du bouton → même Bottom Sheet.

**Transition photo ajoutée :** fade in 200ms `easing-standard`. Le bouton "Changer" fait un fade in simultané.

---

## 7. Formulaire — Champs texte (Outlined)

### 7.1 Choix de variante : Outlined

Ce formulaire utilise uniquement la variante **Outlined** (pas Filled).

Justification : formulaire de saisie explicite avec plusieurs champs → Outlined est prescrit.
*(Source : text-fields.md H1 — "Outlined = Formulaires longs, contenu dense")*

Règle : ne jamais mélanger Filled et Outlined dans le même formulaire.

### 7.2 Tokens Outlined Text Field

| Token | Valeur |
|-------|--------|
| `container-shape` | `corner-extra-small` → **4dp** tous les coins |
| `container-height` | **56dp** |
| `padding-horizontal` | **16dp** |
| Contour (default) | `outline` 1dp → #6F796F |
| Contour (focus) | `primary` 2dp → #4A6050 |
| Contour (erreur) | `error` 2dp → #BA1A1A |
| Label (défaut, vide) | `on-surface-variant` / Body Large → #3F4940 |
| Label (focus) | `primary` / Body Small → #4A6050 |
| Label (rempli, sans focus) | `on-surface-variant` / Body Small → #3F4940 |
| Texte saisi | `on-surface` / Body Large → #191C1A |
| Curseur | `primary` → #4A6050 |
| Disabled | `on-surface` 12% contour, `on-surface` 38% texte |

**Comportement floating label (MD3 spec) :**
1. **Vide, sans focus** : label centré verticalement dans le champ (`body-large`, `on-surface-variant`)
2. **Focus OU rempli** : label monte → s'affiche en haut du container (`body-small`), change de couleur (`primary` si focus, `on-surface-variant` si rempli sans focus)
3. **Erreur** : label et contour en `error`

### 7.3 Champs du formulaire

| # | Label | Keyboard type | Obligatoire | Notes |
|---|-------|--------------|------------|-------|
| 1 | "Nom du produit" | default | ✓ (marqué `*`) | Autofocus à l'ouverture de l'écran |
| 2 | "Marque" | default | — | |
| 3 | "Contenance · format" | default | — | Placeholder hint : "250 ml, 100 g, 50 unités…" |
| 4 | "Prix habituel" | decimal-pad | — | Suffixe "€" (voir §7.4) |

Texte helper sous "Nom du produit" quand en erreur : `"Le nom est requis"` (Body Small, `error`).

Ordre des champs : du plus critique au moins critique. La catégorie est gérée par chips (§8), pas par un text field.

### 7.4 Champ prix — suffixe €

```
┌──────────────────────────────────────┬──────┐  56dp
│ Prix habituel                        │  €   │
└──────────────────────────────────────┴──────┘
```

Le suffixe "€" est un Trailing Icon de type texte (non interactif).
*(Source : text-fields.md H6 — Suffixe inline, `body-large`, `on-surface-variant`)*

Token suffixe : `on-surface-variant` / Body Large.

---

## 8. Sélection de catégorie — Filter Chips

Pas de dropdown. Les catégories sont peu nombreuses et connues → **Filter Chips en scroll horizontal**, cohérent avec les chips de filtre de *Ma liste*.

### 8.1 Layout

```
  Catégorie                                         ← Label Body Medium, on-surface-variant
  ──────────────────────────────────────────────
  ← [✓ Soin corps] [Douche] [Parfums] [Déo] [Autre] →
```

Scroll horizontal, `showsHorizontalScrollIndicator: false`.
Padding horizontal : 16dp. Gap entre chips : 8dp.

### 8.2 Tokens Filter Chip

| État | Container | Contour | Texte | Icône |
|------|-----------|---------|-------|-------|
| Inactif | `surface-container-low` → #EEF3EE | `outline` 1dp → #6F796F | `on-surface-variant` → #3F4940 | — |
| Actif | `secondary-container` → #D5E8D5 | aucun | `on-secondary-container` → #243727 | ✓ check 18dp |

> **Note cohérence avec Ma liste** : les chips de filtres de *Ma liste* utilisent également `surface-container-low` pour l'état inactif (pas transparent). Le même comportement s'applique ici pour une expérience unifiée.
>
> **Note touch target** : les chips font 32dp de hauteur. En React Native, appliquer `hitSlop={{ top: 8, bottom: 8 }}` pour garantir la zone tactile minimale de **48dp** prescrite par MD3. *(Source : necess-design-tokens.md §8 — "Hauteur minimale zone tactile : 48dp")*

Shape : `corner-small` → **8dp**
Hauteur : **32dp**
Padding horizontal : 8dp (sans icône) / 12dp leading + 8dp trailing (avec check)
Font : `label-large`, GeistSans SemiBold 14sp

*(Source : chips.md — Filter Chip tokens, H3 — état sélectionné)*

### 8.3 Catégories disponibles

```
Parfums · Douche · Soin corps · Déodorants · Autre
```

> **Alignement avec Ma liste** : ces catégories correspondent exactement aux filtres de la Home Screen (`docs/necess-home-screen.md §4`). Tout ajout ou renommage de catégorie ici doit être répercuté sur les chips de filtres de *Ma liste* pour maintenir la parité du modèle de données.

**Comportement :** sélection unique (une seule catégorie active à la fois). Une catégorie est toujours sélectionnée — default : "Autre" à l'ouverture.

---

## 9. Bottom Sheet — Sélection source photo

Déclenché par : tap sur la zone photo (vide ou avec photo).

**Variante : Modal Bottom Sheet** (l'utilisateur doit choisir une option ou fermer).
*(Source : bottom-sheets.md H1 — Modal pour focus temporaire)*

### 9.1 Structure

```
  ─────────  ← Drag handle 32×4dp, on-surface-variant, corner-full
                          ← 12dp margin-top

  Choisir une photo                        ← Title Medium, on-surface

  ────────────────────────────────────────

  📷  Appareil photo                       ← List item 56dp, Body Large, on-surface
  🖼️  Galerie photos                        ← List item 56dp, Body Large, on-surface

  ────────────────────────────────────────  ← Séparateur optionnel
  ✕  Annuler                               ← List item 56dp, Label Large, on-surface-variant

  [== safe area inset bottom ==]
```

### 9.2 Tokens

| Propriété | Token | Valeur |
|-----------|-------|--------|
| Container | `surface-container-low` | #EEF3EE |
| Shape | `corner-extra-large-top` → **28dp 28dp 0 0** | |
| Drag handle | `on-surface-variant` 4×32dp, `corner-full` | |
| Scrim | `#000000` à 0.32 opacité | |
| Icône list items | `on-surface-variant` | 24dp |
| Texte "Choisir une photo" | `title-medium`, `on-surface` | GeistSans SemiBold 16sp |

*(Source : bottom-sheets.md — `container-color: surface-container-low`, `corner-extra-large-top: 28px`, `scrim: 0.32`)*

**Transition :** slide up depuis le bas, 300ms `easing-emphasized-decelerate`.
**Fermeture :** swipe down, tap scrim, ou tap "Annuler" → slide down 250ms `easing-emphasized-accelerate`.

---

## 10. Dialog — Confirmation d'abandon

Déclenché si : l'utilisateur tape `×` (fermer) ET au moins un champ a été rempli.

```
┌─────────────────────────────────────────┐
│                                         │
│  Abandonner les modifications ?         │  ← Headline Small, on-surface
│                                         │
│  Les informations saisies ne seront     │
│  pas enregistrées.                      │  ← Body Medium, on-surface-variant
│                                         │
│  ─────────────────────────────────────  │
│              [Continuer] [Abandonner]   │  ← Text Buttons
│                                         │
└─────────────────────────────────────────┘
```

- "Continuer" → ferme le Dialog, reste sur le formulaire
- "Abandonner" → ferme le Dialog ET le formulaire (perd les données)

Tokens Dialog :
- Container : `surface-container-high`, `corner-extra-large` (28dp)
- Titre : `headline-small`, `on-surface`
- Corps : `body-medium`, `on-surface-variant`
- Boutons : Text Buttons, `primary`

---

## 11. Hiérarchie visuelle de l'écran

*(Source : typography-applying.md H1 — max 3 niveaux, hiérarchie immédiate)*

```
NIVEAU 1 — PRIMAIRE (où l'œil va en premier)
  └── Zone photo (200dp, haut de l'écran)
      Signal : taille, position dominante

NIVEAU 2 — SECONDAIRE (ce qui est actionnable)
  ├── Champ "Nom du produit" (autofocus, premier champ)
  └── Bouton "Ajouter" (App Bar, état disabled/active clair)

NIVEAU 3 — TERTIAIRE (complément)
  ├── Champ "Marque"
  ├── Filter chips catégorie
  ├── Champ "Contenance"
  ├── Champ "Prix habituel"
  └── Bouton "×" (fermer)
```

---

## 12. États et interactions

### 12.1 Tableau des interactions

| Geste | Zone | Action |
|-------|------|--------|
| Tap | Zone photo vide | Ouvre Bottom Sheet source picker |
| Tap | Zone photo avec photo | Ouvre Bottom Sheet source picker (remplacer) |
| Tap | Bouton ✏️ "Changer" | Ouvre Bottom Sheet source picker |
| Tap | Chip catégorie | Sélectionne la catégorie (désélectionne l'ancienne) |
| Tap | Bouton "×" (App Bar) | Ferme (dialog si données saisies) |
| Tap | Bouton "Ajouter" (actif) | Sauvegarde + ferme + ajoute à la liste |
| Tap | Bouton "Ajouter" (désactivé) | Aucun effet (visuellement inerte) |
| Tap hors clavier | Partout | Dismiss le clavier |
| Scroll | Corps formulaire | Scroll naturel, App Bar reste sticky |

### 12.2 État du bouton "Ajouter"

| Condition | État | Apparence |
|-----------|------|-----------|
| Champ "Nom" vide | Disabled | `on-surface` 38% opacity, `label-large` |
| Champ "Nom" rempli | Actif | `primary` (#4A6050), `label-large` SemiBold |
| Sauvegarde en cours | Loading | `CircularProgressIndicator` small remplace le texte |

### 12.3 Gestion clavier

Utiliser `KeyboardAvoidingView` (comportement `padding` sur iOS, `height` sur Android). Le champ focusé doit toujours rester visible au-dessus du clavier. Sur iOS, `scrollToField` au focus de chaque champ.

### 12.4 Permission caméra refusée

Si l'utilisateur tape "Appareil photo" dans le Bottom Sheet et que la permission est refusée par l'OS :
- Afficher un **Dialog simple** (pas la Bottom Sheet) :
  - Titre : "Accès à la caméra nécessaire"
  - Corps : "Autorisez NÉCESS. à accéder à l'appareil photo dans les Réglages."
  - Boutons : "Annuler" (Text) + "Ouvrir les réglages" (Text, `primary`) → `Linking.openSettings()`
- Si la permission est "undetermined" → déclencher le prompt OS natif directement via `expo-image-picker`.
- Si la permission est "granted" → ouvrir la caméra directement.

### 12.5 Suppression de la photo existante

Disponible **uniquement en mode Édition** (quand une photo existe déjà).

Ajouter dans le Bottom Sheet source picker un 3ème item :

```
  📷  Appareil photo
  🖼️  Galerie photos
  ────────────────────────────────
  🗑️  Supprimer la photo           ← List item, on-error, label-large
```

- Icône et texte : `error` (`#BA1A1A`) pour signaler que c'est une action destructive
- Tap → confirmation Dialog : "Supprimer la photo ?"  
  Boutons : "Annuler" / "Supprimer" (`error` color)
- Après confirmation → la zone photo revient en état vide

### 12.6 Dirty check en mode Édition

En mode Édition, le Dialog de confirmation d'abandon doit comparer l'état actuel avec les **valeurs initiales** (état au chargement), pas seulement détecter si "un champ est non-vide".

Logique :
```
isDirty = currentState !== initialState
// Comparer : name, brand, category, format, price, photoUri
```

Si `isDirty === false` → fermer directement sans Dialog.
Si `isDirty === true` → afficher le Dialog "Abandonner les modifications ?"

Cette logique est différente du mode Ajout (où tout champ non-vide = dirty), car en Édition les champs sont pré-remplis dès l'ouverture.

---

## 13. Modèle de données — Product

Structure TypeScript à implémenter au moment du code :

```ts
// Aligné avec les catégories de la Home Screen (docs/necess-home-screen.md §4)
export type ProductCategory =
  | 'parfums'
  | 'douche'
  | 'soin_corps'
  | 'deodorants'
  | 'autre';

export type ProductStatus = 'to_buy' | 'bought' | 'recurring';

export interface Product {
  id: string;            // UUID — généré à la création
  name: string;          // Obligatoire
  brand?: string;        // Optionnel
  category: ProductCategory; // Toujours défini (default: 'autre')
  format?: string;       // "250 ml", "100 g", etc.
  price?: number;        // Prix habituel (en euros)
  status: ProductStatus; // Default: 'to_buy' à la création
  photoUri?: string;     // URI local (expo-image-picker)
  createdAt: string;     // ISO date string
  lastBoughtAt?: string; // ISO date — pour l'historique (undefined = jamais acheté)
}
```

**Persistence :** AsyncStorage, clé `'necess:products'`, JSON.stringify de `Product[]`.
Stratégie : charger au démarrage, sauvegarder à chaque mutation (ajout, édition, suppression).

---

## 14. Bibliothèques nécessaires (Expo)

| Besoin | Bibliothèque | Commande |
|--------|-------------|---------|
| Sélection photo / caméra | `expo-image-picker` | déjà dans expo SDK |
| UUID pour les IDs | `uuid` ou `expo-crypto` | `expo-crypto` (intégré SDK) |
| Persistence | `@react-native-async-storage/async-storage` | déjà installé |
| Clavier avoidance | `KeyboardAvoidingView` | intégré React Native |

---

## 15. Tokens de design — Checklist d'implémentation

| Élément | Fond | Texte / Icône | Shape |
|---------|------|---------------|-------|
| App Bar Small | `surface` #F4F8F4 | `on-surface` #191C1A | — |
| Texte "Ajouter" actif | — | `primary` #4A6050 | — |
| Texte "Ajouter" désactivé | — | `on-surface` 38% opacity | — |
| Zone photo vide | `surface-container-low` #EEF3EE | `on-surface-variant` #3F4940 | `corner-medium` 12dp |
| Zone photo avec photo | image cover | — | `corner-medium` 12dp |
| Bouton "Changer" | `primary-container` #C6DBCA | `on-primary-container` #203525 | `corner-full` |
| Text Field Outlined (default) | transparent | `on-surface` #191C1A, outline `#6F796F` 1dp | `corner-extra-small` 4dp |
| Text Field Outlined (focus) | transparent | `primary` #4A6050, outline 2dp | `corner-extra-small` 4dp |
| Label section "Catégorie" | — | `on-surface-variant` #3F4940 / Body Medium | — |
| Filter Chip inactif | `surface-container-low` #EEF3EE | `on-surface-variant` #3F4940, outline `#6F796F` 1dp | `corner-small` 8dp |
| Filter Chip actif | `secondary-container` #D5E8D5 | `on-secondary-container` #243727 | `corner-small` 8dp |
| Bottom Sheet | `surface-container-low` #EEF3EE | `on-surface` #191C1A | `corner-extra-large-top` 28dp |
| Scrim | `#000000` 32% opacity | — | — |
| Dialog container | `surface-container-high` #DAE0DA | `on-surface` #191C1A titre, `on-surface-variant` #3F4940 corps | `corner-extra-large` 28dp |

---

## 16. Espacement — Checklist

| Propriété | Valeur | Multiple de 4dp |
|-----------|--------|----------------|
| Padding horizontal global | 16dp | ✅ |
| Hauteur zone photo | 200dp | ✅ |
| Gap zone photo → premier champ | 24dp | ✅ |
| Gap entre champs texte | 16dp | ✅ |
| Gap section catégorie → champ suivant | 24dp | ✅ |
| Label "Catégorie" → chips | 8dp | ✅ |
| Gap entre chips | 8dp | ✅ |
| Hauteur Text Field | 56dp | ✅ |
| Hauteur chip | 32dp | ✅ |
| Padding bottom safe (formulaire) | 32dp + safe area | ✅ |
| Marge App Bar → zone photo | 0dp (collé) | ✅ |

---

## 17. Typographie par élément

*(Source : typography-applying.md H4 — ne pas déroger aux tokens prescrits par composant)*

| Élément | Style | Font | Size | Weight |
|---------|-------|------|------|--------|
| App Bar titre | `title-large` | GeistSans SemiBold | 22sp | 600 |
| Bouton "Ajouter" | `label-large` | GeistSans SemiBold | 14sp | 600 |
| Label texte "Catégorie" | `body-medium` | GeistSans Regular | 14sp | 400 |
| Text Field — saisie | `body-large` | GeistSans Regular | 16sp | 400 |
| Text Field — label flottant (haut) | `body-small` | GeistSans Regular | 12sp | 400 |
| Text Field — helper / erreur | `body-small` | GeistSans Regular | 12sp | 400 |
| Filter chip label | `label-large` | GeistSans SemiBold | 14sp | 600 |
| Bottom Sheet titre | `title-medium` | GeistSans SemiBold | 16sp | 600 |
| Bottom Sheet list items | `body-large` | GeistSans Regular | 16sp | 400 |
| Zone photo — texte principal | `body-medium` | GeistSans Regular | 14sp | 400 |
| Zone photo — texte secondaire | `label-medium` | GeistSans Regular | 12sp | 400 |

---

## 18. Flux complet — Vue d'ensemble

```
[Ma liste]
    │
    ▼ Tap FAB
[Add Product — Nouveau produit]
    │
    ├── (optionnel) Tap zone photo
    │       ▼
    │   [Bottom Sheet — Choisir source]
    │       ├── Appareil photo → expo-image-picker camera
    │       └── Galerie → expo-image-picker library
    │           ▼
    │       [Zone photo mise à jour — fade in]
    │
    ├── Saisie Nom (autofocus)
    ├── Saisie Marque (optionnel)
    ├── Tap chip catégorie
    ├── Saisie Contenance (optionnel)
    ├── Saisie Prix (optionnel)
    │
    └── Tap "Ajouter"
            │
            ├── Valide (Nom non vide) →
            │       Crée Product avec UUID + date
            │       Sauvegarde AsyncStorage
            │       Ferme l'écran (transition inverse)
            │       [Ma liste] affiche le nouveau produit
            │
            └── Invalide (Nom vide) → bouton disabled, rien
```

---

*Dernière mise à jour : 2026-07-09 · Basé sur MD3 spec-version v0.192*
