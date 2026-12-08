<script setup>
/**
 * Pastille arrondie (statut, étiquette, compteur). Une teinte et une taille
 * nommées remplacent les chaînes de classes recopiées partout ; les cas
 * dynamiques (couleur calculée) gardent leurs propres classes.
 */
defineProps({
    tone:   { type: String, default: 'slate' },    // voir TONES
    size:   { type: String, default: 'sm' },       // xs (3xs) | sm (2xs)
    weight: { type: String, default: 'bold' },     // semibold | bold | black
});

const TONES = {
    slate:           'bg-surface-sunken text-ink-soft',
    'slate-muted':   'bg-surface-sunken text-ink-muted',
    teal:            'bg-accent-50 text-accent-700',
    'teal-strong':   'bg-accent-100 text-accent-700',
    'solid-teal':    'bg-accent-500 text-white',
    'solid-rose':    'bg-danger-500 text-white',
    'solid-indigo':  'bg-indigo-500 text-white',
    white:           'bg-white border border-line text-ink-soft',
    outline:         'bg-white/70 border border-line text-ink-soft',
    'outline-muted': 'bg-white/80 border border-line text-ink-muted',
};
const SIZES = { xs: 'text-3xs px-1.5 py-0.5', sm: 'text-2xs px-2 py-0.5' };
const WEIGHTS = { semibold: 'font-semibold', bold: 'font-bold', black: 'font-black' };
</script>

<template>
    <span class="rounded-full" :class="[TONES[tone] ?? TONES.slate, SIZES[size] ?? SIZES.sm, WEIGHTS[weight] ?? WEIGHTS.bold]">
        <slot />
    </span>
</template>
