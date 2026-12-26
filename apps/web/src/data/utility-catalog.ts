import type { ComponentDefinition } from "./types";

export const utilityComponents: ComponentDefinition[] = [
  {
    id: "tree-view",
    name: "Tree View",
    category: "Navigation",
    description:
      "Navigasi struktur hierarkis seperti folder file, kategori produk, atau struktur organisasi.",
    status: "Beta",
    version: "1.0.0",
    importName: "TreeView",
    code: `import { TreeView } from "@ag-ui/react";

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
        description: "Struktur data node bersarang.",
      },
      {
        name: "defaultExpanded",
        type: "string[]",
        defaultValue: "[]",
        description: "Daftar ID node yang terbuka sejak awal.",
      },
      {
        name: "selectable",
        type: "boolean",
        defaultValue: "true",
        description: "Mengaktifkan seleksi checkbox per node.",
      },
    ],
    keywords: ["tree", "folder", "hierarchy", "file explorer", "navigation"],
  },
  {
    id: "diff-viewer",
    name: "Diff Viewer",
    category: "Data display",
    description:
      "Menampilkan perubahan baris kode atau konfigurasi secara berdampingan maupun unified.",
    status: "Beta",
    version: "1.0.0",
    importName: "DiffViewer",
    code: `import { DiffViewer } from "@ag-ui/react";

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
        description: "Nama file yang ditampilkan pada header diff.",
      },
      {
        name: "oldValue",
        type: "string",
        defaultValue: '""',
        description: "Teks sebelum perubahan.",
      },
      {
        name: "newValue",
        type: "string",
        defaultValue: '""',
        description: "Teks setelah perubahan.",
      },
    ],
    keywords: ["diff", "code", "changes", "git", "comparison"],
  },
  {
    id: "kbd",
    name: "Kbd",
    category: "Utilities",
    description:
      "Badge tombol keyboard untuk mendokumentasikan pintasan (shortcut) secara semantik.",
    status: "Stable",
    version: "1.0.0",
    importName: "Kbd",
    code: `import { Kbd } from "@ag-ui/react";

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
        description: "Label tombol keyboard yang ditampilkan.",
      },
    ],
    keywords: ["kbd", "keyboard", "shortcut", "hotkey", "key"],
  },
  {
    id: "visually-hidden",
    name: "Visually Hidden",
    category: "Utilities",
    description:
      "Menyembunyikan konten secara visual namun tetap terbaca oleh screen reader (WCAG).",
    status: "Stable",
    version: "1.0.0",
    importName: "VisuallyHidden",
    code: `import { VisuallyHidden } from "@ag-ui/react";
import { Trash2 } from "lucide-react";

export function Example() {
  return (
    <button type="button">
      <Trash2 size={16} aria-hidden="true" />
      <VisuallyHidden>Hapus item</VisuallyHidden>
    </button>
  );
}`,
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Teks aksesibilitas khusus pembaca layar.",
      },
    ],
    keywords: ["sr-only", "screen reader", "a11y", "accessibility", "hidden"],
  },
  {
    id: "skip-link",
    name: "Skip Link",
    category: "Utilities",
    description:
      "Tautan lompat langsung ke konten utama yang muncul saat pengguna menavigasi dengan Tab.",
    status: "Stable",
    version: "1.0.0",
    importName: "SkipLink",
    code: `import { SkipLink } from "@ag-ui/react";

export function Example() {
  return <SkipLink targetId="main-content" />;
}`,
    props: [
      {
        name: "targetId",
        type: "string",
        defaultValue: '"main-content"',
        description: "ID elemen tujuan landmark utama.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: '"Lompat ke konten utama"',
        description: "Teks tautan saat fokus aktif.",
      },
    ],
    keywords: ["skip", "a11y", "keyboard", "navigation", "landmark"],
  },
];
