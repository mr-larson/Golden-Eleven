// Petits helpers d'affichage d'un joueur, partagés par l'effectif (SelectionRoster) et sa fiche détaillée (PlayerDetailModal).
import { positionGroupClass } from '@/Enums/positionBadges.js';
import { usePlayerUtils } from '@/Pages/GameSaves/Play/usePlayerUtils.js';

/** Valeur d'une stat, lue à plat ou dans `stats` (0 si absente). */
export const statValue = (p, k) => Number(p?.[k] ?? p?.stats?.[k] ?? 0);

/** Teinte du chiffre selon la valeur (lecture rapide des forces / faiblesses). */
export const statTone = (v) => Number(v) >= 70 ? 'text-positive-600' : Number(v) >= 50 ? 'text-warning-600' : 'text-ink-muted';

/** Pastille de note globale (mêmes seuils que les chiffres). */
export const overallBadgeClass = (o) => o >= 70 ? 'bg-positive-50 border-positive-300 text-positive-700'
    : o >= 50 ? 'bg-warning-50 border-warning-300 text-warning-700'
    : 'bg-surface-sunken border-line text-ink-muted';

/** Endurance : du rouge (épuisé) au vert (en pleine forme). */
export const staminaBar  = (v) => v >= 85 ? 'bg-positive-500' : v >= 70 ? 'bg-lime-500' : v >= 50 ? 'bg-warning-400' : v >= 30 ? 'bg-orange-500' : 'bg-danger-500';
export const staminaText = (v) => v >= 85 ? 'text-positive-600' : v >= 70 ? 'text-lime-600' : v >= 50 ? 'text-warning-600' : v >= 30 ? 'text-orange-600' : 'text-danger-600';

/** Badge de poste coloré (couleurs communes, libellé brut conservé). */
export const posBadgeClass = (pos) => positionGroupClass(usePlayerUtils().positionGroup(pos));
