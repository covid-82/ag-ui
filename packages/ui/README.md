# @covid-82/ag-ui

Accessible, token-driven React UI components (`Alert`, `Badge`, `Button`, `Card`, `CodeBlock`, `Dialog`, `SkipLink`, `Tabs`, `VisuallyHidden`, `useEscapeKey`, `cn`).

## Install

Published on GitHub Packages. Configure `.npmrc`:

```ini
@covid-82:registry=https://npm.pkg.github.com
```

Then install:

```bash
npm install @covid-82/ag-ui
```

## Usage

```tsx
import "@covid-82/ag-ui/tokens.css";
import { Button } from "@covid-82/ag-ui";

export function App() {
  return <Button variant="accent">Save changes</Button>;
}
```

Docs and live previews: https://agui.adgzmn.biz.id
