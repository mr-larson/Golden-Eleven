<script setup>
import { computed, ref } from 'vue';
import PlayerDetailModal from '@/Components/PlayerDetailModal.vue';
import PlayerPhoto from '@/Components/PlayerPhoto.vue';
import { positionLabel } from '@/Enums/positionBadges.js';
import { overallBadgeClass, posBadgeClass, staminaBar, staminaText, statTone, statValue } from '@/Components/Selection/playerDisplay.js';
import { usePlayerUtils } from '@/Pages/GameSaves/Play/usePlayerUtils.js';

/**
 * Effectif d'une équipe ou d'une sélection : joueurs groupés par poste (GK → DEF → MID → ATT),
 * triés par note, avec une fiche détaillée au clic. Partagé par le choix d'équipe (Ligue)
 * et le choix de sélection (Coupe Nation).
 */
const props = defineProps({
    players:   { type: Array, required: true },   // joueurs façonnés comme dans TeamSelection (stats, morale_preview…)
    emptyText: { type: String, default: 'Aucun joueur' },
});

const {
    overallOf, keyStatsFor, statLabel, statColor,
    positionGroup, playerPhotoUrl, nationalityFlag, moraleState, moraleMatchEffect,
} = usePlayerUtils();

const POSITION_GROUPS = [
    { key: 'GK',    label: 'Gardien',   text: 'text-violet-600' },
    { key: 'DEF',   label: 'Défense',   text: 'text-blue-600'   },
    { key: 'MID',   label: 'Milieu',    text: 'text-accent-600'   },
    { key: 'ATT',   label: 'Attaque',   text: 'text-orange-600' },
    { key: 'OTHER', label: 'Autres',    text: 'text-ink-muted'  },
];

const groupedRoster = computed(() =>
    POSITION_GROUPS
        .map(g => ({
            ...g,
            players: props.players
                .filter(p => positionGroup(p.position) === g.key)
                .sort((a, b) => overallOf(b) - overallOf(a)),
        }))
        .filter(g => g.players.length)
);

const detailPlayer = ref(null);
</script>

<template>
    <div class="flex flex-col min-h-0 flex-1">
                                <div v-if="players.length" class="flex-1 min-h-0 overflow-y-auto pr-1 space-y-3">
                                    <!-- Groupes de postes : GK → DEF → MID → ATT, triés par note -->
                                    <div v-for="group in groupedRoster" :key="group.key">
                                        <div class="flex items-center gap-2 mb-1.5 px-0.5">
                                            <span class="text-2xs font-black uppercase tracking-wider" :class="group.text">{{ group.label }}</span>
                                            <span class="text-2xs font-bold text-ink-ghost tabular-nums">{{ group.players.length }}</span>
                                            <div class="flex-1 h-px bg-surface-sunken"></div>
                                        </div>
                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            <button v-for="player in group.players" :key="player.id" type="button"
                                                 @click="detailPlayer = player"
                                                 :title="`Voir la fiche de ${player.firstname} ${player.lastname}`"
                                                 class="w-full text-left flex items-center gap-3 p-3 rounded-xl border border-line-strong bg-surface-muted hover:bg-white hover:border-accent-200 hover:shadow-sm transition-all cursor-pointer">
                                                <div class="relative shrink-0">
                                                    <div class="w-12 h-12 rounded-xl overflow-hidden bg-surface-strong border border-line">
                                                        <PlayerPhoto :src="playerPhotoUrl(player)" class="w-full h-full object-cover" alt="" />
                                                        <div v-if="!playerPhotoUrl(player)" class="w-full h-full flex items-center justify-center text-ink-faint text-lg">👤</div>
                                                    </div>
                                                    <span v-if="nationalityFlag(player)"
                                                          class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white border border-line flex items-center justify-center text-[11px] leading-none shadow-sm"
                                                          :title="player.nationality">
                                                        {{ nationalityFlag(player) }}
                                                    </span>
                                                </div>
                                                <div class="flex-1 min-w-0">
                                                    <div class="flex items-center gap-1.5">
                                                        <span class="text-xs font-bold text-ink truncate">
                                                            {{ player.firstname }} {{ player.lastname }}
                                                        </span>
                                                        <span class="shrink-0 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wide"
                                                              :class="posBadgeClass(player.position)">
                                                            {{ positionLabel(player.position) }}
                                                        </span>
                                                    </div>
                                                    <!-- Stats clés (adaptées au poste) : libellé, valeur teintée, mini-barre colorée -->
                                                    <div class="flex gap-2 mt-1.5">
                                                        <div v-for="k in keyStatsFor(player.position)" :key="k" class="flex-1 min-w-0">
                                                            <div class="flex items-center justify-between gap-1">
                                                                <span class="text-[8px] font-semibold uppercase text-ink-faint truncate">{{ statLabel(k) }}</span>
                                                                <span class="text-2xs font-black tabular-nums" :class="statTone(statValue(player, k))">
                                                                    {{ statValue(player, k) }}
                                                                </span>
                                                            </div>
                                                            <div class="h-1 bg-surface-strong rounded-full overflow-hidden mt-0.5">
                                                                <div class="h-full rounded-full" :class="statColor(k)"
                                                                     :style="{ width: Math.min(statValue(player, k), 100) + '%' }"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <!-- Endurance : du rouge (épuisé) au vert (en forme) -->
                                                    <div class="flex items-center gap-1.5 mt-1.5" :title="`Endurance ${statValue(player, 'stamina')}`">
                                                        <span class="text-[8px] font-semibold uppercase text-ink-faint shrink-0">Endurance</span>
                                                        <div class="flex-1 h-1.5 bg-surface-strong rounded-full overflow-hidden">
                                                            <div class="h-full rounded-full" :class="staminaBar(statValue(player, 'stamina'))"
                                                                 :style="{ width: Math.min(statValue(player, 'stamina'), 100) + '%' }"></div>
                                                        </div>
                                                        <span class="text-2xs font-black tabular-nums shrink-0" :class="staminaText(statValue(player, 'stamina'))">
                                                            {{ statValue(player, 'stamina') }}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div class="flex flex-col items-center gap-0.5 shrink-0">
                                                    <div class="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-black border-2"
                                                         :class="overallBadgeClass(overallOf(player))">
                                                        {{ overallOf(player) }}
                                                    </div>
                                                    <span class="text-[7px] font-bold uppercase text-ink-ghost tracking-wider">Note</span>
                                                    <span v-if="player.morale_preview != null"
                                                          class="text-2xs font-black tabular-nums"
                                                          :class="moraleState(player.morale_preview).text"
                                                          :title="`Moral de départ : ${moraleState(player.morale_preview).label}`">
                                                        {{ moraleState(player.morale_preview).emoji }} {{ player.morale_preview }}
                                                    </span>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="flex items-center justify-center h-48 text-ink-muted text-sm italic">
                                    {{ emptyText }}
                                </div>

    <!-- Fiche détaillée d'un joueur (clic sur sa carte) -->
    <PlayerDetailModal :player="detailPlayer" @close="detailPlayer = null" />
    </div>
</template>
