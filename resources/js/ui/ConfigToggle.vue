<script setup>
import { inject } from 'vue';

/**
 * Case à cocher de réglage avec libellé et aide optionnelle (slot `hint`).
 * Grisée quand `disabled`.
 */
const model = defineModel({ type: Boolean, default: false });

defineProps({
    disabled: { type: Boolean, default: false },
});

const compact = inject('configCompact', false);
</script>

<template>
    <label class="flex gap-2 cursor-pointer" :class="[
        $slots.hint ? 'items-start' : 'items-center',
        compact ? 'text-xs' : 'text-sm',
        disabled ? 'text-ink-faint' : 'text-ink',
    ]">
        <input type="checkbox" v-model="model" :disabled="disabled"
               class="rounded border-line-strong text-accent-500 focus:ring-accent-400 disabled:opacity-40"
               :class="{ 'mt-0.5': $slots.hint }" />
        <span>
            <slot />
            <span v-if="$slots.hint" class="block text-ink-faint" :class="compact ? 'text-2xs' : 'text-xs'"><slot name="hint" /></span>
        </span>
    </label>
</template>
