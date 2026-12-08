/**
 * Preset Tailwind du kit UI : couleurs sémantiques branchées sur les variables de `tokens.css`.
 *
 * accent / danger / positive / warning : échelles 50 → 900 (ex. `bg-accent-500`, `text-danger-600`).
 * ink (texte), surface (fonds), line (traits) : neutres (ex. `text-ink-muted`, `bg-surface-muted`, `border-line`).
 * Usage : `presets: [uiPreset]` dans tailwind.config.js, et `import '@ui/tokens.css'` dans le point d'entrée.
 */
const v = (name) => `rgb(var(--ui-${name}) / <alpha-value>)`;
const scale = (name) => Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((k) => [k, v(`${name}-${k}`)]));
export default {
    theme: {
        extend: {
            colors: {
                accent: scale('accent'),
                danger: scale('danger'),
                positive: scale('positive'),
                warning: scale('warning'),
                ink: { DEFAULT: v('ink'), strong: v('ink-strong'), soft: v('ink-soft'), muted: v('ink-muted'), faint: v('ink-faint'), ghost: v('ink-ghost') },
                surface: { DEFAULT: v('surface'), muted: v('surface-muted'), sunken: v('surface-sunken'), strong: v('surface-strong') },
                line: { DEFAULT: v('line'), strong: v('line-strong') },
            },
        },
    },
};
