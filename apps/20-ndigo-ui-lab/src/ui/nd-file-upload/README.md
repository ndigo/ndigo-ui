# nd-file-upload

> Dropzone and accepted-file list built on the Zag.js file-upload machine.

`<nd-file-upload>` opens the browser picker from the dropzone or trigger button,
accepts drops, validates files, and lists them with remove and clear actions.
The hidden file input carries the form data.

## Markup

```html
<nd-file-upload name="attachments" accept="image/*,.pdf" max-files="3">
    <label data-part="label">Attachments</label>
    <div data-part="dropzone">Drop files here or use the button below.</div>
    <button data-part="trigger" type="button">Choose files</button>
    <button data-part="clear-trigger" type="button">Clear</button>
</nd-file-upload>
```

The element is the machine root and creates the hidden file input and the
`item-group` list. The dropzone is the clickable/drop surface; keep the trigger
separate so the dropzone does not nest a button inside its `role="button"`.

Authored `id` attributes on the host, label, dropzone, trigger, and hidden
input are preserved and used in the ARIA wiring, so `getElementById()` keeps
working after connect.

## Attributes

| Attribute       | Type      | Description                           |
| :-------------- | :-------- | :------------------------------------ |
| `name`          | `string`  | Form field name for the file input    |
| `accept`        | `string`  | Comma-separated MIME types/extensions |
| `max-files`     | `number`  | Maximum number of files (default `1`) |
| `max-file-size` | `number`  | Maximum size per file in bytes        |
| `min-file-size` | `number`  | Minimum size per file in bytes        |
| `disabled`      | `boolean` | Disable the control                   |
| `readonly`      | `boolean` | Keep the value but block changes      |
| `required`      | `boolean` | Mark the file input required          |
| `invalid`       | `boolean` | Mark the control invalid              |

`max-files` above `1` sets `multiple` on the input.

## Events

- `nd-file-change` — `detail: { acceptedFiles: File[], rejectedFiles: { file, errors }[] }`.
  `data-value` lists accepted file names joined with `", "`, and `data-count`
  holds the accepted count.
- `nd-file-reject` — `detail: { files: { file, errors }[] }`, emitted when the
  machine rejects files.

## Methods and properties

- `openFilePicker()` — open the browser picker.
- `clear()` — remove every accepted file.
- `files` _(getter)_ — `readonly File[]`, the accepted files in selection
  order. It is the authoritative list: it includes dropped files and reflects
  removals, while the hidden input only carries files chosen through the
  picker.

## Form submission

The hidden input is named by `name`, so a surrounding native `<form>` submits
picker-selected files without any script. Dropped files never reach that input,
and removing a file in the list does not remove it from the input's `FileList`,
so for a complete payload read `files` and build the `FormData` yourself:

```html
<form id="upload-form">
    <nd-file-upload name="attachments" accept="image/*,.pdf" max-files="3">…</nd-file-upload>
    <button type="submit">Upload</button>
</form>
```

```ts
const form = document.querySelector('#upload-form');
const upload = form.querySelector('nd-file-upload');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    data.delete('attachments'); // the hidden input is a stale subset
    for (const file of upload.files) data.append('attachments', file, file.name);
    await fetch('/upload', { method: 'POST', body: data });
});
```

## Accessibility

The dropzone is a labelled `role="button"` and responds to Enter/Space; the
trigger is a native button. The hidden file input is taken out of the tab order
and the accessibility tree because the dropzone/trigger provide the interface.
Each item's remove button is labelled per file. Rejected files are announced
through a `role="alert"` `[data-part="error"]` region (rendered only while the
current state has rejections) in addition to the events.

## Styling

Import `nd-file-upload.css` after the tokens. The dropzone is a dashed surface
that switches to the accent tokens on hover, focus, and drag; items are compact
surface rows with a muted size label.
