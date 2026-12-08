<script setup>
import { computed } from 'vue';
import Card from '@ui/Card.vue';
import MandatePillars from './MandatePillars.vue';
import { livePillarRows } from './mandatePillars';

const props = defineProps({
    career:  { type: Object, required: true },
    compact: { type: Boolean, default: false },
});
defineEmits(['open-rules']);

const rows = computed(() => livePillarRows(props.career.mandate, props.career.live));

// Condition de victoire : N saisons réussies (mandat à piliers) ou N titres (parties plus anciennes).
const goal = computed(() => props.career.win_mode === 'seasons'
    ? { icon: '✅', won: props.career.seasons_won, required: props.career.seasons_required, unit: 'saison(s) réussie(s)' }
    : { icon: '🏆', won: props.career.titles_won, required: props.career.titles_required, unit: 'titre(s)' });
</script>

<template>
    <!-- Variante compacte : empilée verticalement, pensée pour la colonne visuelle de gauche -->
    <Card v-if="compact" :tone="career.alert ? 'danger' : 'white'" padding="none" as="div" class="px-3 py-3">
        <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-base shrink-0">🎯</span>
            <p class="text-xs font-bold text-ink truncate">{{ career.mandate.label }}</p>
            <button type="button" @click="$emit('open-rules')"
                    class="shrink-0 w-4 h-4 rounded-full bg-surface-strong text-ink-muted text-2xs font-bold flex items-center justify-center hover:bg-accent-500 hover:text-white transition-colors"
                    title="Voir le détail des règles et objectifs">ℹ</button>
        </div>
        <p class="text-[11px] text-ink-faint mt-1">{{ career.difficulty_label }}</p>
        <p class="text-[11px] text-ink-faint">
            {{ goal.icon }} {{ goal.won }} / {{ goal.required }} {{ goal.unit }}
            <span v-if="career.alert" class="text-danger-500 font-semibold block">board en alerte</span>
        </p>
        <MandatePillars v-if="rows.length" :rows="rows" dense class="mt-2" />
        <div class="flex items-center gap-2 mt-2">
            <div class="flex-1 h-2 rounded-full bg-surface-sunken overflow-hidden">
                <div class="h-full rounded-full transition-all"
                     :class="career.confidence <= 25 ? 'bg-danger-500'
                         : career.confidence <= 50 ? 'bg-warning-400' : 'bg-positive-500'"
                     :style="{ width: career.confidence + '%' }"></div>
            </div>
            <span class="text-xs font-black w-6 text-right"
                  :class="career.confidence <= 25 ? 'text-danger-500' : 'text-ink'">
                {{ career.confidence }}
            </span>
        </div>
    </Card>

    <!-- Variante large : bandeau horizontal, utilisée sur mobile (pas de colonne visuelle) -->
    <Card v-else :tone="career.alert ? 'danger' : 'white'" padding="none" as="div" class="px-4 py-3">
        <div class="flex items-center justify-between gap-4 flex-wrap">
            <div class="flex items-center gap-2 min-w-0">
                <span class="text-lg shrink-0">🎯</span>
                <div class="min-w-0">
                    <p class="text-xs font-bold text-ink truncate flex items-center gap-1.5">
                        Objectif : {{ career.mandate.label }}
                        <span class="text-ink-faint font-normal">· {{ career.difficulty_label }}</span>
                        <button type="button" @click="$emit('open-rules')"
                                class="shrink-0 w-4 h-4 rounded-full bg-surface-strong text-ink-muted text-2xs font-bold flex items-center justify-center hover:bg-accent-500 hover:text-white transition-colors"
                                title="Voir le détail des règles et objectifs">ℹ</button>
                    </p>
                    <p class="text-[11px] text-ink-faint">
                        {{ goal.icon }} {{ goal.won }} / {{ goal.required }} {{ goal.unit }} pour gagner
                        <span v-if="career.alert" class="text-danger-500 font-semibold">· board en alerte</span>
                    </p>
                </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <div class="w-28 h-2 rounded-full bg-surface-sunken overflow-hidden">
                    <div class="h-full rounded-full transition-all"
                         :class="career.confidence <= 25 ? 'bg-danger-500'
                             : career.confidence <= 50 ? 'bg-warning-400' : 'bg-positive-500'"
                         :style="{ width: career.confidence + '%' }"></div>
                </div>
                <span class="text-sm font-black w-7 text-right"
                      :class="career.confidence <= 25 ? 'text-danger-500' : 'text-ink'">
                    {{ career.confidence }}
                </span>
            </div>
        </div>
        <MandatePillars v-if="rows.length" :rows="rows" class="mt-3 pt-3 border-t border-slate-100" />
    </Card>
</template>
