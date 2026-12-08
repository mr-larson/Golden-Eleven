<script setup>
import GameBanknote from '@/Components/GameBanknote.vue';
import PlayerPhoto from '@/Components/PlayerPhoto.vue';
// Annonce plein écran du dernier joueur pioché.
defineProps({
    show:      { type: Boolean, default: false },
    pick:      { type: Object,  default: null },
    highlight: { type: Boolean, default: false }, // pick d'une équipe humaine
});
</script>

<template>
    <Teleport to="body">
        <Transition enter-active-class="transition-opacity duration-300" leave-active-class="transition-opacity duration-300"
                    enter-from-class="opacity-0" leave-to-class="opacity-0">
            <div v-if="show && pick"
                 class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 pointer-events-none">
                <div class="bg-white rounded-2xl shadow-2xl p-8 text-center max-w-sm animate-bounce-in">
                    <div class="w-20 h-20 rounded-full overflow-hidden bg-surface-strong mx-auto mb-4 border-4"
                         :class="highlight ? 'border-accent-400' : 'border-line'">
                        <PlayerPhoto :zoomable="false" v-if="pick.photo_path" :src="`/storage/${pick.photo_path}`" class="w-full h-full object-cover" alt=""/>
                        <div v-else class="w-full h-full flex items-center justify-center text-2xl text-ink-faint">👤</div>
                    </div>
                    <div class="text-xs font-bold text-ink-faint uppercase tracking-wider mb-1">{{ pick.team_name }}</div>
                    <div class="text-xl font-black text-ink">{{ pick.player_name }}</div>
                    <div class="mt-1 text-sm text-ink-muted">{{ pick.position }} • {{ pick.cost }} <GameBanknote /></div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>
