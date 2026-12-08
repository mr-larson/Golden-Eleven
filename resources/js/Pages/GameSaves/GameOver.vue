<script setup>
import SectionTitle from '@ui/SectionTitle.vue';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import H2 from '@ui/H2.vue';
import { Head, Link } from '@inertiajs/vue3';
import { computed } from 'vue';

const props = defineProps({
    gameSave: { type: Object, required: true },
    career:   { type: Object, required: true },
    lastRecap: { type: Object, default: null },
    // Saison en cours au moment de la fin du mandat (licenciement en cours de saison).
    finalSeason: { type: Object, default: null },
});

// Licenciement en cours de saison : la saison interrompue compte comme une saison dirigée.
const midSeason = computed(() => props.career.fired_reason === 'mid_season' && !!props.finalSeason);
const seasonsManaged = computed(() => props.career.history.length + (midSeason.value ? 1 : 0));
const goalDiff = computed(() => {
    const d = (props.finalSeason?.goals_for ?? 0) - (props.finalSeason?.goals_against ?? 0);
    return d > 0 ? `+${d}` : String(d);
});

const won = computed(() => props.career.status === 'won');

const difficultyLabel = {
    survival: 'Survie',
    standard: 'Standard',
    conquest: 'Conquête',
};
</script>

<template>
    <Head :title="won ? 'Carrière accomplie' : 'Mandat terminé'" />

    <AuthenticatedLayout>
        <template #header>
            <H2>{{ won ? 'Carrière accomplie' : 'Mandat terminé' }}</H2>
        </template>
        <div class="min-h-full p-2 sm:p-4"
             :class="won ? 'bg-gradient-to-b from-positive-50 to-surface-muted' : 'bg-gradient-to-b from-danger-50 to-surface-muted'">
            <div class="max-w-3xl mx-auto space-y-6">

                <!-- Bandeau principal -->
                <div class="text-center py-10 rounded-3xl shadow-xl text-white"
                     :class="won ? 'bg-gradient-to-br from-positive-500 to-accent-600' : 'bg-gradient-to-br from-danger-500 to-slate-700'">
                    <div class="text-6xl mb-3">{{ won ? '🏆' : '📉' }}</div>
                    <p class="text-sm uppercase tracking-[0.3em] opacity-80">
                        {{ won ? 'Carrière légendaire' : 'Fin du mandat' }}
                    </p>
                    <h1 class="text-3xl font-black mt-2 px-4">
                        <template v-if="won">Tu entres dans l'histoire du club</template>
                        <template v-else>La direction t'a remercié</template>
                    </h1>
                    <p class="mt-3 text-sm opacity-90 max-w-lg mx-auto px-6">
                        <template v-if="won">
                            <template v-if="career.win_mode === 'seasons'">
                                Objectif de carrière atteint : {{ career.seasons_won }} saison(s) réussie(s)
                                sur les {{ career.seasons_required }} attendues. Mission accomplie.
                            </template>
                            <template v-else>
                                Objectif de carrière atteint : {{ career.titles_won }} titre(s) de champion
                                remporté(s) sur les {{ career.titles_required }} attendu(s). Mission accomplie.
                            </template>
                        </template>
                        <template v-else-if="career.fired_reason === 'mid_season'">
                            La confiance du board s'est effondrée en pleine saison. Ton aventure s'arrête
                            avec {{ career.titles_won }} titre(s) au compteur.
                        </template>
                        <template v-else>
                            Les résultats n'ont pas convaincu la direction. Ton mandat s'achève
                            avec {{ career.titles_won }} titre(s) au compteur.
                        </template>
                    </p>
                </div>

                <!-- Chiffres clés -->
                <div class="grid grid-cols-3 gap-3">
                    <div class="bg-white rounded-2xl shadow p-4 text-center">
                        <p class="text-3xl font-black text-ink">{{ career.win_mode === 'seasons' ? career.seasons_won : career.titles_won }}</p>
                        <p class="text-xs text-ink-faint uppercase tracking-wider mt-1">{{ career.win_mode === 'seasons' ? 'Saisons réussies' : 'Titres' }}</p>
                    </div>
                    <div class="bg-white rounded-2xl shadow p-4 text-center">
                        <p class="text-3xl font-black text-ink">{{ seasonsManaged }}</p>
                        <p class="text-xs text-ink-faint uppercase tracking-wider mt-1">Saisons</p>
                    </div>
                    <div class="bg-white rounded-2xl shadow p-4 text-center">
                        <p class="text-3xl font-black"
                           :class="career.confidence <= 25 ? 'text-danger-500' : 'text-ink'">
                            {{ career.confidence }}
                        </p>
                        <p class="text-xs text-ink-faint uppercase tracking-wider mt-1">Confiance</p>
                    </div>
                </div>

                <!-- Saison interrompue (licenciement en cours de saison) -->
                <div v-if="midSeason" class="bg-white rounded-2xl border border-line p-4 sm:p-6 shadow-card">
                    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                        <h3 class="font-semibold text-ink">
                            Saison {{ finalSeason.season }} — {{ finalSeason.team }}
                        </h3>
                        <span class="text-xs text-ink-faint">interrompue après la semaine {{ finalSeason.last_week }}</span>
                    </div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                        <div class="rounded-xl bg-surface-muted p-3">
                            <p class="text-2xl font-black"
                               :class="finalSeason.target_rank && finalSeason.rank > finalSeason.target_rank ? 'text-danger-500' : 'text-ink'">
                                {{ finalSeason.rank }}<sup class="text-sm">e</sup>
                                <span class="text-sm font-semibold text-ink-faint">/ {{ finalSeason.team_count }}</span>
                            </p>
                            <SectionTitle as="p" class="mt-1">Classement</SectionTitle>
                        </div>
                        <div class="rounded-xl bg-surface-muted p-3">
                            <p class="text-2xl font-black text-ink">
                                <span class="text-positive-600">{{ finalSeason.wins }}</span>-<span class="text-ink-muted">{{ finalSeason.draws }}</span>-<span class="text-danger-500">{{ finalSeason.losses }}</span>
                            </p>
                            <SectionTitle as="p" class="mt-1">Bilan V-N-D</SectionTitle>
                        </div>
                        <div class="rounded-xl bg-surface-muted p-3">
                            <p class="text-2xl font-black text-ink">{{ finalSeason.points }}</p>
                            <SectionTitle as="p" class="mt-1">Points</SectionTitle>
                        </div>
                        <div class="rounded-xl bg-surface-muted p-3">
                            <p class="text-2xl font-black text-ink">
                                {{ finalSeason.goals_for }}-{{ finalSeason.goals_against }}
                                <span class="text-sm font-semibold text-ink-faint">({{ goalDiff }})</span>
                            </p>
                            <SectionTitle as="p" class="mt-1">Buts pour-contre</SectionTitle>
                        </div>
                    </div>
                    <p v-if="finalSeason.objective" class="mt-4 text-sm text-ink-muted">
                        🎯 Objectif du mandat : <span class="font-semibold text-ink">{{ finalSeason.objective }}</span>
                        <template v-if="finalSeason.target_rank && finalSeason.rank > finalSeason.target_rank">
                          — à {{ finalSeason.rank - finalSeason.target_rank }} place(s) de la zone visée au moment du départ.
                        </template>
                    </p>
                </div>

                <!-- Palmarès saison par saison -->
                <div v-if="career.history.length" class="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div class="px-4 sm:px-6 py-4 border-b border-line flex items-center justify-between">
                        <h3 class="font-semibold text-ink">Parcours — mandat {{ difficultyLabel[career.difficulty] ?? career.difficulty }}</h3>
                    </div>
                    <div class="overflow-x-auto">
                    <table class="w-full text-sm min-w-[400px]">
                        <thead class="border-b border-line text-2xs font-bold uppercase tracking-wider text-ink-faint">
                            <tr>
                                <th class="text-left px-6 py-2">Saison</th>
                                <th class="text-left px-2 py-2">Objectif</th>
                                <th class="text-center px-2 py-2">Rang</th>
                                <th class="text-center px-2 py-2">Bilan</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="v in career.history" :key="v.season" class="border-t border-line">
                                <td class="px-6 py-2 font-semibold text-ink-soft">{{ v.season }}</td>
                                <td class="px-2 py-2 text-ink-muted">{{ v.mandate }}</td>
                                <td class="text-center px-2 py-2 font-semibold">
                                    {{ v.rank }}<sup>e</sup>
                                    <span v-if="v.champion"> 🏆</span>
                                </td>
                                <td class="text-center px-2 py-2">
                                    <span class="px-2 py-0.5 rounded-full text-xs font-semibold"
                                          :class="v.met ? 'bg-positive-100 text-positive-700' : 'bg-danger-100 text-danger-600'">
                                        {{ v.met ? 'Atteint' : 'Manqué' }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pb-10">
                    <Link :href="route('mainMenu')"
                          class="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-white px-8 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-muted">
                        Menu principal
                    </Link>
                    <Link :href="route('game-saves.create')"
                          class="inline-flex min-h-11 items-center justify-center rounded-full bg-accent-500 px-8 text-sm font-bold text-white shadow-md transition-colors hover:bg-accent-600">
                        Nouvelle partie
                    </Link>
                </div>

            </div>
        </div>
    </AuthenticatedLayout>
</template>
