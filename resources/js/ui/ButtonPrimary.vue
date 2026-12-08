<script setup>
import { computed } from 'vue';
import { BUTTON_BASE, buttonSize } from './buttonStyles';

const props = defineProps({
    // 'submit' par défaut : les formulaires BDD comptent dessus.
    type: { type: String, default: 'submit' },
    size: { type: String, default: 'md' }, // sm | md | lg
    // teal = action principale ; indigo = Coupe Nation ; amber = Coupe Club ; rose = confirmation destructive ; emerald = succès.
    tone: { type: String, default: 'teal' },
});

const TONES = {
    teal: 'bg-accent-500 hover:bg-accent-600 focus-visible:ring-accent-400',
    indigo: 'bg-indigo-500 hover:bg-indigo-600 focus-visible:ring-indigo-400',
    amber: 'bg-warning-500 hover:bg-warning-600 focus-visible:ring-warning-400',
    rose: 'bg-danger-500 hover:bg-danger-600 focus-visible:ring-danger-400',
    // Retour de succès (ex. « Enregistré ! »).
    emerald: 'bg-positive-500 hover:bg-positive-600 focus-visible:ring-positive-400',
};

const classes = computed(() => [
    BUTTON_BASE,
    buttonSize(props.size),
    TONES[props.tone] ?? TONES.teal,
    'font-bold text-white',
    props.size === 'lg' ? '' : 'shadow-sm',
]);
</script>

<template>
    <button :type="type" :class="classes">
        <slot />
    </button>
</template>
