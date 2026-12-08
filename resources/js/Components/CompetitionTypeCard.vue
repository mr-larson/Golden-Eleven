<script setup>
/**
 * Carte de choix d'un format de compétition (Ligue, Coupe Nation, Coupe Club) à la création d'une partie.
 *
 *  - v-model     : type de compétition sélectionné ;
 *  - value       : type que représente cette carte ;
 *  - icon, title, text : contenu de la carte ;
 *  - tone        : 'teal' | 'indigo' | 'amber' (couleur quand elle est choisie) ;
 *  - disabled    : format indisponible (ex. pas assez de clubs) ; `disabledText` en donne la raison.
 */
const model = defineModel({ type: String, required: true });

defineProps({
    value:        { type: String, required: true },
    icon:         { type: String, required: true },
    title:        { type: String, required: true },
    text:         { type: String, required: true },
    tone:         { type: String, default: 'teal' },
    disabled:     { type: Boolean, default: false },
    disabledText: { type: String, default: '' },
});

// Classes écrites en toutes lettres pour que Tailwind les détecte.
const TONES = {
    teal:   { box: 'border-accent-500 bg-accent-50',     title: 'text-accent-700',   text: 'text-accent-600',   check: 'bg-accent-500' },
    indigo: { box: 'border-indigo-500 bg-indigo-50', title: 'text-indigo-700', text: 'text-indigo-600', check: 'bg-indigo-500' },
    amber:  { box: 'border-warning-500 bg-warning-50',   title: 'text-warning-700',  text: 'text-warning-600',  check: 'bg-warning-500' },
};
</script>

<template>
    <button type="button" :disabled="disabled" @click="model = value"
            class="relative flex flex-col gap-2 p-4 rounded-xl border-2 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
            :class="model === value ? `${TONES[tone].box} shadow-sm` : 'border-line-strong bg-white hover:border-line-strong'">
        <div class="flex items-center gap-2">
            <span class="text-xl">{{ icon }}</span>
            <span class="text-sm font-bold" :class="model === value ? TONES[tone].title : 'text-ink'">{{ title }}</span>
        </div>
        <p class="text-[11px] leading-relaxed" :class="model === value ? TONES[tone].text : 'text-ink-muted'">
            {{ disabled && disabledText ? disabledText : text }}
        </p>
        <div v-if="model === value" class="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center" :class="TONES[tone].check">
            <span class="text-white text-2xs font-bold">✓</span>
        </div>
    </button>
</template>
