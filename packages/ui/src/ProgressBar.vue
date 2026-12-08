<script setup>
import { computed } from 'vue';

/**
 * Jauge horizontale. Taille, fond et infobulle se règlent par les attributs du composant
 * (`class="h-1.5 w-full bg-surface-strong"`, `title="…"`).
 *
 * - `value`, `max` : valeur courante et maximum (100 par défaut) ;
 * - `tone` : `auto` (couleur selon le pourcentage et `thresholds`) ou
 *   accent | positive | warning | danger pour une teinte fixe ;
 * - `thresholds` : [seuil bas, seuil haut] en pourcentage pour `auto` (30 et 60 par défaut) :
 *   danger sous le bas, warning sous le haut, positive au-delà.
 */
const props = defineProps({
    value: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    tone: { type: String, default: 'auto' },
    thresholds: { type: Array, default: () => [30, 60] },
});

const TONES = {
    accent: 'bg-accent-400',
    positive: 'bg-positive-400',
    warning: 'bg-warning-400',
    danger: 'bg-danger-500',
};

const percent = computed(() => (props.max > 0 ? Math.max(0, Math.min((props.value / props.max) * 100, 100)) : 0));
const fill = computed(() => {
    if (props.tone !== 'auto') return TONES[props.tone] ?? TONES.accent;
    const [low, high] = props.thresholds;
    return percent.value >= high ? TONES.positive : percent.value >= low ? TONES.warning : TONES.danger;
});
</script>

<template>
    <div class="overflow-hidden rounded-full" role="progressbar" :aria-valuenow="value" aria-valuemin="0" :aria-valuemax="max">
        <div class="h-full rounded-full transition-all" :class="fill" :style="{ width: `${percent}%` }"></div>
    </div>
</template>
