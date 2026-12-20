/**
 * llms.txt catalogue guard: the installed agent index must let an agent
 * discover every registry item without a source checkout.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { packageRoot } from './_package-root.js';

interface RegistryFile {
    readonly path: string;
}

interface RegistryItem {
    readonly name: string;
    readonly title: string;
    readonly description: string;
    readonly type: string;
    readonly files?: readonly RegistryFile[];
}

const PACKAGE_ROOT = packageRoot('registry');
const REGISTRY = JSON.parse(readFileSync(join(PACKAGE_ROOT, 'registry.json'), 'utf8')) as {
    items: RegistryItem[];
};
const LLMS = readFileSync(join(PACKAGE_ROOT, 'docs', 'llms.txt'), 'utf8');
const START = '<!-- registry:items:start -->';
const END = '<!-- registry:items:end -->';
const SECTION = LLMS.slice(LLMS.indexOf(START), LLMS.indexOf(END));

function lineFor(name: string): string | undefined {
    return SECTION.split('\n').find((line) => line.startsWith(`- \`${name}\``));
}

describe('docs/llms.txt registry catalogue', () => {
    it('lists the registry items in a marked section', () => {
        expect(LLMS).toContain(START);
        expect(LLMS).toContain(END);
        const listed = [...SECTION.matchAll(/^- `([^`]+)`/gmu)].map((match) => match[1]);
        expect(listed).toEqual(REGISTRY.items.map((item) => item.name));
    });

    for (const item of REGISTRY.items) {
        it(`describes ${item.name}`, () => {
            const line = lineFor(item.name);
            expect(line).toBeDefined();
            expect(line).toContain(item.title);
            expect(line).toContain(item.description);
            const cssOnly =
                item.type === 'registry:ui' && !(item.files ?? []).some((file) => file.path.endsWith('.ts'));
            if (cssOnly) expect(line).toContain('(CSS-only)');
        });
    }
});
