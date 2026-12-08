<script setup>
import SectionTitle from '@ui/SectionTitle.vue';
import Card from '@ui/Card.vue';
// Dashboard — « Conseils de l'adjoint » (cf. useAssistantAdvice). Chaque conseil
// a une action ; Play.vue l'applique (changement, séances préparées, offre).
defineProps({
    advice: { type: Array, default: () => [] },
});

const emit = defineEmits(['apply']);

const ACTION_STYLE = {
    rotate:  'bg-warning-500 hover:bg-warning-400 text-white',
    train:   'bg-accent-500 hover:bg-accent-600 text-white',
    captain: 'bg-warning-400 hover:bg-warning-500 text-ink',
    recruit: 'bg-white hover:bg-surface-sunken text-ink border border-line',
};
</script>

<template>
    <Card as="div">
        <SectionTitle class="mb-2">Conseils de l'adjoint</SectionTitle>
        <ul v-if="advice.length" class="flex flex-col divide-y divide-line">
            <li v-for="a in advice" :key="a.key" class="flex flex-col sm:flex-row sm:items-center gap-2 py-2 first:pt-0 last:pb-0">
                <span class="text-lg shrink-0 hidden sm:block" aria-hidden="true">{{ a.icon }}</span>
                <div class="flex-1 min-w-0">
                    <div class="text-xs font-bold text-ink"><span class="sm:hidden">{{ a.icon }} </span>{{ a.title }}</div>
                    <div class="text-[11px] text-ink-muted">{{ a.detail }}</div>
                </div>
                <button type="button" @click="emit('apply', a)"
                        class="shrink-0 self-start sm:self-center px-3 py-1 rounded-full text-[11px] font-bold transition-colors"
                        :class="ACTION_STYLE[a.type]">
                    {{ a.actionLabel }}
                </button>
            </li>
        </ul>
        <p v-else class="text-xs text-positive-600">✓ Rien à signaler : l'équipe est prête.</p>
    </Card>
</template>
