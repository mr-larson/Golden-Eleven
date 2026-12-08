// Recette commune des champs (InputText / InputSelect / textarea et champs écrits à la main).
// Couleurs, focus et état désactivé sont identiques partout ; seuls varient :
//  - shape : 'pill' (formulaires, recherches) ou 'rect' (contrôles des écrans de jeu) ;
//  - border : nuance de la bordure au repos ;
//  - size  : 'md' (text-sm) ou 'sm' (text-xs, contrôles compacts).
// Le padding reste à l'appelant (les champs à icône ont besoin d'un pl-* propre) ;
// InputText / InputSelect en posent un par défaut.

const FIELD_BASE =
    'bg-white border text-ink leading-tight '
    + 'focus:outline-none focus:border-accent-400 focus:ring-2 focus:ring-accent-200 '
    + 'disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-ink-faint';

const SHAPES = { pill: 'rounded-full', rect: 'rounded-lg font-semibold' };
const SIZES = { md: 'text-sm', sm: 'text-xs' };

export const fieldClass = ({ shape = 'pill', size = 'md', border = 'border-line-strong' } = {}) =>
    `${FIELD_BASE} ${border} ${SHAPES[shape] ?? SHAPES.pill} ${SIZES[size] ?? SIZES.md}`;

export const TEXTAREA_CLASS = `${FIELD_BASE} border-line-strong rounded-xl px-3 py-2 text-sm`;
