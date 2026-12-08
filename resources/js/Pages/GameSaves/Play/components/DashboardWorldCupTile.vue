<script setup>
// Tuile « Poule » du Dashboard en Coupe Nation : position dans la poule, étape du tournoi et parcours
// (qualifié, éliminé, finaliste…). Domaine : Coupe Nation. Utilisée par Pages/GameSaves/Play/TabDashboard.vue.
import SectionTitle from '@ui/SectionTitle.vue';
import { computed } from 'vue';
import { outcomeOf, stageLabel, standingOf } from '../worldCup.js';

const props = defineProps({
    tournament: { type: Object, default: null },
    team: { type: Object, default: null },
});
const emit = defineEmits(['open']);

const KPI = 'border border-line rounded-xl bg-surface-muted p-2 text-left transition-colors hover:bg-surface-sunken hover:border-line';

const standing = computed(() => props.team ? standingOf(props.tournament, props.team.id) : null);
const outcome = computed(() => props.team ? outcomeOf(props.tournament, props.team.id) : null);
</script>

<template>
    <button type="button" :class="KPI" class="flex flex-col items-center gap-1" title="Voir le tournoi" @click="emit('open')">
        <SectionTitle as="span">
            {{ standing ? 'Poule ' + standing.group : 'Tournoi' }}
        </SectionTitle>
        <span class="text-3xl font-black text-indigo-600">
            {{ standing ? standing.position : '—' }}<sup v-if="standing" class="text-base">e</sup>
        </span>
        <span class="text-2xs text-ink-faint">{{ standing ? '/ ' + standing.total : stageLabel(tournament?.stage) }}</span>
        <span v-if="outcome" class="text-2xs font-bold px-2 py-0.5 rounded-full text-center"
              :class="outcome.tone === 'amber' ? 'bg-warning-100 text-warning-700' : 'bg-danger-100 text-danger-600'">
            {{ outcome.label }}
        </span>
        <span v-else-if="standing" class="text-2xs font-bold px-2 py-0.5 rounded-full"
              :class="standing.qualified ? 'bg-positive-100 text-positive-600' : 'bg-surface-strong text-ink-muted'">
            {{ standing.qualified ? (tournament?.stage === 'group' ? 'En zone de qualification' : 'Qualifié') : standing.points + ' pts' }}
        </span>
    </button>
</template>
