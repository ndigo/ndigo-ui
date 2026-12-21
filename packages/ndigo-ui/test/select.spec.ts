/**
 * `<nd-select>` conformance: the hidden native select stays in sync with the
 * authored items, including items added, removed, or re-labelled after connect.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { flush, mountElement } from './_fixtures.js';
import { NdSelect } from '../registry/ui/select/nd-select';

const item = (value: string, label: string): string => `
    <div data-part="item" data-value="${value}">
        <span data-part="item-text">${label}</span>
        <span data-part="item-indicator">✓</span>
    </div>
`;

/** The values of the hidden native select's real options (the placeholder is hidden). */
function optionValues(select: NdSelect): string[] {
    return [...select.querySelectorAll<HTMLOptionElement>('[data-part="hidden-select"] option')]
        .filter((option) => !option.hidden)
        .map((option) => option.value);
}

afterEach(() => {
    document.body.innerHTML = '';
});

describe('<nd-select>', () => {
    it('syncs the hidden native select with the authored items', async () => {
        const select = mountElement<NdSelect>(
            'nd-select',
            `<div data-part="content">${item('apple', 'Apple')}${item('banana', 'Banana')}</div>`,
        );
        await flush();

        expect(select).toBeInstanceOf(NdSelect);
        expect(optionValues(select)).toEqual(['apple', 'banana']);
    });

    it('rebuilds the collection when items are added or removed after connect', async () => {
        const select = mountElement<NdSelect>('nd-select', `<div data-part="content">${item('apple', 'Apple')}</div>`);
        await flush();
        const content = select.querySelector<HTMLElement>('[data-part="content"]');
        expect(content).not.toBeNull();

        content?.insertAdjacentHTML('beforeend', item('cherry', 'Cherry'));
        await flush();
        expect(optionValues(select)).toEqual(['apple', 'cherry']);

        content?.querySelector('[data-value="apple"]')?.remove();
        await flush();
        expect(optionValues(select)).toEqual(['cherry']);
    });

    it('rebuilds a re-labelled item and refreshes in-place attribute changes', async () => {
        const select = mountElement<NdSelect>('nd-select', `<div data-part="content">${item('apple', 'Apple')}</div>`);
        await flush();
        const first = select.querySelector<HTMLElement>('[data-part="item"]');
        expect(first).not.toBeNull();

        const label = first?.querySelector<HTMLElement>('[data-part="item-text"]');
        if (label) label.textContent = 'Apricot';
        await flush();
        expect(
            [...select.querySelectorAll<HTMLOptionElement>('[data-part="hidden-select"] option')].find(
                (option) => option.value === 'apple',
            )?.textContent,
        ).toBe('Apricot');

        first?.setAttribute('data-value', 'apricot');
        select.refresh();
        await flush();
        expect(optionValues(select)).toEqual(['apricot']);
    });
});
