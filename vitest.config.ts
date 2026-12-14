import { defineConfig } from 'vitest/config';
import { lowerDecorators } from './scripts/vite-plugin-lower-decorators.mjs';
import { ndigoAliases } from './vitest.aliases';

export default defineConfig({
    // Vite 8's Oxc pipeline passes TC39 decorators through unchanged, so
    // workspace `.ts` sources with `@decorator` must be lowered here.
    plugins: [lowerDecorators()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: [],
        include: ['**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
        exclude: ['**/node_modules/**', '**/dist/**', '**/lib/**', '**/coverage/**', '**/storybook-static/**'],
    },
    resolve: {
        alias: ndigoAliases,
    },
});
