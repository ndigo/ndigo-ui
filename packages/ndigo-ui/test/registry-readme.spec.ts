/**
 * Registry README guard: every shipped item must declare its README beside the
 * first file so the installer records it and `ndigo ui view <item>` can describe
 * the markup contract from an installed copy, without a source checkout.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { packageRoot } from './_package-root.js';

interface RegistryFile {
    readonly path: string;
    readonly target?: string;
}

interface RegistryItem {
    readonly name: string;
    readonly files?: readonly RegistryFile[];
}

interface Registry {
    readonly include?: readonly string[];
    readonly items?: readonly RegistryItem[];
}

interface LoadedItem extends RegistryItem {
    /** Directory of the registry chunk that declared the item. */
    readonly base: string;
}

const PACKAGE_ROOT = packageRoot('registry');
const REPO_ROOT = resolve(PACKAGE_ROOT, '..', '..');

function loadRegistry(path: string): LoadedItem[] {
    const parsed = JSON.parse(readFileSync(path, 'utf8')) as Registry;
    const base = dirname(path);
    const items = (parsed.items ?? []).map((item) => ({ ...item, base }));
    const included = (parsed.include ?? []).flatMap((include) => loadRegistry(resolve(base, include)));
    return [...items, ...included];
}

const ITEMS = loadRegistry(join(REPO_ROOT, 'registry.json'));

describe('registry READMEs', () => {
    it('covers every item', () => {
        expect(ITEMS.length).toBeGreaterThan(0);
    });

    for (const item of ITEMS) {
        it(`ships a README for ${item.name}`, () => {
            const first = item.files?.[0];
            expect(first?.target, `${item.name} first file target`).toBeDefined();
            const readme = (item.files ?? []).find((file) => file.path.endsWith('README.md'));
            expect(readme, `${item.name} declares a README`).toBeDefined();
            if (!readme) throw new Error(`${item.name} has no README`);
            expect(readme.path).toBe(join(dirname(first?.path ?? ''), 'README.md').replaceAll('\\', '/'));
            expect(readme.target).toBe(join(dirname(first?.target ?? ''), 'README.md').replaceAll('\\', '/'));
            expect(existsSync(join(item.base, readme.path)), `${readme.path} exists`).toBe(true);
        });
    }
});
