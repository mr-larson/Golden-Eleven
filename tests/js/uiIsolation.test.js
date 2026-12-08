import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Règle du package @golden-eleven/ui : aucun import ne sort de packages/ui/src (hors « vue »),
// sinon le kit ne pourrait plus être extrait dans son propre dépôt.
const SRC = fileURLToPath(new URL('../../packages/ui/src', import.meta.url));
const IMPORT = /(?:import\s[^'"]*?from\s*|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g;

describe('packages/ui est isolé du jeu', () => {
    const files = readdirSync(SRC).filter((f) => /\.(vue|js)$/.test(f));

    it('contient des fichiers', () => expect(files.length).toBeGreaterThan(20));

    for (const file of files) {
        it(`${file} n'importe que vue ou des fichiers du kit`, () => {
            const source = readFileSync(join(SRC, file), 'utf8');
            const bad = [...source.matchAll(IMPORT)]
                .map((m) => m[1])
                .filter((spec) => spec !== 'vue' && !spec.startsWith('./') && !spec.startsWith('@ui/'));
            expect(bad).toEqual([]);
        });
    }
});
