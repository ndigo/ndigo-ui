# AGENTS.md — ndigo-ui

Instructions for agents working in the Ndigo UI design-system project.

## Quick start

```bash
pnpm install
pnpm build
pnpm test
pnpm lint
pnpm format:check
```

## Layout

- `packages/ndigo-ui` — `@ndigo/ui`: tokens, themes, token catalog, and the copy-in registry under `registry/`.
- `packages/ndigo-ui-web` — `@ndigo/ui-web`: browser theme adapter.
- `apps/20-ndigo-ui-lab` — browser lab that installs the whole registry as copy-in source.
- `apps/22-ndigo-ui-storybook` — Storybook catalog.

## Conventions

- **ESM only.** No CommonJS.
- **Formatting:** 4 spaces for TS/JS, 2 for JSON/YAML; single quotes; semicolons; 120 columns; ES5 trailing commas. `pnpm format` is authoritative.
- **TypeScript, strict.** Public APIs use TSDoc.
- **Registry items are source, not a runtime.** `@ndigo/ui` must not grow a render path; components are copied into consumers.
- **Tokens are the contract.** Style through `--nd-*` custom properties; components read tokens, never hard-coded colours.
- **Conformance precedes components.** A registry item ships only when it is axe-clean, keyboard-complete, focus-managed, RTL-safe (logical properties), reduced-motion aware, and declarative-shadow first-paint capable.
- Internal files are underscore-prefixed (`_*.ts`) and never exported from a package entry point.

## Framework dependencies

`@ndigo/ui-web` consumes `@ndigo/context`, `@ndigo/platform-web`, and `@ndigo/router` through local `link:` dependencies on the adjacent `../ndigo` checkout until those packages are published. Do not add another framework package as a dependency of `@ndigo/ui`.

## Verification

Run `pnpm build && pnpm test && pnpm lint && pnpm format:check` before finishing a change. For registry changes also run `pnpm ui:a2ui-map:check` and the Storybook check.
