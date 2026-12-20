# nd-theme

> Brand tokens plus the opt-in base layer: the visual contract every other registry item reads.

The theme item ships two stylesheets:

- `ndigo-tokens.css` (installed as `styles/ndigo-tokens.css`) declares every
  `--nd-*` custom property: brand palette, semantic colours, spacing, radius,
  typography, motion, focus ring, and stacking.
- `base.css` (installed as `styles/ndigo-base.css`) is the opt-in layer that
  applies those tokens to native elements (`html`, `body`, headings, links,
  code, focus-visible outlines) without styling application chrome.

## Usage

Import the tokens first, then the base layer:

```css
@import './ndigo-tokens.css';
@import './ndigo-base.css';
```

Read tokens directly instead of hard-coding values:

```css
.card {
    padding: var(--nd-space-4);
    color: var(--nd-color-text);
    background: var(--nd-color-surface);
    border: 1px solid var(--nd-color-border);
    border-radius: var(--nd-radius-md);
}
```

## Themes

Dark is the default. Select another palette with `data-theme` on the root
element: `ndigo-light`, `solarized-dark`, `solarized-light`,
`high-contrast-dark`, `high-contrast-light`. The legacy `dark` and `light`
values alias the Ndigo themes. When `data-theme` is unset the page follows the
operating system's colour scheme.

Every theme overrides only the semantic colour tokens; spacing, radius,
typography, motion, and stacking tokens stay shared. A custom theme can
override a handful of tokens and inherit the rest with `createTheme` and
`applyTheme` from `@ndigo/ui`.

## Accessibility

The token set is contrast-tested per theme. Keep text and interactive surfaces
on the semantic tokens (`--nd-color-text`, `--nd-color-accent-strong`,
`--nd-color-focus-ring`) rather than palette steps so a theme switch keeps the
contrast guarantees. Do not remove the `:focus-visible` outline in the base
layer; restyle it through `--nd-focus-ring-*`.
