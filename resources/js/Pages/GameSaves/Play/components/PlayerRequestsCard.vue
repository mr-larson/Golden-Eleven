<script setup>
// Demandes des joueurs en attente (congé, temps de jeu, souci physique) : l'entraîneur
// y répond ici. Le barème affiché vient du serveur (PlayerRequestService::options).
const props = defineProps({
    requests:   { type: Array,   required: true },
    budget:     { type: Number,  default: 0 },
    processing: { type: Boolean, default: false },
});

const emit = defineEmits(['respond', 'open-player']);

const ICONS = { leave: '💤', playing_time: '⏱️', ailment: '🩹' };

const signed = (n) => (n > 0 ? `+${n}` : `${n}`);

// Une option est indisponible si le serveur la bloque ou si le budget ne couvre pas son coût.
const blockedReason = (option) => {
    if (option.disabled) return option.disabled_reason ?? 'Indisponible';
    if (option.cost && option.cost > props.budget) return 'Budget insuffisant';
    return null;
};
</script>

<template>
    <div class="border border-warning-200 rounded-xl bg-warning-50/60 p-4 shadow-card">
        <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
            <h3 class="text-xs font-bold text-warning-700 uppercase tracking-wider">
                🙋 Demandes des joueurs <span class="font-normal text-warning-600">({{ requests.length }})</span>
            </h3>
            <span class="text-[11px] text-ink-muted">Sans réponse avant la fin de la semaine, la demande est considérée comme refusée.</span>
        </div>

        <div class="space-y-3">
            <article v-for="request in requests" :key="request.id"
                     class="rounded-lg border border-line bg-white p-3">
                <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span aria-hidden="true">{{ ICONS[request.type] ?? '🙋' }}</span>
                    <button type="button" class="text-sm font-bold text-ink-strong hover:text-accent-600 hover:underline"
                            @click="emit('open-player', request.player_id)">
                        {{ request.player_name }}
                    </button>
                    <span class="text-xs font-semibold text-ink-muted">· {{ request.title }}</span>
                </div>
                <p class="mt-1 text-sm text-ink-soft italic">« {{ request.message }} »</p>

                <div class="mt-3 grid grid-cols-1 gap-2"
                     :class="request.options.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'">
                    <button v-for="option in request.options" :key="option.key" type="button"
                            :disabled="processing || !!blockedReason(option)"
                            class="rounded-lg border px-3 py-2 text-left transition disabled:opacity-50 disabled:cursor-not-allowed"
                            :class="option.tone === 'negative'
                                ? 'border-danger-200 bg-danger-50 hover:bg-danger-100'
                                : 'border-positive-200 bg-positive-50 hover:bg-positive-100'"
                            @click="emit('respond', request, option.key)">
                        <span class="block text-sm font-bold text-ink-strong">
                            {{ option.label }}
                            <span v-if="option.cost" class="font-semibold text-warning-700">· {{ option.cost.toLocaleString() }} billets</span>
                        </span>
                        <span v-if="option.note" class="block text-xs text-ink-muted">{{ option.note }}</span>
                        <span v-if="option.promise" class="mt-1 block text-xs text-ink-soft">
                            Tenue : <span class="font-semibold text-positive-700">moral {{ signed(option.morale) }}, relation {{ signed(option.affinity) }}</span><br>
                            Rompue : <span class="font-semibold text-danger-600">moral {{ signed(option.broken_morale) }}, relation {{ signed(option.broken_affinity) }}</span>
                        </span>
                        <span v-else class="mt-1 block text-xs font-semibold"
                              :class="option.tone === 'negative' ? 'text-danger-600' : 'text-positive-700'">
                            Moral {{ signed(option.morale) }}, relation {{ signed(option.affinity) }}
                        </span>
                        <span v-if="blockedReason(option)" class="mt-1 block text-xs font-semibold text-ink-muted">
                            {{ blockedReason(option) }}
                        </span>
                    </button>
                </div>
            </article>
        </div>
    </div>
</template>
