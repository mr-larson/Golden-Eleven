# Inventaire UI Kit — Golden Eleven

Inventaire en lecture seule du front (`resources/js`), établi le 2026-12-08. Objectif : savoir
ce qui entre dans un futur dossier `ui/` générique, ce qui doit être nettoyé avant, et ce qui
reste propre au jeu. Aucun fichier de code n'a été modifié.

Volume : 99 pages (~16 600 lignes), 70 composants dans `Components/`, 4 layouts,
2 directives, 6 composables.

## 1. Composants génériques, prêts ou presque (→ `ui/`)

Critère : aucune dépendance Inertia ni vocabulaire du jeu, et utilisé plusieurs fois.

| Composant | Usages | Remarque |
|---|---|---|
| `Panel` | 46 | Base de la future `Card` (tons muted/white/amber, padding sm/md). |
| `SectionTitle`, `H2` | 30 / 21 | Triviaux, à garder tels quels. |
| `ButtonPrimary/Secondary/Danger`, `ButtonGroup` + `buttonStyles.js` | 23 / 14 / 6 / 5 | Recette propre (pilule, 3 tailles). |
| `Modal`, `AppDialog` + `useDialog` | 16 / 1 | Génériques. |
| `Badge` | 11 | Teintes nommées ; `PositionBadge` en est une variante métier. |
| `InputText`, `InputSelect`, `InputLabel`, `InputError`, `FormField`, `Checkbox`, `FormErrorList` + `fieldStyles.js` | 10 / 4 / 8 / 7 / 3… | Recette propre (pill/rect, focus teal). |
| `TabBar` | 6 | Le plus abouti : ARIA, clavier, indicateur animé, tooltips. |
| `Dropdown` | 1 | Générique (`DropdownLink` dépend d'Inertia `Link`). |
| `ContentTransition` | 2 | Fondu entre pages, respecte `prefers-reduced-motion`. |
| `LoadingOverlay`, `PixelLoader`, `PasswordToggle` | 2 / 4 / 1 | Génériques. |
| `ConfigRange`, `ConfigToggle`, `ConfigSection` | 3 / 2 / 2 | Contrôles de réglages, génériques. |

## 2. À rendre génériques avant extraction

| Élément | Problème | Action |
|---|---|---|
| `EntityEditor` (5 usages) | Pas lié à Inertia, mais la hauteur `lg:h-[calc(100vh-11rem)]` est en dur et suppose la hauteur de la navbar. | Extraire `SplitLayout` + `ScrollPane` avec une variable CSS `--header-h`. |
| `useEntityEditor` | Lié à Inertia `useForm` et à `confirmDialog`. | Accepter un « formulaire » minimal (valeurs, erreurs, `defaults`) au lieu d'`useForm`. |
| `FlashToasts` | Lit `usePage().props.flash`. | Séparer l'affichage (kit) de la source des messages (jeu). |
| `EditorSubNav` | Lien retour = Inertia `Link` ; icônes indexées par libellé français (`Joueurs`, `Équipes`…). | Passer l'icône en prop, rendre le lien injectable. |
| `EditorFilterBar`, `EditorFilterSelect` | Génériques dans l'idée, câblés sur les filtres du jeu autour d'eux. | À revoir une fois `SplitLayout` posé. |
| `StaminaBar`, `TeamRecordBars` | Génériques dans la forme, nommés métier. | Devenir `ProgressBar` / `StackedBar`. |
| Édition au clic | Pas de composant : le pattern existe en ligne (stats d'un joueur, numéro de maillot). | Créer `InlineEdit`. |

## 3. Composants métier (restent dans le jeu)

Dépendent des joueurs, équipes, nations ou positions :
`PlayersEditor` (397 lignes, 17 références métier), `TeamsEditor` (270, 26), `PlayerFormFields`,
`TeamFormFields`, `PlayerDetailModal`, `PlayerPhoto`, `PlayerAvatar`, `TeamLogo`, `TeamLogoImage`,
`NationFlag`, `PositionBadge`, `PositionCounts`, `PlayerStatsPreview`, `FreePlayerPicker`,
`SecondaryPositionsPicker`, `SpecialMovesEditor`, `UniverseSelector`, `CompetitionTypeCard`,
`ParticipantCountPicker`, `TeamRosterPanel`, `GameRules`, `GameBanknote`, `Money`,
et les dossiers `Selection/`, `WorldCup/`, `Welcome/`.

À conserver comme modèles de composition : ils doivent être faits de composants du kit.

## 4. Duplications de style repérées (dette à résorber)

- **Cartes recopiées à la main** : 66 fichiers contiennent `rounded-xl|2xl + border + bg`, contre
  46 qui passent par `Panel`. Les plus gros foyers : `TabBonusCards.vue` (8), `Welcome.vue` (7),
  `TournamentEnd.vue` (6), `Draft.vue` (4), `TabTraining.vue` (3), `DemoDuel.vue` (3).
  `shadow-card` apparaît dans 40 fichiers : bon indicateur de ce qui est « déjà carte ».
- **Boutons** : 30 fichiers utilisent `ButtonPrimary/Secondary/Danger`, mais 13 `<button>` en
  pilule sont encore écrits à la main.
- **Champs** : 60 `<input|select|textarea>` sans `InputText` ni `Checkbox`, dont seulement 12 passent
  par `fieldClass`. C'est le plus gros écart.
- **Couleurs** : tout l'accent est du `teal-*` en dur (≈ 500 occurrences, 8 nuances) ; le neutre est
  du `slate-*`. Hex en dur : `#34852e`, `#2f7b28` (vert terrain), `#cbd5e1`, `#64748b`, `#ef4444`…
  surtout dans le moteur de match et les démos.
- **Micro-textes** : `text-[11px]` encore écrit en dur à côté des tailles `2xs` / `3xs` du preset.

## 5. Scroll interne vs scroll global

Le principe est déjà posé au niveau du layout : `AuthenticatedLayout` est `h-screen flex flex-col
overflow-hidden`, donc la page ne défile jamais, seuls les conteneurs internes défilent
(`flex-1 min-h-0 overflow-y-auto`, 34 fichiers). Les hauteurs calculées en dur sont rares et
localisées : `EntityEditor` (`11rem`), `GameSaves/Create.vue` (`6rem`), `DataBaseMenu` et `MainMenu`
(`64px`). Le futur `ScrollPane` doit remplacer ces valeurs par une variable CSS unique.

## 6. Animations

- Fondu de page : `PageTransition` + `ContentTransition` (260 ms, désactivé si reduced-motion).
- `bounce-in` (draft), indicateur liquide de `TabBar`.
- `v-pixel-reveal`, `v-parallax` : spécifiques à l'identité pixel art, à traiter comme des
  extensions optionnelles du kit.

## 7. Plan d'extraction proposé

1. Créer `resources/js/ui/` (devenu `packages/ui/`) et y **déplacer sans changer** les composants du §1 (alias `@ui`),
   avec une règle de lint : aucun import hors `ui/` sauf vue.
2. Créer `Card` (absorbe `Panel`), `InlineEdit`, `ScrollPane`, `SplitLayout`, `ProgressBar`.
3. Migrer en priorité les foyers du §4 (`TabBonusCards`, `Welcome`, `TournamentEnd`, `Draft`)
   vers `Card`, et les champs écrits à la main vers `InputText` / `fieldClass`.
4. Introduire les tokens sémantiques (`accent`, `surface`, `danger`…) dans le preset Tailwind en
   gardant `teal`/`slate` comme valeurs, pour ne rien casser.
5. Page catalogue `/ui-kit`, puis extraction en package.

## Limites de cet inventaire

Les comptes d'usages viennent d'un `grep` (imports et balises) : ils ignorent les composants
chargés dynamiquement. Les chiffres de duplication sont des ordres de grandeur, pas un audit
ligne à ligne. Rien n'a été vérifié dans le navigateur.
