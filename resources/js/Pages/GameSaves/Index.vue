<script setup>
import { formatDateTime } from '@/utils/format.js';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router } from '@inertiajs/vue3';
import { confirmDialog } from '@ui/useDialog.js';
import H2 from '@ui/H2.vue';
import { competitionLabel, isTournamentType } from '@/Pages/GameSaves/competitions.js';
import { periodLabel as basePeriodLabel } from '@/Pages/GameSaves/periods.js';

defineProps({
    gameSaves: { type: Array, required: true },
});

const play = (save) => router.get(route('game-saves.Play', save.id));

const destroySave = async (save) => {
    if (!(await confirmDialog({ title: 'Supprimer la sauvegarde', message: 'Cette partie sera définitivement supprimée.', confirmLabel: 'Supprimer', danger: true }))) return;
    router.delete(route('game-saves.destroy', save.id), { preserveScroll: true });
};

const periodLabel = (p) => ({ highschool: 'Lycée' }[p] ?? basePeriodLabel(p));

</script>

<template>
    <Head title="Mes parties" />

    <AuthenticatedLayout>
        <template #header>
            <H2>Mes parties sauvegardées</H2>
        </template>

        <div class="p-2 sm:p-4">
            <div class="flex flex-col md:flex-row">
                <!-- Visuel gauche -->
                <div class="hidden md:block basis-1/3 mt-8 p-4 bg-contain bg-center bg-no-repeat bg-[url('/images/Jun_Misugi.webp')]"></div>

                <!-- Carte -->
                <div class="basis-full md:basis-2/3 mt-4 md:mt-8 p-4 sm:p-6 border border-line rounded-2xl mx-0 md:mx-6 bg-white min-h-[500px] flex flex-col shadow-card">

                    <!-- Header -->
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                        <div>
                            <h1 class="text-xl font-bold text-ink">Charger une partie</h1>
                            <p class="text-xs text-ink-faint mt-0.5">Sélectionne une sauvegarde ou crée une nouvelle partie</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <Link :href="route('period-packages.index')"
                                  class="flex items-center justify-center gap-2 px-4 py-2 bg-white hover:bg-surface-muted text-ink-soft text-sm font-semibold rounded-xl border border-line transition-all">
                                📦 Mes périodes
                            </Link>
                            <Link :href="route('game-saves.create')"
                                  class="flex items-center justify-center gap-2 px-4 py-2 bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold rounded-xl transition-all">
                                ⚽ Nouvelle partie
                            </Link>
                        </div>
                    </div>

                    <!-- Aucune sauvegarde -->
                    <div v-if="gameSaves.length === 0"
                         class="flex-1 flex flex-col items-center justify-center gap-4 text-ink-faint">
                        <div class="text-5xl">💾</div>
                        <p class="text-sm">Tu n'as pas encore de partie sauvegardée.</p>
                        <Link :href="route('game-saves.create')"
                              class="px-6 py-2 bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold rounded-xl transition-all">
                            Créer une partie
                        </Link>
                    </div>

                    <!-- Liste -->
                    <div v-else class="flex-1 flex flex-col gap-3 overflow-y-auto">
                        <div v-for="save in gameSaves" :key="save.id"
                             class="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 py-3 rounded-xl border border-line bg-surface-muted hover:border-accent-300 hover:bg-accent-50 transition-all">

                            <!-- Infos -->
                            <div class="flex-1 min-w-0">
                                <div class="text-sm font-bold text-ink">
                                    {{ save.label ?? `Sauvegarde #${save.id}` }}
                                </div>
                                <div class="text-xs text-ink-faint mt-0.5">
                                    {{ periodLabel(save.period) }}
                                    · {{ isTournamentType(save.competition_type) ? competitionLabel(save.competition_type) : `Saison ${save.season}` }} · Semaine {{ save.week }}
                                    <span v-if="save.phase === 'draft' || save.phase === 'intersaison_draft'"
                                          class="ml-1 px-1.5 py-0.5 rounded-full bg-warning-100 text-warning-700 font-semibold">Draft en cours</span>
                                    · <span class="text-ink-ghost">{{ formatDateTime(save.updated_at) }}</span>
                                </div>
                            </div>

                            <!-- Actions -->
                            <div class="flex items-center gap-2 shrink-0">
                                <button type="button" @click="play(save)"
                                        class="px-4 py-1.5 bg-accent-500 hover:bg-accent-600 text-white text-xs font-semibold rounded-lg transition-all">
                                    ▶ Jouer
                                </button>
                                <button type="button" @click="destroySave(save)"
                                        class="px-3 py-1.5 bg-white hover:bg-danger-50 text-danger-500 hover:text-danger-600 text-xs font-semibold rounded-lg border border-danger-200 hover:border-danger-300 transition-all">
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Footer -->
                    <div class="mt-6 pt-4 border-t border-line flex justify-end">
                        <Link :href="route('mainMenu')"
                              class="px-4 py-2 bg-white hover:bg-surface-muted text-ink-muted text-sm font-semibold rounded-xl border border-line transition-all">
                            ← Retour
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>
