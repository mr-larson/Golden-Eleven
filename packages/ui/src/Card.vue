<script setup>
import { computed, useSlots } from 'vue';

/**
 * Carte de contenu standard : bordure arrondie, fond, marge interne, titre optionnel.
 *
 * - `tone`    : muted | white | amber | teal | danger (fond et bordure).
 * - `padding` : none | sm | md.
 * - `scroll`  : le corps de la carte défile (la carte doit avoir une hauteur contrainte,
 *               par ex. `class="h-full"` dans un `SplitLayout`) ; l'en-tête reste visible.
 * - `interactive` : survol et focus pour une carte cliquable (à utiliser avec `as="button"` ou `as="a"`).
 *
 * Slots : `title` (ou prop `title`), `header-actions`, contenu par défaut.
 * Aucune dépendance au jeu : voir ui/README.md.
 */
const props = defineProps({
    title: { type: String, default: null },
    tone: { type: String, default: 'muted' },
    padding: { type: String, default: 'md' },
    as: { type: String, default: 'section' },
    scroll: { type: Boolean, default: false },
    interactive: { type: Boolean, default: false },
});

const slots = useSlots();

const TONES = {
    muted: 'border-line bg-surface-muted',
    white: 'border-line bg-white',
    amber: 'border-warning-200 bg-warning-50',
    teal: 'border-accent-200 bg-accent-50',
    // Alerte : bordure rose et léger halo (ex. jauge de confiance du board en alerte).
    danger: 'border-danger-300 bg-white ring-1 ring-danger-100',
};
const PADDINGS = { none: '', sm: 'p-3', md: 'p-4' };

const classes = computed(() => [
    'rounded-xl border shadow-card',
    TONES[props.tone] ?? TONES.muted,
    // En mode défilant, le padding passe au corps pour que l'ascenseur touche le bord de la carte.
    props.scroll ? 'flex min-h-0 flex-col' : (PADDINGS[props.padding] ?? PADDINGS.md),
    props.interactive ? 'text-left transition-colors hover:border-accent-300 hover:bg-white focus-visible:outline-none' : '',
]);
const bodyClasses = computed(() => (props.scroll ? ['min-h-0 flex-1 overflow-y-auto', PADDINGS[props.padding] ?? PADDINGS.md] : []));
const hasHeader = computed(() => !!props.title || !!slots.title || !!slots['header-actions']);
const headerClasses = computed(() => [
    'flex shrink-0 items-center justify-between gap-2',
    props.scroll ? (props.padding === 'sm' ? 'px-3 pt-3 pb-2' : 'px-4 pt-4 pb-3') : (props.padding === 'sm' ? 'mb-2' : 'mb-3'),
]);
</script>

<template>
    <component :is="as" :class="classes">
        <div v-if="hasHeader" :class="headerClasses">
            <h4 class="text-2xs font-bold uppercase tracking-wider text-ink-faint">
                <slot name="title">{{ title }}</slot>
            </h4>
            <div v-if="$slots['header-actions']" class="flex shrink-0 items-center gap-2 text-2xs text-ink-faint">
                <slot name="header-actions" />
            </div>
        </div>
        <div v-if="scroll" :class="bodyClasses"><slot /></div>
        <slot v-else />
    </component>
</template>
