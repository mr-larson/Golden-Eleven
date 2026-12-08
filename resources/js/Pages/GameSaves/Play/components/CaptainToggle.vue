<script setup>
// Bouton brassard : même rendu dans Mon équipe et Autres équipes (mode éditable).
defineProps({
    captain: { type: Boolean, default: false },
});
defineEmits(['toggle']);
</script>

<template>
    <button type="button"
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all"
            :class="captain
                ? 'bg-warning-400 text-white border-warning-500 hover:bg-warning-500'
                : 'bg-white text-ink-muted border-line-strong hover:bg-surface-muted'"
            :aria-pressed="captain"
            :title="captain ? 'Retirer le brassard' : 'Nommer capitaine'"
            @click="$emit('toggle')">
        {{ captain ? '👑 Capitaine' : '👑 Nommer capitaine' }}
    </button>
</template>
