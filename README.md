# Ndigo UI

> **Pre-release.** Ndigo UI is at `0.0.x` and **not ready for consumption**:
> registry items, tokens, and themes may change between commits. Installed
> copy-in source is yours to keep, but review each item before updating.

The owned design system for Ndigo applications: brand tokens, theme layers, and a
shadcn-compatible registry of copy-in components.

There is no runtime component library here. `@ndigo/ui` ships tokens, the typed
token catalog, and theme helpers; applications install component source from the
registry and own it.

## Layout

| Path                         | Package               | Purpose                                                                                          |
| :--------------------------- | :-------------------- | :----------------------------------------------------------------------------------------------- |
| `packages/ndigo-ui`          | `@ndigo/ui`           | Tokens, themes, token catalog, and the component registry                                        |
| `packages/ndigo-ui-web`      | `@ndigo/ui-web`       | Browser theme adapter: apply negotiated themes, persist the choice, keep DOM and context in sync |
| `apps/20-ndigo-ui-lab`       | `@ndigo/ui-lab`       | Browser lab for the full registry                                                                |
| `apps/22-ndigo-ui-storybook` | `@ndigo/ui-storybook` | Storybook catalog for the registry                                                               |

## Getting started

```bash
pnpm install
pnpm build
pnpm test
```

## Common commands

```bash
pnpm build              # build every package
pnpm test               # run the Vitest suite
pnpm lint               # oxlint
pnpm format             # oxfmt
pnpm format:check       # verify formatting
pnpm storybook          # the Storybook catalog
pnpm build:storybook
pnpm storybook:check
pnpm ui:a2ui-map:build  # regenerate the A2UI component map
pnpm ui:a2ui-map:check
pnpm doc:api            # generated API reference per package (not committed)
```

## Framework packages

`@ndigo/ui-web` depends on `@ndigo/context`, `@ndigo/platform-web`, and
`@ndigo/router`. Those framework packages are not published yet, so this
checkout links them from the adjacent `../ndigo` monorepo (`link:` specifiers in
`packages/ndigo-ui-web/package.json`). Switch them to published version ranges
once the framework packages are on the registry.

## License

ISC
