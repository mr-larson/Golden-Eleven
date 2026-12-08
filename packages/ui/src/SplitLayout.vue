<script setup>
/**
 * Deux colonnes (liste + détail) : empilées sur mobile, côte à côte et à hauteur d'écran dès `lg`.
 * Sur grand écran la hauteur est `100vh - var(--ui-chrome-h, 11rem)` (navbar + marges) : les deux
 * colonnes ont la même hauteur et leur contenu défile dans des `ScrollPane`, pas la page.
 *
 * Le contenu est fourni par le slot par défaut (deux enfants directs).
 */
</script>

<template>
    <div class="flex flex-col gap-2 lg:h-[calc(100vh-var(--ui-chrome-h,11rem))] lg:min-h-[480px] lg:flex-row">
        <slot />
    </div>
</template>
