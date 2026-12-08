import { positionGroup, positionGroupClass } from '@/Enums/positionBadges.js';
// resources/js/Pages/GameSaves/Play/usePlayerUtils.js

const STAT_KEYS = [
    'speed', 'stamina', 'attack', 'defense',
    'shot', 'pass', 'dribble', 'block',
    'intercept', 'tackle', 'hand_save', 'punch_save',
];

const STAT_LABELS = {
    shot: 'Tir', pass: 'Passe', dribble: 'Dribble', attack: 'Att',
    defense: 'Def', speed: 'Vit', block: 'Contre', intercept: 'Interc',
    tackle: 'Tacle', stamina: 'End', luck: 'Chance', hand_save: 'Main', punch_save: 'Poings',
};

export const STAT_COLORS = {
    shot: 'bg-red-400', pass: 'bg-accent-400', dribble: 'bg-yellow-400',
    attack: 'bg-orange-400', defense: 'bg-blue-400', speed: 'bg-sky-400',
    block: 'bg-indigo-400', intercept: 'bg-purple-400', tackle: 'bg-pink-400',
    heading: 'bg-cyan-400', stamina: 'bg-positive-400', luck: 'bg-lime-400', hand_save: 'bg-violet-400', punch_save: 'bg-fuchsia-400',
};

const KEY_STATS_BY_POSITION = {
    GK:  ['hand_save', 'punch_save', 'defense', 'block'],
    DEF: ['defense', 'tackle', 'block', 'intercept'],
    MID: ['pass', 'intercept', 'attack', 'dribble'],
    ATT: ['shot', 'dribble', 'attack', 'speed'],
};

// Libellés FR des postes (miroir de PlayerPosition::labels()).
const POSITION_LABELS = {
    Goalkeeper: 'Gardien',
    Defender:   'Défenseur',
    Midfielder: 'Milieu',
    Forward:    'Attaquant',
};

// Drapeaux par nationalité (miroir de App\Enums\Nationality::FLAGS).
const NATIONALITY_FLAGS = {
    'Sénégal': '🇸🇳',
    'Cameroun': '🇨🇲',
    "Danemark": "🇩🇰",
    "Paraguay": "🇵🇾",
    "République tchèque": "🇨🇿",
    "Irlande": "🇮🇪",
    "Roumanie": "🇷🇴",
    "Ukraine": "🇺🇦",
    "Bulgarie": "🇧🇬",
    "Liberia": "🇱🇷",
    "Maroc": "🇲🇦",
    "Norvège": "🇳🇴",
    "Finlande": "🇫🇮",
    "Pays de Galles": "🏴󠁧󠁢󠁷󠁬󠁳󠁿",
    "Yougoslavie": "🏳️",
    'Portugal': '🇵🇹',
    'Croatie': '🇭🇷',
    'Belgique': '🇧🇪',
    'Chine': '🇨🇳',
    'Ouzbékistan': '🇺🇿',
    'Japon':           '🇯🇵',
    'Allemagne':       '🇩🇪',
    'France':          '🇫🇷',
    'Brésil':          '🇧🇷',
    'Argentine':       '🇦🇷',
    'Italie':          '🇮🇹',
    'Pays-Bas':        '🇳🇱',
    'Uruguay':         '🇺🇾',
    'Angleterre':      '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    'Suède':           '🇸🇪',
    'Espagne':         '🇪🇸',
    'Mexique':         '🇲🇽',
    'États-Unis':      '🇺🇸',
    'Arabie saoudite': '🇸🇦',
    'Corée du Sud':    '🇰🇷',
    'Nigéria':         '🇳🇬',
    'Thaïlande':       '🇹🇭',
    'Colombie':        '🇨🇴',
};

export function overallOf(player) {
    if (!player) return 0;
    const values = STAT_KEYS
        .map(key => Number(player.stats?.[key] ?? player[key] ?? 0))
        .filter(value => Number.isFinite(value) && value > 0);
    if (!values.length) return 0;
    return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

export function averageOverall(players) {
    if (!players.length) return null;
    return Math.round(players.reduce((sum, player) => sum + overallOf(player), 0) / players.length);
}

// Source unique : Enums/positionBadges.js.
export { positionGroup };

const keyStatsFor = (pos) => {
    const g = positionGroup(pos);
    return KEY_STATS_BY_POSITION[g] ?? ['attack', 'defense', 'pass', 'shot'];
};

const positionLabel = (pos) => POSITION_LABELS[pos] ?? pos ?? '';

export function usePlayerUtils() {
    const playerPhotoUrl = (p) => {
        if (!p) return null;
        if (p.photo_path)         return `/storage/${p.photo_path}`;
        if (p.player?.photo_path) return `/storage/${p.player.photo_path}`;
        return null;
    };

    const nationalityFlag = (p) => {
        const nationality = p?.nationality ?? p?.player?.nationality;
        return NATIONALITY_FLAGS[nationality] ?? null;
    };

    const teamLogoUrl = (t) => {
        const path = t?.logo_path ?? t?.team?.logo_path;
        if (!path) return null;
        if (path.startsWith('http') || path.startsWith('/')) return path;
        // Tous les logos (canon « teams/… », packages, uploads) sont servis par le disque public sous /storage.
        return '/storage/' + path;
    };

    const positionGroupColor = (pos) => positionGroupClass(positionGroup(pos));

    const statLabel = (k) => STAT_LABELS[k] ?? k;
    const statColor = (k) => STAT_COLORS[k] ?? 'bg-slate-400';

    // Moral : 0-20 révolté, 21-40 mécontent, 41-60 neutre, 61-80 satisfait, 81-100 très satisfait
    const moraleState = (value) => {
        const v = Number(value ?? 60);
        if (v <= 20) return { label: 'Révolté',        emoji: '😡', text: 'text-danger-600',    bar: 'bg-danger-500',    chip: 'bg-danger-100 text-danger-700' };
        if (v <= 40) return { label: 'Mécontent',      emoji: '😞', text: 'text-orange-500',  bar: 'bg-orange-400',  chip: 'bg-orange-100 text-orange-700' };
        if (v <= 60) return { label: 'Neutre',         emoji: '😐', text: 'text-ink-muted',   bar: 'bg-slate-400',   chip: 'bg-surface-sunken text-ink-soft' };
        if (v <= 80) return { label: 'Satisfait',      emoji: '🙂', text: 'text-accent-600',    bar: 'bg-accent-400',    chip: 'bg-accent-100 text-accent-700' };
        return        { label: 'Très satisfait', emoji: '🤩', text: 'text-positive-600', bar: 'bg-positive-500', chip: 'bg-positive-100 text-positive-700' };
    };

    // Effet du moral en match (miroir de MORALE_FACTORS du moteur / MoraleService::matchFactor)
    const moraleMatchEffect = (value) => {
        const v = Number(value ?? 60);
        if (v <= 20) return { pct: '-10 %', positive: false };
        if (v <= 40) return { pct: '-5 %',  positive: false };
        if (v <= 60) return null; // neutre : aucun effet
        if (v <= 80) return { pct: '+2 %',  positive: true };
        return { pct: '+5 %', positive: true };
    };

    // Seuil du moment héroïque ("Dépassement de soi") — moral strictement supérieur
    const HEROIC_MORALE_THRESHOLD = 85;

    const moraleSourceLabel = (source) => {
        switch (source) {
            case 'result':       return 'Résultats';
            case 'playing_time': return 'Temps de jeu';
            case 'salary':       return 'Salaire';
            case 'bonus_card':   return 'Carte bonus';
            case 'coach_affinity': return 'Carte';
            case 'promise':      return 'Promesse';
            case 'declaration':  return 'Presse';
            default:             return source;
        }
    };

    const sanctionTypeLabel = (type) => {
        switch (type) {
            case 'red':           return 'Carton rouge';
            case 'double_yellow': return 'Cumul de cartons jaunes';
            case 'yellow':        return 'Carton jaune';
            default:              return 'Sanction';
        }
    };

    return {
        overallOf, playerPhotoUrl, teamLogoUrl, nationalityFlag, sanctionTypeLabel,
        moraleState, moraleSourceLabel, moraleMatchEffect, HEROIC_MORALE_THRESHOLD,
        positionGroup, keyStatsFor, statLabel, statColor,
        positionLabel, positionGroupColor,
        STAT_KEYS, STAT_LABELS, STAT_COLORS,
    };
}
