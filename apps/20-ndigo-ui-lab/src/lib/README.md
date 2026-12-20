# nd-lib

> The copy-in foundation shared by every `<nd-*>` element.

The `lib` registry item installs three source files. They are copied into the
application (usually `src/lib/`), not imported from a package, so each element
owns its whole implementation.

| File                   | Exports                                                                    |
| :--------------------- | :------------------------------------------------------------------------- |
| `base-element.ts`      | `NdElement`, `defineElement`                                               |
| `zag-element.ts`       | `createZagElement`, `ZagElementOptions`, `ZagElementController`            |
| `structure-element.ts` | `ensureOverlayStructure`, `ensureRootElement`, `ownPart`, `ownContentPart` |

## `NdElement`

The light-DOM base class. It standardises the lifecycle hooks `onConnect` /
`onDisconnect` and the `nd-` event contract: `emit('open-change', detail)`
dispatches a bubbling, composed `nd-open-change` event.

Elements stay in the light DOM on purpose: registry items must work in Astro,
EJS, and Ndigo islands without a shadow-root build step.

```ts
import { defineElement, NdElement } from './base-element';

class NdExample extends NdElement {
    protected onConnect(): void {
        this.emit('ready');
    }
}

defineElement('nd-example', NdExample);
```

## `createZagElement`

Adapts a Zag.js machine to the element lifecycle. Components pass the machine,
a connect function, a props factory, and a renderer; the controller exposes
`start`, `stop`, `updateProps`, `send`, and the latest `api`.

```ts
const controller = createZagElement({
    machine: dialogMachine,
    connect: (service) => connectDialog(service, normalizeProps),
    props: () => ({ open: this.hasAttribute('open') }),
    render: (api) => spreadProps(this.content, api.getContentProps()),
});
```

## Structure helpers

`ownPart` and `ownContentPart` scope a part lookup to the host's own children
(and one level into its own positioner), so a nested component's `[data-part]`
elements are never mistaken for the parent's. `ensureOverlayStructure` and
`ensureRootElement` create missing wrappers while preserving authored nodes.

## Conventions

- Elements are defined once with `defineElement`; it is safe to import the same
  module in several entry points.
- Emit events through `NdElement.emit` so consumers can rely on the `nd-`
  namespace and bubbling/composed semantics.
- Keep the files dependency-free apart from `@zag-js/core` and `@zag-js/vanilla`.
