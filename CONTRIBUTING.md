# Contributing

Thanks for taking the time to contribute.

## Setup

```bash
npm install
npm run dev
```

## Before opening a PR

Run these checks locally so CI passes on the first try:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

If your change affects `packages/ui`, add a changeset:

```bash
npm run changeset
```

## Guidelines

- Keep UI strings and docs in English.
- Use CSS tokens (`--accent`, `--accent-contrast`, `--danger`, `--danger-contrast`) instead of hardcoded colors.
- Never place `aria-hidden="true"` on a container that wraps interactive elements.
- Default `<button>` elements to `type="button"`.
