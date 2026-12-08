<script setup>
import { Link } from '@inertiajs/vue3';

defineProps({
    href: {
        type: String,
        required: true,
    },
});
</script>

<template>
    <Link
        :href="href"
        class="block w-full px-4 py-2 text-left text-sm leading-5 text-ink hover:bg-surface-sunken focus:outline-none focus:bg-surface-sunken transition duration-150 ease-in-out"
    >
        <slot />
    </Link>
</template>
