<script setup>
import NationFlag from '@/Components/NationFlag.vue';
import Card from '@ui/Card.vue';
import { computed } from 'vue';

const props = defineProps({
    tournament: { type: Object, default: null },
    label:      { type: String, default: 'Coupe Nation' },   // « Coupe Nation » ou « Coupe Club »
});

const stageLabel = computed(() => ({
    group:    'Phase de poules',
    round16:  'Huitièmes de finale',
    quarter:  'Quarts de finale',
    semi:     'Demi-finales',
    final:    'Finale',
    done:     'Tournoi terminé',
}[props.tournament?.stage] ?? '—'));

// Tours à élimination directe présents, dans l'ordre ; la finale et la 3e place sont affichées à part.
const ROUND_LABELS = { round16: 'Huitièmes de finale', quarter: 'Quarts de finale', semi: 'Demi-finales' };
const earlyRounds = computed(() => Object.entries(ROUND_LABELS)
    .map(([key, label]) => ({ key, label, matches: props.tournament?.bracket?.[key] ?? [] }))
    .filter(r => r.matches.length));
const finale = computed(() => props.tournament?.bracket?.final ?? []);
const thirdPlace = computed(() => props.tournament?.bracket?.third ?? []);
const hasBracket = computed(() => earlyRounds.value.length > 0 || finale.value.length > 0);

function isWinner(match, side) {
    if (!match.played || match.winner_team_id == null) return false;
    return match[side]?.team_id === match.winner_team_id;
}
</script>

<template>
    <div v-if="tournament" class="flex-1 flex flex-col gap-6 overflow-y-auto min-h-0 pr-1">

        <!-- En-tête / champion -->
        <div class="flex items-center justify-between gap-4">
            <div>
                <div class="text-xs font-bold text-indigo-500 uppercase tracking-widest">{{ label }}</div>
                <div class="text-lg font-bold text-ink">{{ stageLabel }}</div>
            </div>
            <div v-if="tournament.champion"
                 class="flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-warning-100 to-yellow-50 border border-warning-300">
                <span class="text-3xl">🏆</span>
                <div>
                    <div class="text-[11px] font-bold text-warning-600 uppercase tracking-wider">Champion</div>
                    <div class="text-base font-extrabold text-warning-800">
                        <NationFlag :flag="tournament.champion.flag" :url="tournament.champion.flag_url" :name="tournament.champion.name" /> {{ tournament.champion.name }}
                    </div>
                </div>
            </div>
        </div>

        <!-- Poules -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div v-for="group in tournament.groups" :key="group.key"
                 class="border border-line rounded-xl bg-white overflow-hidden shadow-card">
                <div class="px-4 py-2.5 bg-surface-muted border-b border-line text-sm font-bold text-ink">
                    Groupe {{ group.key }}
                </div>
                <div class="overflow-x-auto">
                <table class="w-full text-sm min-w-[440px]">
                    <thead class="border-b border-line text-2xs font-bold uppercase tracking-wider text-ink-faint">
                        <tr>
                            <th class="text-left py-2 pl-4">Sélection</th>
                            <th class="px-1.5"><abbr title="Matchs joués" class="cursor-help no-underline">J</abbr></th>
                            <th class="px-1.5"><abbr title="Matchs gagnés" class="cursor-help no-underline">G</abbr></th>
                            <th class="px-1.5"><abbr title="Matchs nuls" class="cursor-help no-underline">N</abbr></th>
                            <th class="px-1.5"><abbr title="Matchs perdus" class="cursor-help no-underline">P</abbr></th>
                            <th class="px-1.5"><abbr title="Buts pour" class="cursor-help no-underline">BP</abbr></th>
                            <th class="px-1.5"><abbr title="Buts contre" class="cursor-help no-underline">BC</abbr></th>
                            <th class="px-1.5"><abbr title="Différence de buts" class="cursor-help no-underline">Diff</abbr></th>
                            <th class="px-1.5 pr-4"><abbr title="Points : 3 par victoire, 1 par nul" class="cursor-help no-underline">Pts</abbr></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(row, i) in group.rows" :key="row.team_id"
                            class="border-t border-line"
                            :class="row.qualified ? 'bg-positive-50/60' : ''">
                            <td class="py-2 pl-4 flex items-center gap-2">
                                <span class="w-4 text-[11px] font-bold"
                                      :class="row.qualified ? 'text-positive-600' : 'text-ink-ghost'">{{ i + 1 }}</span>
                                <span class="text-lg leading-none"><NationFlag :flag="row.flag" :url="row.flag_url" :name="row.name" /></span>
                                <span class="font-semibold text-ink">{{ row.name }}</span>
                                <span v-if="tournament.eliminated?.[row.team_id]" class="text-2xs text-ink-faint">éliminé</span>
                            </td>
                            <td class="text-center text-ink-muted px-1.5">{{ row.played }}</td>
                            <td class="text-center text-ink-muted px-1.5">{{ row.wins }}</td>
                            <td class="text-center text-ink-muted px-1.5">{{ row.draws }}</td>
                            <td class="text-center text-ink-muted px-1.5">{{ row.losses }}</td>
                            <td class="text-center text-ink-muted px-1.5">{{ row.gf }}</td>
                            <td class="text-center text-ink-muted px-1.5">{{ row.ga }}</td>
                            <td class="text-center text-ink-muted px-1.5">{{ row.gd > 0 ? '+' : '' }}{{ row.gd }}</td>
                            <td class="text-center font-bold text-ink px-1.5 pr-4">{{ row.points }}</td>
                        </tr>
                    </tbody>
                </table>
                </div>
                <div class="px-4 py-1.5 text-2xs text-positive-600 bg-positive-50/40 border-t border-line">
                    <template v-if="tournament.qualify_per_group === 1">Le premier est qualifié</template><template v-else>Les 2 premiers sont qualifiés</template><template v-if="tournament.third_slots"> ainsi que les {{ tournament.third_slots }} meilleurs troisièmes</template><template v-if="tournament.second_slots"> ainsi que le meilleur deuxième</template>.
                </div>
            </div>
        </div>

        <!-- Tableau final (bracket) -->
        <Card as="div" tone="white" v-if="hasBracket">
            <div class="text-sm font-bold text-ink mb-3">Phase à élimination directe</div>
            <div class="flex flex-col lg:flex-row items-stretch gap-4">

                <!-- Quarts / demies -->
                <template v-for="round in earlyRounds" :key="round.key">
                    <div class="flex-1 flex flex-col gap-3">
                        <div class="text-[11px] font-bold text-ink-faint uppercase tracking-wide">{{ round.label }}</div>
                        <div v-for="(m, i) in round.matches" :key="round.key + i"
                             class="rounded-xl border border-line overflow-hidden">
                            <div v-for="side in ['home', 'away']" :key="side"
                                 class="flex items-center justify-between px-3 py-2"
                                 :class="[side === 'away' ? 'border-t border-line' : '',
                                          isWinner(m, side) ? 'bg-indigo-50 font-bold text-indigo-700' : 'text-ink-soft']">
                                <span><NationFlag v-if="m[side]" :flag="m[side].flag" :url="m[side].flag_url" :name="m[side].name" /> {{ m[side]?.name ?? '—' }}</span>
                                <span>{{ m.played ? m[side + '_score'] : '' }}<span v-if="m.shootout" class="ml-1 text-2xs font-normal text-ink-faint" title="Tirs au but">({{ m.shootout[side] }})</span></span>
                            </div>
                        </div>
                    </div>
                    <div class="hidden lg:flex items-center text-ink-ghost text-2xl">→</div>
                </template>

                <!-- Finale + match pour la 3e place -->
                <div class="flex-1 flex flex-col gap-3">
                    <div class="text-[11px] font-bold text-warning-500 uppercase tracking-wide">Finale</div>
                    <template v-if="finale.length">
                        <div v-for="(m, i) in finale" :key="'f' + i"
                             class="rounded-xl border-2 border-warning-300 overflow-hidden">
                            <div v-for="side in ['home', 'away']" :key="side"
                                 class="flex items-center justify-between px-3 py-2.5"
                                 :class="[side === 'away' ? 'border-t border-warning-100' : '',
                                          isWinner(m, side) ? 'bg-warning-50 font-bold text-warning-700' : 'text-ink-soft']">
                                <span><NationFlag v-if="m[side]" :flag="m[side].flag" :url="m[side].flag_url" :name="m[side].name" /> {{ m[side]?.name ?? '—' }}</span>
                                <span>{{ m.played ? m[side + '_score'] : '' }}<span v-if="m.shootout" class="ml-1 text-2xs font-normal text-ink-faint" title="Tirs au but">({{ m.shootout[side] }})</span></span>
                            </div>
                        </div>
                    </template>
                    <div v-else class="rounded-xl border border-dashed border-line px-3 py-4 text-center text-xs text-ink-faint">
                        En attente des qualifiés
                    </div>

                    <template v-if="thirdPlace.length">
                        <div class="text-[11px] font-bold text-orange-500 uppercase tracking-wide mt-2">Match pour la 3e place</div>
                        <div v-for="(m, i) in thirdPlace" :key="'t' + i"
                             class="rounded-xl border border-orange-200 overflow-hidden">
                            <div v-for="side in ['home', 'away']" :key="side"
                                 class="flex items-center justify-between px-3 py-2"
                                 :class="[side === 'away' ? 'border-t border-orange-100' : '',
                                          isWinner(m, side) ? 'bg-orange-50 font-bold text-orange-700' : 'text-ink-soft']">
                                <span><NationFlag v-if="m[side]" :flag="m[side].flag" :url="m[side].flag_url" :name="m[side].name" /> {{ m[side]?.name ?? '—' }}</span>
                                <span>{{ m.played ? m[side + '_score'] : '' }}<span v-if="m.shootout" class="ml-1 text-2xs font-normal text-ink-faint" title="Tirs au but">({{ m.shootout[side] }})</span></span>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </Card>
    </div>
</template>
