import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';
import photoCredits from './vite/photoCredits.js';

export default defineConfig({
    resolve: {
        alias: {
            // Kit UI générique (aucune dépendance au jeu) : voir resources/js/ui/README.md.
            '@ui': fileURLToPath(new URL('./resources/js/ui', import.meta.url)),
        },
    },
    plugins: [
        photoCredits(),
        laravel({
            input: 'resources/js/app.js',
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
    ],
});
