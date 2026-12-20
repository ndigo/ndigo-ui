#!/usr/bin/env node
/**
 * Writes the registry-item section of `docs/llms.txt`.
 *
 * The rest of the file is the package export index; this section is the only
 * agent-facing catalogue of the copy-in items, so an agent that reads just the
 * installed `docs/llms.txt` can discover every item and what it provides.
 *
 * Usage:
 *   node packages/ndigo-ui/scripts/build-llms.mjs          # write the section
 *   node packages/ndigo-ui/scripts/build-llms.mjs --check  # verify without writing
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REGISTRY = join(ROOT, 'registry.json');
const LLMS = join(ROOT, 'docs', 'llms.txt');
const START = '<!-- registry:items:start -->';
const END = '<!-- registry:items:end -->';
const CHECK = process.argv.includes('--check');

/** One-word role of an item, derived from its registry type and files. */
function kindOf(item) {
    if (item.type === 'registry:theme') return 'theme';
    if (item.type === 'registry:lib') return 'foundation';
    if (item.type === 'registry:block') return 'block';
    return (item.files ?? []).some((file) => file.path.endsWith('.ts')) ? 'element' : 'CSS-only';
}

/** Renders the marked registry section for every item, in registry order. */
function renderSection(items) {
    const lines = [
        START,
        '## Registry items',
        '',
        'Every item in `registry.json`: `element` ships a custom element, `CSS-only` styles native markup,',
        '`block` is a composed page section, `theme` is the token/base stylesheets, and `foundation` is the',
        'copy-in base library. Install one with `ndigo ui add <item>`.',
        '',
    ];
    for (const item of items) {
        lines.push(`- \`${item.name}\` (${kindOf(item)}) — **${item.title}**: ${item.description}`);
    }
    lines.push(END);
    return lines.join('\n');
}

/** Replaces the marked section, appending it when the file has none yet. */
function applySection(text, section) {
    const start = text.indexOf(START);
    const end = text.indexOf(END);
    if (start === -1 || end === -1 || end < start) return `${text.trimEnd()}\n\n${section}\n`;
    return `${text.slice(0, start)}${section}${text.slice(end + END.length)}`;
}

if (!existsSync(REGISTRY)) {
    console.error(`Registry not found at ${REGISTRY}.`);
    process.exit(1);
}
if (!existsSync(LLMS)) {
    console.error(`Index not found at ${LLMS}.`);
    process.exit(1);
}

const registry = JSON.parse(readFileSync(REGISTRY, 'utf8'));
const items = registry.items ?? [];
const current = readFileSync(LLMS, 'utf8');
const next = applySection(current, renderSection(items));

if (CHECK) {
    if (next !== current) {
        console.error('✗ docs/llms.txt registry section is stale; run `pnpm doc:llms`');
        process.exit(1);
    }
    console.log('llms.txt registry section current');
} else {
    writeFileSync(LLMS, next, 'utf8');
    console.log(`wrote ${items.length} registry items -> docs/llms.txt`);
}
