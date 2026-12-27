import type { ComponentDefinition } from "./types";

export const utilityComponents: ComponentDefinition[] = [
  {
    id: "tree-view",
    name: "Tree View",
    category: "Navigation",
    description:
      "Hierarchical navigation for file folders, product categories, or org charts.",
    status: "Beta",
    version: "1.0.0",
    importName: "TreeView",
    code: `// Copy-paste pattern
import { TreeView } from "@/components/ui/tree-view";

export function Example() {
  return (
    <TreeView
      items={[
        { id: "src", label: "src", children: [{ id: "app", label: "App.tsx" }] },
        { id: "pkg", label: "package.json" },
      ]}
      defaultExpanded={["src"]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "TreeNode[]",
        defaultValue: "[]",
        description: "Nested tree node data structure.",
      },
      {
        name: "defaultExpanded",
        type: "string[]",
        defaultValue: "[]",
        description: "Node IDs expanded on initial render.",
      },
      {
        name: "selectable",
        type: "boolean",
        defaultValue: "true",
        description: "Enables checkbox selection per node.",
      },
    ],
    keywords: ["tree", "folder", "hierarchy", "file explorer", "navigation"],
  },
  {
    id: "diff-viewer",
    name: "Diff Viewer",
    category: "Data display",
    description:
      "Displays code or config changes in side-by-side or unified views.",
    status: "Beta",
    version: "1.0.0",
    importName: "DiffViewer",
    code: `// Copy-paste pattern
import { DiffViewer } from "@/components/ui/diff-viewer";

export function Example() {
  return (
    <DiffViewer
      filename="tokens.css"
      oldValue="accent: #2563eb;"
      newValue="accent: #1d4ed8;"
    />
  );
}`,
    props: [
      {
        name: "filename",
        type: "string",
        defaultValue: "—",
        description: "Filename shown in the diff header.",
      },
      {
        name: "oldValue",
        type: "string",
        defaultValue: '""',
        description: "Original text before changes.",
      },
      {
        name: "newValue",
        type: "string",
        defaultValue: '""',
        description: "Updated text after changes.",
      },
    ],
    keywords: ["diff", "code", "changes", "git", "comparison"],
  },
  {
    id: "kbd",
    name: "Kbd",
    category: "Utilities",
    description:
      "Semantic keyboard key badge for documenting shortcuts.",
    status: "Stable",
    version: "1.0.0",
    importName: "Kbd",
    code: `// Copy-paste pattern
import { Kbd } from "@/components/ui/kbd";

export function Example() {
  return (
    <div className="flex items-center gap-1">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}`,
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Key label to render.",
      },
    ],
    keywords: ["kbd", "keyboard", "shortcut", "hotkey", "key"],
  },
  {
    id: "visually-hidden",
    name: "Visually Hidden",
    category: "Utilities",
    description:
      "Hides content visually while keeping it accessible to screen readers.",
    status: "Stable",
    version: "1.0.0",
    importName: "VisuallyHidden",
    code: `import { VisuallyHidden } from "@covid-82/ag-ui";
import { Trash2 } from "lucide-react";

export function Example() {
  return (
    <button type="button">
      <Trash2 size={16} aria-hidden="true" />
      <VisuallyHidden>Delete item</VisuallyHidden>
    </button>
  );
}`,
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Screen-reader-only text content.",
      },
    ],
    keywords: ["sr-only", "screen reader", "a11y", "accessibility", "hidden"],
  },
  {
    id: "skip-link",
    name: "Skip Link",
    category: "Utilities",
    description:
      "Jump link to the main landmark that appears on initial Tab focus.",
    status: "Stable",
    version: "1.0.0",
    importName: "SkipLink",
    code: `import { SkipLink } from "@covid-82/ag-ui";

export function Example() {
  return <SkipLink targetId="main-content" />;
}`,
    props: [
      {
        name: "targetId",
        type: "string",
        defaultValue: '"main-content"',
        description: "Target landmark element ID.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: '"Skip to main content"',
        description: "Link text shown when focused.",
      },
    ],
    keywords: ["skip", "a11y", "keyboard", "navigation", "landmark"],
  },
  {
    id: "header",
    name: "Header",
    category: "Blocks",
    description:
      "Sticky navigation bar with brand slot, desktop links, action area, and Escape-dismissible mobile menu.",
    status: "Stable",
    version: "1.1.0",
    importName: "Header",
    code: `import { Button, Header } from "@covid-82/ag-ui";

export function Example() {
  return (
    <Header
      brand={<span className="font-bold">AG UI</span>}
      items={[{ label: "Home", active: true }, { label: "Docs" }]}
      actions={<Button size="sm">Sign in</Button>}
    />
  );
}`,
    props: [
      { name: "brand", type: "ReactNode", defaultValue: "—", description: "Brand logo or title on the left." },
      { name: "items", type: "NavItem[]", defaultValue: "[]", description: "Navigation links or buttons." },
      { name: "actions", type: "ReactNode", defaultValue: "—", description: "Optional actions on the right." },
    ],
    keywords: ["header", "navbar", "navigation", "mobile menu", "block"],
  },
  {
    id: "hero",
    name: "Hero",
    category: "Blocks",
    description:
      "Landing hero section with Golden Ratio split for headline, description, CTAs, and optional media slot.",
    status: "Stable",
    version: "1.1.0",
    importName: "Hero",
    code: `import { Button, Hero } from "@covid-82/ag-ui";

export function Example() {
  return (
    <Hero
      eyebrow="UI Library"
      title="Predictable React components"
      description="Contrast-paired tokens and keyboard behavior out of the box."
      actions={<Button variant="accent">Browse components</Button>}
    />
  );
}`,
    props: [
      { name: "eyebrow", type: "ReactNode", defaultValue: "—", description: "Optional short label above the title." },
      { name: "title", type: "ReactNode", defaultValue: "—", description: "Main H1 headline." },
      { name: "description", type: "ReactNode", defaultValue: "—", description: "Supporting lead text." },
      { name: "actions", type: "ReactNode", defaultValue: "—", description: "Primary and secondary CTA buttons." },
      { name: "media", type: "ReactNode", defaultValue: "—", description: "Optional right-column media preview." },
    ],
    keywords: ["hero", "landing", "above the fold", "cta", "block"],
  },
  {
    id: "footer",
    name: "Footer",
    category: "Blocks",
    description:
      "Responsive multi-column footer with brand summary, link groups, and copyright row.",
    status: "Stable",
    version: "1.1.0",
    importName: "Footer",
    code: `import { Footer } from "@covid-82/ag-ui";

export function Example() {
  return (
    <Footer
      brand="AG UI"
      description="Accessible React UI primitives."
      columns={[{ heading: "Links", links: [{ label: "Docs", href: "#docs" }] }]}
      copyright="© 2026 AG UI"
    />
  );
}`,
    props: [
      { name: "brand", type: "ReactNode", defaultValue: "—", description: "Brand heading in the intro column." },
      { name: "columns", type: "FooterColumn[]", defaultValue: "[]", description: "Grouped footer link columns." },
      { name: "copyright", type: "ReactNode", defaultValue: "—", description: "Bottom copyright text." },
    ],
    keywords: ["footer", "links", "copyright", "block", "layout"],
  },
  {
    id: "section-header",
    name: "Section Header",
    category: "Blocks",
    description:
      "Reusable section heading with optional description and right-aligned action control.",
    status: "Stable",
    version: "1.1.0",
    importName: "SectionHeader",
    code: `import { Button, SectionHeader } from "@covid-82/ag-ui";

export function Example() {
  return (
    <SectionHeader
      title="Recent releases"
      description="Latest updates shipped this month."
      action={<Button size="sm" variant="outline">View all</Button>}
    />
  );
}`,
    props: [
      { name: "title", type: "ReactNode", defaultValue: "—", description: "Section H2 title." },
      { name: "description", type: "ReactNode", defaultValue: "—", description: "Optional short subtitle." },
      { name: "action", type: "ReactNode", defaultValue: "—", description: "Optional right-aligned button or link." },
    ],
    keywords: ["section", "header", "heading", "title", "block"],
  },
];
