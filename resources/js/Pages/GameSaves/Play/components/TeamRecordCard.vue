<script setup>
import Card from '@ui/Card.vue';

/** Carte "Bilan" : victoires / nuls / défaites. */
defineProps({
    wins:   { type: Number, default: 0 },
    draws:  { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
});
</script>

<template>
    <Card title="Bilan" class="flex flex-col justify-center">
        <div class="flex gap-2">
            <div class="flex-1 text-center bg-positive-50 rounded-lg py-2">
                <div class="text-lg font-black text-positive-600">{{ wins }}</div>
                <div class="text-2xs text-positive-500 font-semibold">Victoires</div>
            </div>
            <div class="flex-1 text-center bg-surface-sunken rounded-lg py-2">
                <div class="text-lg font-black text-ink-muted">{{ draws }}</div>
                <div class="text-2xs text-ink-faint font-semibold">Nuls</div>
            </div>
            <div class="flex-1 text-center bg-danger-50 rounded-lg py-2">
                <div class="text-lg font-black text-danger-500">{{ losses }}</div>
                <div class="text-2xs text-danger-400 font-semibold">Défaites</div>
            </div>
        </div>
    </Card>
</template>
