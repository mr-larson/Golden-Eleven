<script setup>
/**
 * Zone qui défile à l'intérieur d'un conteneur à hauteur contrainte, pour que la page, elle, ne défile pas.
 * Le parent doit être un flex colonne (ou une grille) avec une hauteur bornée : `min-h-0` est ce qui
 * autorise la zone à se rétrécir sous la taille de son contenu.
 *
 * - `padding` : none | sm | md (4, 4/6 sur écran large) ;
 * - `as`      : balise (div par défaut, ul pour une liste…).
 */
defineProps({
    padding: { type: String, default: 'none' },
    as: { type: String, default: 'div' },
});

const PADDINGS = { none: '', sm: 'p-3', md: 'p-4 md:p-6' };
</script>

<template>
    <component :is="as" class="min-h-0 flex-1 overflow-y-auto" :class="PADDINGS[padding] ?? ''">
        <slot />
    </component>
</template>
