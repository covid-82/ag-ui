# AG UI

Accessible React UI components and CSS tokens, built for projects that want predictable styling and working keyboard behavior out of the box.

- Live showcase: https://agui.adgzmn.biz.id
- npm package: `@adgzmn/ag-ui`
- License: MIT

> Not related to the Agent-User Interaction Protocol (`@ag-ui/core`).

## Why this exists

Most starter UI kits either ship giant abstractions you end up fighting, or look fine in light mode and break contrast the moment you toggle dark mode.

This repo keeps things small:
- Contrast-paired CSS tokens (`--accent` / `--accent-contrast`, `--danger` / `--danger-contrast`) tested in both light and dark themes.
- Plain React components with `type="button"` defaults, `Escape` handling on overlays, and proper ARIA semantics.
- A static showcase site that splits chunks per route and prerenders metadata for every component URL.

## Install

```bash
pnpm add @adgzmn/ag-ui
```

Or with npm:

```bash
npm install @adgzmn/ag-ui
```

## Quick start

Import the token stylesheet once at your app entry, then import the components you need:

```tsx
import "@adgzmn/ag-ui/tokens.css";
import { Alert, Button, Card, CardContent, Dialog, SkipLink, Tabs } from "@adgzmn/ag-ui";
import { useState } from "react";

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <SkipLink targetId="main" />
      <main id="main">
        <Card>
          <CardContent className="space-y-4">
            <Alert tone="info" title="Heads up">
              Dark mode flips foreground contrast tokens automatically.
            </Alert>
            <Button variant="accent" onClick={() => setOpen(true)}>
              Open dialog
            </Button>
          </CardContent>
        </Card>
        <Dialog open={open} onClose={() => setOpen(false)} title="Confirm action">
          <Button variant="danger" onClick={() => setOpen(false)}>
            Delete
          </Button>
        </Dialog>
      </main>
    </>
  );
}
```

Switch accent themes by setting `data-accent` on `<html>` (`blue`, `violet`, `emerald`, `rose`, or `orange`), and toggle dark mode with the `.dark` class.

## What's in the repo

```text
packages/ui   Published npm library (@adgzmn/ag-ui) built with tsup
apps/web      Showcase and docs site deployed to Vercel
```

Current status:
- `packages/ui` exports the core accessible primitives (`Alert`, `Badge`, `Button`, `ArrowButton`, `CopyButton`, `Card`, `CodeBlock`, `Dialog`, `SkipLink`, `Tabs`, `VisuallyHidden`, `useEscapeKey`, `cn`).
- `apps/web` catalogs 61 interactive component previews across forms, navigation, data display, feedback, layout, and accessibility utilities.

## Local development

Requires Node.js 20+ and npm 10+.

```bash
npm install
npm run dev
```

Useful scripts:

```bash
npm run lint          # Biome lint + format check
npm run typecheck     # TypeScript check across all workspaces
npm test          # Vitest + vitest-axe tests
npm run build         # Build packages/ui, then apps/web + SEO prerender
```

## Releases

Versioning and npm publishing run through [Changesets](https://github.com/changesets/changesets) on GitHub Actions:

1. Run `npm run changeset` in your PR and describe the change.
2. When merged to `main`, the release workflow opens a version PR.
3. Merging that PR publishes `@adgzmn/ag-ui` to npm with provenance.

Required repository secret: `NPM_TOKEN` (automation token with publish access to `@adgzmn`).

## Deploying the showcase on Vercel

- Root directory: `apps/web`
- Build & headers are already configured in `apps/web/vercel.json`.
- Connect custom domain `agui.adgzmn.biz.id` in Vercel project settings.

## Contributing

Bug reports, contrast fixes, and keyboard-navigation improvements are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a PR.

## Security

See [SECURITY.md](./SECURITY.md) for reporting vulnerabilities.

## License

[MIT](./LICENSE) — adgzmn
