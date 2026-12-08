<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head } from '@inertiajs/vue3';
import { ref } from 'vue';
import H2 from '@ui/H2.vue';
import Badge from '@ui/Badge.vue';
import ButtonPrimary from '@ui/ButtonPrimary.vue';
import ButtonSecondary from '@ui/ButtonSecondary.vue';
import ButtonDanger from '@ui/ButtonDanger.vue';
import InputText from '@ui/InputText.vue';
import InputSelect from '@ui/InputSelect.vue';
import TabBar from '@ui/TabBar.vue';
import Card from '@ui/Card.vue';
import ScrollPane from '@ui/ScrollPane.vue';
import SplitLayout from '@ui/SplitLayout.vue';
import InlineEdit from '@ui/InlineEdit.vue';
import ProgressBar from '@ui/ProgressBar.vue';

/**
 * Catalogue du kit UI : chaque composant générique, ses variantes et son usage.
 * Page de référence (admin) : si un composant change, c'est ici qu'on le voit.
 * Tous les composants présentés viennent de ui/ (aucune dépendance au jeu).
 */

const sections = [
    { key: 'tokens', label: 'Tokens' },
    { key: 'actions', label: 'Actions & champs' },
    { key: 'cards', label: 'Cartes' },
    { key: 'inline', label: 'Édition au clic' },
    { key: 'feedback', label: 'Jauges & badges' },
    { key: 'layout', label: 'Mise en page' },
];
const active = ref('tokens');

// Palette réelle utilisée par le jeu.
const palette = [
    { name: 'Accent', note: 'accent-*', shades: ['bg-accent-50', 'bg-accent-100', 'bg-accent-200', 'bg-accent-300', 'bg-accent-400', 'bg-accent-500', 'bg-accent-600', 'bg-accent-700'] },
    { name: 'Positif', note: 'positive-*', shades: ['bg-positive-50', 'bg-positive-100', 'bg-positive-400', 'bg-positive-500', 'bg-positive-600', 'bg-positive-700'] },
    { name: 'Alerte', note: 'warning-*', shades: ['bg-warning-50', 'bg-warning-100', 'bg-warning-400', 'bg-warning-500', 'bg-warning-600', 'bg-warning-700'] },
    { name: 'Danger', note: 'danger-*', shades: ['bg-danger-50', 'bg-danger-100', 'bg-danger-400', 'bg-danger-500', 'bg-danger-600', 'bg-danger-700'] },
    { name: 'Fonds', note: 'surface-*', shades: ['bg-surface', 'bg-surface-muted', 'bg-surface-sunken', 'bg-surface-strong'] },
    { name: 'Texte', note: 'ink-*', shades: ['bg-ink', 'bg-ink-soft', 'bg-ink-muted', 'bg-ink-faint'] },
    { name: 'Traits', note: 'line-*', shades: ['bg-line', 'bg-line-strong'] },
];

const text = ref('Ryo Ishizaki');
const stat = ref(72);
const lastCommit = ref('—');
const note = ref('');
const select = ref('b');
const search = ref('');
const demoTab = ref('a');
const demoTabs = [{ key: 'a', label: 'Fiche' }, { key: 'b', label: 'Stats', count: 3 }, { key: 'c', label: 'Contrat', badge: 'Nouveau' }];
const gauge = ref(55);
const items = Array.from({ length: 24 }, (_, i) => `Élément ${i + 1}`);
const selectedItem = ref(items[2]);
</script>

<template>
    <Head title="Kit UI" />

    <AuthenticatedLayout>
        <template #header>
            <H2>Kit UI</H2>
        </template>

        <div class="mx-auto flex h-full w-full max-w-6xl min-h-0 flex-col gap-3 px-4 py-4 sm:px-6">
            <TabBar v-model="active" :tabs="sections" wrap />

            <ScrollPane class="space-y-4 pb-6">
                <!-- TOKENS -->
                <template v-if="active === 'tokens'">
                    <Card title="Palette" tone="white">
                        <div class="space-y-3">
                            <div v-for="row in palette" :key="row.name" class="flex flex-wrap items-center gap-3">
                                <div class="w-28 shrink-0 text-xs text-slate-500"><span class="font-semibold text-slate-700">{{ row.name }}</span> · {{ row.note }}</div>
                                <div class="flex flex-wrap gap-1">
                                    <span v-for="s in row.shades" :key="s" class="h-8 w-8 rounded-md border border-slate-200 shadow-card" :class="s" :title="s"></span>
                                </div>
                            </div>
                        </div>
                    </Card>
                    <Card title="Typographie" tone="white">
                        <p class="text-2xl font-extrabold text-slate-700">Titre de page — Figtree 800</p>
                        <p class="mt-1 text-sm text-slate-500">Texte courant (text-sm, slate-500). Les écrans denses descendent à <code>text-2xs</code> (10 px) et <code>text-3xs</code> (9 px).</p>
                        <p class="mt-2 text-2xs font-bold uppercase tracking-wider text-slate-400">Titre de section (2xs, majuscules)</p>
                    </Card>
                </template>

                <!-- ACTIONS & CHAMPS -->
                <template v-if="active === 'actions'">
                    <Card title="Boutons" tone="white">
                        <div class="flex flex-wrap items-center gap-2">
                            <ButtonPrimary type="button" size="sm">Principal sm</ButtonPrimary>
                            <ButtonPrimary type="button">Principal md</ButtonPrimary>
                            <ButtonPrimary type="button" size="lg">Principal lg</ButtonPrimary>
                            <ButtonPrimary type="button" tone="indigo">Indigo</ButtonPrimary>
                            <ButtonPrimary type="button" tone="amber">Amber</ButtonPrimary>
                            <ButtonPrimary type="button" tone="emerald">Succès</ButtonPrimary>
                            <ButtonSecondary type="button">Secondaire</ButtonSecondary>
                            <ButtonDanger type="button">Supprimer</ButtonDanger>
                            <ButtonPrimary type="button" disabled>Désactivé</ButtonPrimary>
                        </div>
                    </Card>
                    <Card title="Champs" tone="white">
                        <div class="grid gap-3 sm:grid-cols-2">
                            <InputText v-model="search" placeholder="Champ texte (pilule)" />
                            <InputSelect v-model="select" placeholder="Choisir…">
                                <option value="a">Option A</option>
                                <option value="b">Option B</option>
                            </InputSelect>
                            <InputText v-model="search" size="sm" placeholder="Compact (rectangle, text-xs)" />
                            <InputSelect v-model="select" size="sm">
                                <option value="a">Option A</option>
                                <option value="b">Option B</option>
                            </InputSelect>
                        </div>
                    </Card>
                </template>

                <!-- CARTES -->
                <template v-if="active === 'cards'">
                    <div class="grid gap-3 md:grid-cols-3">
                        <Card title="Muted (défaut)"><p class="text-sm text-slate-500">Fond slate-50, bordure slate-200.</p></Card>
                        <Card title="White" tone="white"><p class="text-sm text-slate-500">Pour une carte sur fond gris.</p></Card>
                        <Card title="Amber" tone="amber"><p class="text-sm text-amber-700">Information à mettre en avant.</p></Card>
                    </div>
                    <div class="grid gap-3 md:grid-cols-3">
                        <Card title="Actions d'en-tête" tone="white" padding="sm">
                            <template #header-actions><span>Voir tout →</span></template>
                            <p class="text-sm text-slate-500">padding="sm" + slot header-actions.</p>
                        </Card>
                        <Card as="button" type="button" interactive tone="white" title="Interactive">
                            <p class="text-sm text-slate-500">as="button" : survol teal.</p>
                        </Card>
                        <Card scroll tone="white" title="Corps défilant" class="h-40">
                            <p v-for="i in 12" :key="i" class="text-sm text-slate-500">Ligne {{ i }}</p>
                        </Card>
                    </div>
                </template>

                <!-- ÉDITION AU CLIC -->
                <template v-if="active === 'inline'">
                    <Card title="InlineEdit" tone="white">
                        <div class="space-y-3 text-sm text-slate-600">
                            <p class="text-xs text-slate-400">Clique sur une valeur. Entrée ou clic ailleurs enregistre, Échap annule.</p>
                            <div class="flex flex-wrap items-center gap-2">Nom : <InlineEdit v-model="text" label="Nom" required class="font-semibold" @commit="lastCommit = `nom = ${$event}`" /></div>
                            <div class="flex flex-wrap items-center gap-2">Vitesse (0–100) : <InlineEdit v-model="stat" type="number" :min="0" :max="100" label="Vitesse" class="w-16" @commit="lastCommit = `vitesse = ${$event}`" /></div>
                            <div class="flex flex-wrap items-center gap-2">Note (facultative) : <InlineEdit v-model="note" placeholder="Ajouter une note" label="Note" @commit="lastCommit = `note = ${$event}`" /></div>
                            <div class="flex flex-wrap items-center gap-2">Verrouillé : <InlineEdit model-value="Non modifiable" disabled /></div>
                            <p class="text-xs text-slate-400">Dernier enregistrement : <span class="font-semibold text-slate-600">{{ lastCommit }}</span></p>
                        </div>
                    </Card>
                </template>

                <!-- JAUGES & BADGES -->
                <template v-if="active === 'feedback'">
                    <Card title="ProgressBar" tone="white">
                        <div class="space-y-2">
                            <input v-model.number="gauge" type="range" min="0" max="100" class="w-full" aria-label="Valeur de la jauge" />
                            <div class="flex items-center gap-3"><span class="w-24 text-xs text-slate-500">auto ({{ gauge }})</span><ProgressBar :value="gauge" class="h-2 flex-1 bg-slate-200" /></div>
                            <div class="flex items-center gap-3"><span class="w-24 text-xs text-slate-500">accent</span><ProgressBar :value="gauge" tone="accent" class="h-2 flex-1 bg-slate-200" /></div>
                            <div class="flex items-center gap-3"><span class="w-24 text-xs text-slate-500">max = 20</span><ProgressBar :value="gauge / 5" :max="20" tone="positive" class="h-2 flex-1 bg-slate-200" /></div>
                        </div>
                    </Card>
                    <Card title="Badge" tone="white">
                        <div class="flex flex-wrap gap-2">
                            <Badge>slate</Badge><Badge tone="teal">teal</Badge><Badge tone="teal-strong">teal-strong</Badge>
                            <Badge tone="solid-teal">solid-teal</Badge><Badge tone="solid-rose">solid-rose</Badge><Badge tone="solid-indigo">solid-indigo</Badge>
                            <Badge tone="white">white</Badge><Badge tone="outline">outline</Badge><Badge size="xs">xs</Badge>
                        </div>
                    </Card>
                </template>

                <!-- MISE EN PAGE -->
                <template v-if="active === 'layout'">
                    <Card title="TabBar" tone="white">
                        <TabBar v-model="demoTab" :tabs="demoTabs" />
                    </Card>
                    <Card title="SplitLayout + ScrollPane" tone="white">
                        <p class="mb-2 text-xs text-slate-400">Sur grand écran, deux colonnes à hauteur d'écran où seuls les ScrollPane défilent. Ici la hauteur est bornée à 18 rem pour la démo (<code>--ui-chrome-h</code>).</p>
                        <div style="--ui-chrome-h: 0px" class="h-72">
                            <SplitLayout class="!h-full !min-h-0">
                                <Card tone="muted" padding="none" class="flex min-h-0 flex-col lg:w-56 lg:shrink-0">
                                    <ScrollPane as="ul" padding="sm" class="space-y-1">
                                        <li v-for="item in items" :key="item">
                                            <button type="button" class="w-full rounded-lg px-2 py-1 text-left text-xs transition-colors"
                                                    :class="item === selectedItem ? 'bg-teal-100 font-semibold text-teal-700' : 'text-slate-600 hover:bg-white'"
                                                    @click="selectedItem = item">{{ item }}</button>
                                        </li>
                                    </ScrollPane>
                                </Card>
                                <Card tone="white" padding="none" class="flex min-h-0 min-w-0 flex-1 flex-col">
                                    <ScrollPane padding="md">
                                        <p class="text-sm font-semibold text-slate-700">{{ selectedItem }}</p>
                                        <p v-for="i in 20" :key="i" class="text-sm text-slate-500">Contenu long de la fiche, ligne {{ i }}.</p>
                                    </ScrollPane>
                                </Card>
                            </SplitLayout>
                        </div>
                    </Card>
                </template>
            </ScrollPane>
        </div>
    </AuthenticatedLayout>
</template>
