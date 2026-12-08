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
