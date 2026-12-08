# ui/ — Kit UI générique

Composants réutilisables, destinés à être extraits tel quel dans un package.

**Règle stricte** : rien ici n'importe quoi que ce soit hors de `ui/` (hors `vue`). Pas d'Inertia, pas
d'enum, pas de vocabulaire du jeu. Si un composant a besoin d'un import du jeu, il n'est pas encore
générique : on le laisse dans `Components/`.

Import : `import Card from '@ui/Card.vue';`

| Composant | Rôle |
|---|---|
| `Card` | Carte standard (ton, padding, titre, actions d'en-tête, corps défilant en option). |
| `ScrollPane` | Zone qui défile dans un conteneur à hauteur contrainte (`flex-1 min-h-0 overflow-y-auto`). |
| `SplitLayout` | Deux colonnes à hauteur d'écran sur grand écran (liste + détail), empilées sur mobile. |
| `InlineEdit` | Valeur modifiable au clic : Entrée/flou enregistre, Échap annule. |
| `ProgressBar` | Jauge colorée par seuils (ou ton fixe). |
| `Badge`, `ButtonPrimary/Secondary/Danger`, `ButtonGroup` | Pastilles et boutons (recettes dans `buttonStyles.js`). |
| `InputText`, `InputSelect`, `InputLabel`, `InputError`, `FormField`, `Checkbox`, `FormErrorList`, `PasswordToggle` | Formulaires (recette dans `fieldStyles.js`). |
| `TabBar`, `Dropdown` | Navigation. |
| `Modal`, `AppDialog` + `useDialog.js` | Dialogues (`confirmDialog()` ouvre `AppDialog`). |
| `SectionTitle`, `H2`, `ConfigRange`, `ConfigToggle`, `ConfigSection`, `ContentTransition` | Titres, réglages, fondu de page. |

Restent volontairement dans `Components/` : les composants à thème pixel (`PixelLoader`,
`LoadingOverlay`) et tout ce qui connaît joueurs, équipes ou nations.

## Hauteur disponible : `--ui-chrome-h`

`SplitLayout` calcule sa hauteur par `100vh - var(--ui-chrome-h)`, c'est-à-dire la hauteur de ce
qui entoure le contenu (barre de navigation + marges). Défaut : `11rem`. Une appli dont la navbar
change de taille définit simplement la variable sur un parent (`style="--ui-chrome-h: 9rem"`).

## Jetons de design (couleurs sémantiques)

Les composants n'utilisent pas `teal-500` ou `slate-700` en dur mais des noms de rôle, branchés sur des
variables CSS (`tokens.css`) via un preset Tailwind (`tailwind-preset.js`).

| Jeton | Rôle | Exemples |
|---|---|---|
| `accent-50…900` | couleur de marque (aujourd'hui teal) | `bg-accent-500`, `ring-accent-400` |
| `danger-50…900` | erreur, suppression (rose) | `text-danger-600` |
| `positive-50…900` | succès (emerald) | `bg-positive-500` |
| `warning-50…900` | avertissement (amber) | `bg-warning-400` |
| `ink`, `ink-strong`, `ink-soft`, `ink-muted`, `ink-faint`, `ink-ghost` | texte, du plus fort au plus discret | `text-ink-muted` |
| `surface`, `surface-muted`, `surface-sunken`, `surface-strong` | fonds | `bg-surface-muted` |
| `line`, `line-strong` | bordures et séparateurs | `border-line` |

Installation dans un projet : `presets: [uiPreset]` dans `tailwind.config.js` et `import '@ui/tokens.css'`
dans le point d'entrée. **Changer de thème = redéfinir les variables `--ui-*`** (sur `:root` ou sur un
conteneur), sans toucher aux composants. Les valeurs sont des canaux RGB (`20 184 166`) pour que
l'opacité fonctionne (`bg-accent-500/50`).

Le jeu (hors `ui/`) utilise ces mêmes jetons : plus de `teal-*`, `rose-*`, `emerald-*` ni `amber-*` en dur.
Restent en dur, volontairement : les fonds sombres (`slate-900`, `950`, `700`…), les barres décoratives
(`bg-slate-300/400/500`), `stroke-slate-400` et les neutres des pages à thème sombre (Welcome, Guide,
PublicLayout, démo, `LoadingOverlay`, `PlayerPhoto`, `MatchReplayPitch`). Les échelles de couleur vont
de 50 à 900 ; `ink-strong` (slate-800) et `ink-ghost` (slate-300) complètent les neutres.
