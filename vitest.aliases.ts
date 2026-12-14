/**
 * Shared Vitest resolve-alias table for the ndigo-ui workspace.
 *
 * Registry copy-in sources use the shadcn `@/` import prefix, and the lab and
 * storybook import the canonical registry tree directly; both resolve here so
 * tests exercise sources rather than built `lib/` output.
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '.');

/** Ordered alias table consumed by the root and app Vitest configs. */
export const ndigoAliases: { find: RegExp | string; replacement: string }[] = [
    // Registry copy-in sources import through `@/lib`; the CLI rewrites it to
    // the consumer's aliases, and tests resolve it to the registry base tree.
    { find: '@/lib', replacement: resolve(repoRoot, 'packages/ndigo-ui/registry/base') },

    // Block controllers are imported from the canonical registry sources by
    // the Storybook app.
    { find: /^@registry\//, replacement: resolve(repoRoot, 'packages/ndigo-ui/registry') },

    { find: /^@ndigo\/ui$/, replacement: resolve(repoRoot, 'packages/ndigo-ui/src') },
    { find: /^@ndigo\/ui-web$/, replacement: resolve(repoRoot, 'packages/ndigo-ui-web/src') },
];
