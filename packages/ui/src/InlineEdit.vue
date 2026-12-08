<script setup>
import { computed, nextTick, ref, watch } from 'vue';

/**
 * Valeur modifiable directement au clic, sans passer par une page d'édition.
 *
 * - Clic, Entrée ou Espace sur la valeur → un champ remplace l'affichage, sélectionné ;
 * - Entrée ou perte de focus → enregistre (`update:modelValue` puis `commit`) ;
 * - Échap → annule et restaure l'ancienne valeur (`cancel`) ;
 * - une valeur invalide (vide si `required`, hors bornes ou non numérique) garde le champ ouvert
 *   en erreur ; Échap permet toujours de sortir.
 *
 * Props : `type` (text | number), `min` / `max` / `step` (number), `placeholder`, `required`,
 * `disabled`, `error` (message externe, ex. erreur serveur), `format` (valeur → texte affiché),
 * `label` (nom accessible). Slot `display` pour un affichage personnalisé (`{ value }`).
 * Les classes passées au composant s'appliquent à l'affichage ET au champ (largeur, taille de texte).
 */
const props = defineProps({
    modelValue: { type: [String, Number], default: '' },
    type: { type: String, default: 'text' },
    min: { type: Number, default: null },
    max: { type: Number, default: null },
    step: { type: Number, default: 1 },
    placeholder: { type: String, default: '—' },
    required: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    error: { type: String, default: null },
    format: { type: Function, default: null },
    label: { type: String, default: null },
});

const emit = defineEmits(['update:modelValue', 'commit', 'cancel']);

const editing = ref(false);
const draft = ref('');
const localError = ref(null);
const input = ref(null);

const isNumber = computed(() => props.type === 'number');
const shown = computed(() => {
    const v = props.modelValue;
    if (v === '' || v === null || v === undefined) return props.placeholder;
    return props.format ? props.format(v) : String(v);
});
const message = computed(() => localError.value ?? props.error);

// Si la valeur change de l'extérieur pendant l'édition (rechargement serveur), on n'écrase pas la saisie.
watch(() => props.modelValue, (v) => { if (!editing.value) draft.value = String(v ?? ''); }, { immediate: true });

async function start() {
    if (props.disabled || editing.value) return;
    draft.value = String(props.modelValue ?? '');
    localError.value = null;
    editing.value = true;
    await nextTick();
    input.value?.focus();
    input.value?.select();
}

function validate() {
    const raw = String(draft.value).trim();
    if (raw === '') return props.required ? { error: 'Valeur requise.' } : { value: isNumber.value ? null : '' };
    if (!isNumber.value) return { value: raw };
    const n = Number(raw);
    if (Number.isNaN(n)) return { error: 'Nombre invalide.' };
    if (props.min !== null && n < props.min) return { error: `Minimum ${props.min}.` };
    if (props.max !== null && n > props.max) return { error: `Maximum ${props.max}.` };
    return { value: n };
}

function commit() {
    if (!editing.value) return;
    const result = validate();
    if (result.error) { localError.value = result.error; return; }
    localError.value = null;
    editing.value = false;
    // Pas d'événement si rien n'a changé (un simple clic puis flou ne doit rien déclencher).
    if (String(result.value ?? '') !== String(props.modelValue ?? '')) {
        emit('update:modelValue', result.value);
        emit('commit', result.value);
    }
}

function cancel() {
    editing.value = false;
    localError.value = null;
    draft.value = String(props.modelValue ?? '');
    emit('cancel');
}
</script>

<template>
    <span class="inline-block max-w-full align-middle">
        <input v-if="editing" ref="input" v-model="draft" :type="isNumber ? 'number' : 'text'"
               :min="isNumber ? min : null" :max="isNumber ? max : null" :step="isNumber ? step : null"
               :aria-label="label" :aria-invalid="message ? 'true' : null"
               class="w-full rounded-md border bg-white px-1.5 py-0.5 text-ink focus:outline-none focus:ring-2"
               :class="message ? 'border-danger-400 focus:ring-danger-200' : 'border-accent-400 focus:ring-accent-200'"
               @keydown.enter.prevent="commit" @keydown.esc.prevent="cancel" @blur="commit" />
        <button v-else type="button" :disabled="disabled" :aria-label="label ? `${label} : ${shown}, modifier` : null"
                class="max-w-full truncate rounded-md px-1.5 py-0.5 text-left transition-colors disabled:cursor-default"
                :class="disabled ? '' : 'cursor-text hover:bg-accent-50 hover:text-accent-700'"
                @click="start">
            <slot name="display" :value="modelValue">{{ shown }}</slot>
        </button>
        <span v-if="editing && message" role="alert" class="mt-0.5 block text-2xs text-danger-600">{{ message }}</span>
    </span>
</template>
