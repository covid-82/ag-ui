# Changelog

## 1.0.0

- Initial public monorepo structure (`packages/ui` + `apps/web`).
- Added `@covid-82/ag-ui` with ESM/CJS/type exports and standalone `tokens.css`.
- Contrast-paired tokens (`--accent-contrast`, `--danger-contrast`) for light and dark themes.
- Fixed `aria-hidden` backdrop nesting and added `useEscapeKey` across mobile overlays.
- Switched showcase site to clean History API URLs, eager `ShowcasePage` loading, preconnected fonts, `robots.txt`, `llms.txt`, and post-build SEO prerendering (`sitemap.xml` + per-route HTML).
- Added CI (Biome, typecheck, Vitest + vitest-axe, build) and Changesets release workflow.
