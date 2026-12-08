<script setup>
import { computed } from 'vue';
import { BUTTON_BASE, buttonSize } from './buttonStyles';

const props = defineProps({
    type: { type: String, default: 'button' },
    size: { type: String, default: 'md' }, // sm | md | lg
});

const classes = computed(() => [
    BUTTON_BASE,
    buttonSize(props.size),
    'border border-line-strong bg-white font-semibold text-ink-soft hover:bg-surface-muted focus-visible:ring-line-strong',
]);
</script>

<template>
    <button :type="type" :class="classes">
        <slot />
    </button>
</template>
