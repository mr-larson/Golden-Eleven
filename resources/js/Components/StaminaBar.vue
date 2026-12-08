<script setup>
import ProgressBar from '@ui/ProgressBar.vue';

/**
 * Jauge d'endurance : barre colorée selon le niveau (vert dès 60, ambre dès 30, rouge sinon).
 * Enveloppe de `ProgressBar` (kit UI) aux seuils du jeu. Taille, fond de la gauge et infobulle
 * se règlent par les attributs du composant (`class="w-8 h-[3px] bg-slate-300"`, `title="…"`).
 */
defineProps({
    value: { type: Number, default: 0 },
});
</script>

<template>
    <ProgressBar :value="value" :thresholds="[30, 60]" />
</template>
