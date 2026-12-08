<script setup>
import { ref } from 'vue';
import Modal from '@ui/Modal.vue';
import Card from '@ui/Card.vue';
import { PLAYER_STATS } from '@/Enums/playerStats';

defineProps({
    moves: { type: Array, default: () => [] },
    namesOnly: { type: Boolean, default: false },
    showEmpty: { type: Boolean, default: false },
});

const selectedMove = ref(null);
const actionLabels = {
    ...Object.fromEntries(PLAYER_STATS.map(({ key, label }) => [key, label])),
    cross: 'Centre',
    hands: 'Arrêt main',
    punch: 'Arrêt poing',
};
</script>

<template>
    <Card v-if="moves.length || showEmpty" padding="sm" title="✨ Techniques spéciales">
        <ul v-if="moves.length" class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <li v-for="(move, index) in moves" :key="move.key || index" class="min-w-0">
                <button v-if="namesOnly" type="button" aria-haspopup="dialog"
                        class="w-full rounded-lg border border-line-strong bg-white p-2.5 text-left text-xs font-bold text-ink hover:border-accent-300 hover:text-accent-700 focus-visible:outline-accent-600"
                        @click="selectedMove = move">
                    {{ move.label || move.short_label || move.key }}
                </button>
                <div v-else class="rounded-lg border border-line bg-white p-2.5">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="text-xs font-bold text-ink">{{ move.label || move.short_label || move.key }}</span>
                        <span v-if="move.mode === 'attack' || move.mode === 'defense'"
                          class="rounded-full px-2 py-0.5 text-2xs font-semibold"
                          :class="move.mode === 'defense' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'">
                            {{ move.mode === 'defense' ? 'Défense' : 'Attaque' }}
                        </span>
                    </div>
                    <p v-if="move.description" class="mt-1 text-xs text-ink-muted">{{ move.description }}</p>
                    <p v-if="move.cooldown != null" class="mt-1 text-2xs text-ink-muted">
                        Recharge · {{ move.cooldown }} tour{{ move.cooldown > 1 ? 's' : '' }}
                    </p>
                </div>
            </li>
        </ul>
        <p v-else class="text-xs text-ink-faint">Aucune technique spéciale.</p>
        <Modal v-if="namesOnly" :show="!!selectedMove" max-width="sm"
               :title="selectedMove ? (selectedMove.label || selectedMove.short_label || selectedMove.key) : ''"
               @close="selectedMove = null">
            <template v-if="selectedMove">
                <p class="text-sm font-semibold text-accent-700">
                    {{ selectedMove.mode === 'defense' ? 'Défense' : 'Attaque' }}<template v-if="selectedMove.base_action">
                        · {{ actionLabels[selectedMove.base_action] ?? selectedMove.base_action }}
                    </template>
                </p>
                <p v-if="selectedMove.description" class="text-sm text-ink-soft">{{ selectedMove.description }}</p>
            </template>
        </Modal>
    </Card>
</template>
