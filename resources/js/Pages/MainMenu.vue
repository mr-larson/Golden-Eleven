<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link } from '@inertiajs/vue3';
import H2 from '@ui/H2.vue';
</script>

<template>
    <Head title="Menu principal" />

    <AuthenticatedLayout>
        <template #header>
            <H2>Menu principal</H2>
        </template>

        <div class="min-h-[calc(100vh-64px)] flex items-center py-8">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 w-full">
                <div class="flex items-center gap-6 md:gap-12">

                    <!-- Illustration -->
                    <div class="hidden md:block flex-1">
                        <img src="/images/Hyuga.webp" alt="Hyuga"
                             class="max-h-[480px] object-contain drop-shadow-xl" />
                    </div>

                    <!-- Contenu -->
                    <div class="flex-1 flex flex-col gap-6 sm:gap-8">

                        <!-- Titre -->
                        <div>
                            <div class="text-xs font-bold text-accent-500 uppercase tracking-widest mb-2">Bienvenue</div>
                            <h1 class="text-3xl sm:text-4xl font-extrabold text-ink leading-tight">
                                Golden <span class="text-accent-500">Eleven</span>
                            </h1>
                            <p class="text-ink-faint text-sm mt-2">Gère ton club, dispute des championnats, bats l'IA.</p>
                        </div>

                        <!-- Boutons -->
                        <div class="flex flex-col gap-3">

                            <Link :href="route('game-saves.create')"
                                  class="group flex items-center gap-4 px-6 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-2xl font-bold text-base transition-all shadow-sm hover:shadow-md active:scale-[0.98]">
                                <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl shrink-0">
                                    ⚽
                                </div>
                                <div>
                                    <div class="text-base font-bold">Nouvelle partie</div>
                                    <div class="text-xs text-white/70 font-normal">Créer une nouvelle sauvegarde</div>
                                </div>
                                <div class="ml-auto text-white/50 group-hover:text-white transition-all">→</div>
                            </Link>

                            <Link :href="route('game-saves.index')"
                                  class="group flex items-center gap-4 px-6 py-4 bg-white hover:bg-surface-muted text-ink rounded-2xl font-bold text-base transition-all border border-line hover:border-accent-300 shadow-sm active:scale-[0.98]">
                                <div class="w-10 h-10 rounded-xl bg-surface-sunken flex items-center justify-center text-xl shrink-0">
                                    💾
                                </div>
                                <div>
                                    <div class="text-base font-bold text-ink">Charger une partie</div>
                                    <div class="text-xs text-ink-faint font-normal">Reprendre une sauvegarde existante</div>
                                </div>
                                <div class="ml-auto text-ink-ghost group-hover:text-accent-400 transition-all">→</div>
                            </Link>

                            <Link :href="route('dataBaseMenu')"
                                  class="group flex items-center gap-4 px-6 py-4 bg-white hover:bg-surface-muted text-ink rounded-2xl font-bold text-base transition-all border border-line hover:border-line shadow-sm active:scale-[0.98]">
                                <div class="w-10 h-10 rounded-xl bg-surface-sunken flex items-center justify-center text-xl shrink-0">
                                    🗂️
                                </div>
                                <div>
                                    <div class="text-base font-bold text-ink">Éditer les données</div>
                                    <div class="text-xs text-ink-faint font-normal">Équipes, joueurs, contrats</div>
                                </div>
                                <div class="ml-auto text-ink-ghost group-hover:text-ink-muted transition-all">→</div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>
