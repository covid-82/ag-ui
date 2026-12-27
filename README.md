# AG UI

Accessible React UI components and CSS tokens, built for projects that want predictable styling and working keyboard behavior out of the box.

- Live showcase: https://agui.adgzmn.biz.id
- Sibling library (Retro Web 2.0): https://github.com/covid-82/ag-ui-retro
- Package: `@covid-82/ag-ui` (`v1.0.0`, GitHub Packages)
- License: MIT

> Not related to the Agent-User Interaction Protocol (`@ag-ui/core`).

![AG UI showcase preview](docs/screenshots/preview.gif)

| Light mode | Dark mode | Component page |
| --- | --- | --- |
| ![AG UI light mode showcase](docs/screenshots/home.png) | ![AG UI dark mode showcase](docs/screenshots/home-dark.png) | ![AG UI Button component page](docs/screenshots/components.png) |

## Why this exists

Most starter UI kits either ship giant abstractions you end up fighting, or look fine in light mode and break contrast the moment you toggle dark mode.

This repo keeps things small:
- Contrast-paired CSS tokens (`--accent` / `--accent-contrast`, `--danger` / `--danger-contrast`) tested in both light and dark themes.
- Plain React components with `type="button"` defaults, `Escape` handling on overlays, and proper ARIA semantics.
- A static showcase site that splits chunks per route and prerenders metadata for every component URL.

## Install

Published on GitHub Packages. Add the `@covid-82` scope registry to your `.npmrc`, then install:

```ini
# .npmrc
@covid-82:registry=https://npm.pkg.github.com
```

```bash
npm install @covid-82/ag-ui
```

You can also download the `.tgz` tarball directly from [GitHub Releases](https://github.com/covid-82/ag-ui/releases).

## Quick start

Import the token stylesheet once at your app entry, then import the components you need:

```tsx
import "@covid-82/ag-ui/tokens.css";
import { Alert, Button, Card, CardContent, Dialog, SkipLink, Tabs } from "@covid-82/ag-ui";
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
packages/ui   Published npm library (@covid-82/ag-ui) built with tsup
apps/web      Showcase and docs site deployed to Vercel
```

Current status:
- `packages/ui` exports accessible primitives, layout blocks (`Header`, `Hero`, `Footer`, `Sidebar`, `SectionHeader`), forms (`Input`, `Textarea`, `Select`, `FormField`, `Checkbox`, `Radio`, `Switch`, `SearchInput`), data display (`Table`, `Pagination`, `EmptyState`, `Skeleton`, `Avatar`, `StatCard`), and overlays (`Drawer`, `Toast`, `Tooltip`, `DropdownMenu`, `Accordion`, `BottomNav`, `Breadcrumb`).
- `apps/web` catalogs 65 interactive component previews across blocks, forms, navigation, data display, feedback, layout, and accessibility utilities.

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

Pushing a version tag (`v*`) triggers `.github/workflows/release.yml`, which runs `typecheck`, `test`, and `build:ui`, publishes `@covid-82/ag-ui` to GitHub Packages, and creates a GitHub Release with the `.tgz` tarball attached.

```bash
git tag -a v1.0.1 -m "v1.0.1"
git push origin v1.0.1
```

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
