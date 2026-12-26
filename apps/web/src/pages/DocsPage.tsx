import { useEffect, useState } from "react";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  ExternalLink,
  FileCode2,
  Layers3,
  Menu,
  Package,
  Palette,
  Rocket,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  Type,
} from "lucide-react";
import { categories, components } from "../data/catalog";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";
import { CodeBlock } from "../components/ui/CodeBlock";
import { Button, CopyButton } from "../components/ui/Button";

const docSections = [
  { id: "introduction", label: "Introduction", icon: BookOpen },
  { id: "installation", label: "Installation", icon: Package },
  { id: "tokens", label: "Design tokens", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
  { id: "accessibility", label: "Accessibility", icon: Accessibility },
];

const installCode = `npm install @ag-ui/react lucide-react`;
const setupCode = `import { AGUIProvider } from "@ag-ui/react";
import "@ag-ui/react/styles.css";

createRoot(document.getElementById("root")!).render(
  <AGUIProvider theme="light">
    <App />
  </AGUIProvider>
);`;
const usageCode = `import { Button, Card } from "@ag-ui/react";
import { ArrowRight } from "lucide-react";

export default function App() {
  return (
    <Card className="max-w-sm">
      <h2>Ready to build?</h2>
      <p>Start with a solid foundation.</p>
      <Button>
        Get started <ArrowRight size={16} />
      </Button>
    </Card>
  );
}`;

interface DocsPageProps {
  navigate: (path: string) => void;
}

export function DocsPage({ navigate }: DocsPageProps) {
  const [activeSection, setActiveSection] = useState("introduction");
  const [mobileNav, setMobileNav] = useState(false);
  useEscapeKey(mobileNav, () => setMobileNav(false));
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: [0, 0.25, 0.5] },
    );
    docSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  function scrollTo(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
    setMobileNav(false);
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-[var(--line)] p-5">
        <div className="flex items-center gap-2 text-[var(--accent)]">
          <BookOpen className="h-4 w-4" />
          <span className="text-xs font-bold">Documentation</span>
        </div>
        <p className="mt-2 text-[10px] leading-relaxed text-[var(--muted)]">
          Panduan lengkap membangun dengan AG UI.
        </p>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <p className="mb-2 px-2 text-xs font-semibold text-[var(--muted)]">
          Getting started
        </p>
        <div className="space-y-0.5">
          {docSections.slice(0, 2).map((section) => {
            const Icon = section.icon;
            return (
              <button type="button"
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition",
                  activeSection === section.id
                    ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {section.label}
              </button>
            );
          })}
        </div>
        <p className="mb-2 mt-6 px-2 text-xs font-semibold text-[var(--muted)]">
          Foundations
        </p>
        <div className="space-y-0.5">
          {docSections.slice(2).map((section) => {
            const Icon = section.icon;
            return (
              <button type="button"
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition",
                  activeSection === section.id
                    ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {section.label}
              </button>
            );
          })}
        </div>
        <p className="mb-2 mt-6 px-2 text-xs font-semibold text-[var(--muted)]">
          Components
        </p>
        <div className="space-y-0.5">
          {components.map((component) => (
            <button type="button"
              key={component.id}
              onClick={() => navigate(`/components/${component.id}`)}
              className="group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-[var(--muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
            >
              <span className="h-1 w-1 rounded-full bg-[var(--line)] group-hover:bg-[var(--accent)]" />
              {component.name}
              <ChevronRight className="ml-auto h-3 w-3 opacity-0 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </nav>
      <div className="m-4 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4">
        <p className="text-[11px] font-bold">AG UI v1.0</p>
        <p className="mt-1 text-[9px] leading-relaxed text-[var(--muted)]">
          Stable release · 24 Jun 2026
        </p>
        <div className="mt-3 flex items-center gap-1.5 text-[9px] font-semibold text-[var(--success)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" /> All
          systems operational
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)_190px]">
      <aside className="sticky top-16 hidden h-[calc(100vh-64px)] border-r border-[var(--line)] lg:block">
        {sidebar}
      </aside>

      {mobileNav && (
        <div className="fixed inset-0 top-16 z-40 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/25"
            onClick={() => setMobileNav(false)}
          />
          <aside className="relative z-10 h-[calc(100vh-64px)] w-[280px] border-r border-[var(--line)] bg-[var(--page)] shadow-2xl">
            {sidebar}
          </aside>
        </div>
      )}

      <main id="main-content" className="min-w-0 px-4 py-8 sm:px-6 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[760px]">
          <button type="button"
            onClick={() => setMobileNav(true)}
            className="mb-7 flex h-9 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold lg:hidden"
          >
            <Menu className="h-4 w-4" /> Documentation menu
          </button>

          <section id="introduction" className="scroll-mt-24">
            <div className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
              <span>Docs</span>
              <ChevronRight className="h-3 w-3" />
              <span>Getting started</span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-5xl">
              Build once. Use everywhere.
            </h1>
            <p className="mt-5 text-base leading-[1.618] text-[var(--muted)]">
              AG UI is a modular, token-driven component library for web and
              mobile products. Copy what you need and adapt tokens to your brand.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                onClick={() => scrollTo("installation")}
                trailingIcon={<ArrowRight className="h-4 w-4" />}
              >
                Mulai instalasi
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/components/button")}
                icon={<Blocks className="h-4 w-4" />}
              >
                Lihat komponen
              </Button>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: Rocket,
                  title: "Quick start",
                  text: "Mulai dalam 5 menit",
                  target: "installation",
                },
                {
                  icon: Palette,
                  title: "Design tokens",
                  text: "Fondasi visual sistem",
                  target: "tokens",
                },
                {
                  icon: ShieldCheck,
                  title: "Accessible",
                  text: "A11y sejak awal",
                  target: "accessibility",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button type="button"
                    key={item.title}
                    onClick={() => scrollTo(item.target)}
                    className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-sm"
                  >
                    <Icon className="h-4 w-4 text-[var(--accent)]" />
                    <p className="mt-4 text-xs font-bold">{item.title}</p>
                    <p className="mt-1 text-[10px] text-[var(--muted)]">
                      {item.text}
                    </p>
                    <ArrowUpRight className="ml-auto mt-3 h-3.5 w-3.5 text-[var(--muted)] transition group-hover:text-[var(--accent)]" />
                  </button>
                );
              })}
            </div>

            <div className="mt-9 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Layers3 className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold">
                    Prinsip di balik AG UI
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    AG UI dibangun di atas tiga prinsip:{" "}
                    <strong className="text-[var(--ink)]">composable</strong>{" "}
                    untuk fleksibilitas,{" "}
                    <strong className="text-[var(--ink)]">consistent</strong>{" "}
                    untuk pengalaman yang familiar, dan{" "}
                    <strong className="text-[var(--ink)]">inclusive</strong>{" "}
                    agar dapat digunakan semua orang.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="installation" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Package className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Getting started
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Instalasi
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              AG UI bekerja dengan React 18+ dan TypeScript. Ikuti tiga langkah
              berikut untuk mulai menggunakan komponen dalam proyekmu.
            </p>

            <div className="mt-8 space-y-8">
              <div className="relative border-l border-[var(--line)] pl-7">
                <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] font-mono text-[10px] font-bold">
                  1
                </span>
                <h3 className="text-sm font-bold">Install package</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  Tambahkan AG UI dan dependensi ikon ke proyek React kamu.
                </p>
                <div className="mt-4">
                  <CodeBlock
                    code={installCode}
                    filename="Terminal"
                    language="bash"
                  />
                </div>
              </div>
              <div className="relative border-l border-[var(--line)] pl-7">
                <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] font-mono text-[10px] font-bold">
                  2
                </span>
                <h3 className="text-sm font-bold">Tambahkan provider</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  Import global styles dan bungkus aplikasi dengan{" "}
                  <code className="rounded bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                    AGUIProvider
                  </code>
                  .
                </p>
                <div className="mt-4">
                  <CodeBlock code={setupCode} filename="main.tsx" />
                </div>
              </div>
              <div className="relative pl-7">
                <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] font-mono text-[10px] font-bold">
                  3
                </span>
                <h3 className="text-sm font-bold">Gunakan komponen pertama</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  Import komponen, lalu susun sesuai kebutuhan. Semua komponen
                  mendukung TypeScript secara default.
                </p>
                <div className="mt-4">
                  <CodeBlock code={usageCode} filename="App.tsx" />
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/25">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                  Siap digunakan
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-emerald-700 dark:text-emerald-500">
                  Tidak perlu konfigurasi tambahan. Tree-shaking memastikan
                  hanya komponen yang dipakai masuk ke bundle.
                </p>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="coverage" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Blocks className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Complete foundation
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Component coverage
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              AG UI menyediakan{" "}
              <strong>{components.length} komponen inti</strong> dalam{" "}
              {categories.length} kategori untuk kebutuhan lintas aplikasi.
              Pilih komponen di bawah untuk membuka preview dan dokumentasinya.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {categories.map((category) => {
                const items = components.filter(
                  (component) => component.category === category,
                );
                return (
                  <div
                    key={category}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xs font-bold">{category}</h3>
                      <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-1 font-mono text-[9px] text-[var(--muted)]">
                        {items.length} components
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {items.map((component) => (
                        <button type="button"
                          key={component.id}
                          onClick={() =>
                            navigate(`/components/${component.id}`)
                          }
                          className="rounded-md border border-[var(--line)] bg-[var(--page)] px-2 py-1 text-left text-[9px] font-medium text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          {component.name}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--accent)]">
                  <Layers3 className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-xs font-bold">Domain-specific modules</h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                    Tidak semua aplikasi membutuhkan semua modul. Fitur seperti
                    maps, chat, video/audio player, rich text editor, code
                    editor, kanban, whiteboard, QR scanner, dan payment terminal
                    dipisahkan sebagai modul domain karena membutuhkan
                    dependensi, API, atau integrasi khusus.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[
                      "Maps",
                      "Chat",
                      "Media player",
                      "Rich text editor",
                      "Code editor",
                      "Kanban",
                      "Whiteboard",
                      "QR scanner",
                    ].map((module) => (
                      <span
                        key={module}
                        className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-[9px] font-medium text-[var(--muted)]"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="tokens" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Palette className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Foundations
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Design tokens
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Design tokens adalah sumber kebenaran untuk keputusan visual.
              Gunakan token, bukan nilai hard-coded, agar tema dan platform
              tetap konsisten.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
                <div>
                  <h3 className="text-xs font-bold">Color palette</h3>
                  <p className="mt-1 text-[10px] text-[var(--muted)]">
                    Semantic colors · Light theme
                  </p>
                </div>
                <CopyButton
                  value="--color-accent: #2563EB;"
                  label="Copy token"
                />
              </div>
              <div className="grid grid-cols-2 gap-px bg-[var(--line)] sm:grid-cols-4">
                {[
                  { name: "Ink", hex: "#171916", className: "bg-[#171916]" },
                  {
                    name: "Accent",
                    hex: "var(--accent)",
                    className: "bg-[var(--accent)]",
                  },
                  { name: "Canvas", hex: "#F7F8F5", className: "bg-[#F7F8F5]" },
                  {
                    name: "Success",
                    hex: "#18794E",
                    className: "bg-[#18794E]",
                  },
                ].map((color) => (
                  <div key={color.name} className="bg-[var(--surface)] p-4">
                    <div
                      className={cn(
                        "h-16 rounded-xl border border-black/5",
                        color.className,
                      )}
                    />
                    <p className="mt-3 text-[11px] font-bold">{color.name}</p>
                    <p className="mt-1 font-mono text-[9px] text-[var(--muted)]">
                      {color.hex}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h3 className="text-xs font-bold">Spacing scale</h3>
                <p className="mt-1 text-[10px] text-[var(--muted)]">
                  Base unit · 4px
                </p>
                <div className="mt-5 space-y-3">
                  {[
                    { token: "space-2", width: "w-2", value: "8px" },
                    { token: "space-4", width: "w-4", value: "16px" },
                    { token: "space-6", width: "w-6", value: "24px" },
                    { token: "space-8", width: "w-8", value: "32px" },
                  ].map((space) => (
                    <div key={space.token} className="flex items-center gap-3">
                      <span className="w-16 font-mono text-[9px] text-[var(--muted)]">
                        {space.token}
                      </span>
                      <span
                        className={cn(
                          "h-2 rounded-full bg-[var(--accent)]",
                          space.width,
                        )}
                      />
                      <span className="ml-auto font-mono text-[9px] text-[var(--muted)]">
                        {space.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h3 className="text-xs font-bold">Radius scale</h3>
                <p className="mt-1 text-[10px] text-[var(--muted)]">
                  Soft, friendly, consistent
                </p>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { name: "sm", radius: "rounded-md", value: "6px" },
                    { name: "lg", radius: "rounded-xl", value: "12px" },
                    { name: "full", radius: "rounded-full", value: "999px" },
                  ].map((radius) => (
                    <div key={radius.name} className="text-center">
                      <div
                        className={cn(
                          "mx-auto h-12 w-12 border-2 border-[var(--accent)] bg-[var(--accent-soft)]",
                          radius.radius,
                        )}
                      />
                      <p className="mt-2 text-[10px] font-semibold">
                        {radius.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[8px] text-[var(--muted)]">
                        {radius.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="typography" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Type className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Foundations
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Typography
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Plus Jakarta Sans digunakan untuk display dan DM Sans untuk teks
              antarmuka. Keduanya memiliki keterbacaan tinggi di berbagai
              ukuran.
            </p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              {[
                {
                  label: "Display / 48",
                  sample: "Build better products",
                  className:
                    "font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl",
                  meta: "Jakarta · 800",
                },
                {
                  label: "Heading / 24",
                  sample: "Readable across screens",
                  className: "font-display text-2xl font-bold tracking-tight",
                  meta: "Jakarta · 700",
                },
                {
                  label: "Body / 16",
                  sample: "The quick brown fox jumps over the lazy dog.",
                  className: "text-base",
                  meta: "DM Sans · 400",
                },
                {
                  label: "Code / 13",
                  sample: "const agui = buildWithPurpose();",
                  className: "font-mono text-[13px] text-[var(--accent)]",
                  meta: "JetBrains · 400",
                },
              ].map((type) => (
                <div
                  key={type.label}
                  className="border-b border-[var(--line)] p-5 last:border-0 sm:px-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[9px] text-[var(--muted)]">
                      {type.label}
                    </p>
                    <p className="font-mono text-[9px] text-[var(--muted)]">
                      {type.meta}
                    </p>
                  </div>
                  <p className={cn("mt-4", type.className)}>{type.sample}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="accessibility" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--success-soft)] text-[var(--success)]">
                <Accessibility className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--success)]">
                  Inclusive by default
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Accessibility
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Aksesibilitas bukan fitur tambahan. Setiap komponen dirancang
              untuk bekerja dengan keyboard, screen reader, dan kebutuhan
              pengguna yang beragam.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Check,
                  title: "Keyboard navigation",
                  text: "Focus order logis, visible focus ring, dan shortcut yang terdokumentasi.",
                },
                {
                  icon: ShieldCheck,
                  title: "Color contrast",
                  text: "Rasio kontras minimum 4.5:1 untuk teks dan 3:1 untuk elemen UI.",
                },
                {
                  icon: FileCode2,
                  title: "Semantic markup",
                  text: "Elemen HTML native diprioritaskan sebelum menambahkan ARIA.",
                },
                {
                  icon: Accessibility,
                  title: "Reduced motion",
                  text: "Animasi menghormati preferensi reduced motion pengguna.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
                  >
                    <Icon className="h-4 w-4 text-[var(--success)]" />
                    <h3 className="mt-4 text-xs font-bold">{item.title}</h3>
                    <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 rounded-2xl bg-[var(--ink)] p-6 text-[var(--surface)]">
              <p className="font-mono text-[10px] opacity-60">
                ACCESSIBILITY CHECKLIST
              </p>
              <h3 className="mt-3 font-display text-lg font-bold">
                Sebelum shipping ke production
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Navigasi menggunakan keyboard",
                  "Kontras warna telah diuji",
                  "Form memiliki label jelas",
                  "Error dapat diidentifikasi",
                  "Fokus terlihat dengan jelas",
                  "Reduced motion dihormati",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-[11px]"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold">Apakah halaman ini membantu?</p>
              <p className="mt-1 text-[10px] text-[var(--muted)]">
                Masukanmu membantu kami berkembang.
              </p>
            </div>
            {feedback ? (
              <p className="flex items-center gap-2 text-xs font-semibold text-[var(--success)]">
                <Check className="h-4 w-4" /> Terima kasih atas masukannya!
              </p>
            ) : (
              <div className="flex gap-2">
                <button type="button"
                  onClick={() => setFeedback("yes")}
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 text-[11px] font-semibold hover:bg-[var(--surface-subtle)]"
                >
                  <ThumbsUp className="h-3.5 w-3.5" /> Ya
                </button>
                <button type="button"
                  onClick={() => setFeedback("no")}
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 text-[11px] font-semibold hover:bg-[var(--surface-subtle)]"
                >
                  <ThumbsDown className="h-3.5 w-3.5" /> Tidak
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <aside className="sticky top-16 hidden h-[calc(100vh-64px)] px-5 py-12 xl:block">
        <p className="text-xs font-semibold text-[var(--muted)]">
          On this page
        </p>
        <nav className="mt-4 space-y-1 border-l border-[var(--line)]">
          {docSections.map((section) => (
            <button type="button"
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={cn(
                "block w-full border-l py-1.5 pl-4 text-left text-[10px] transition",
                activeSection === section.id
                  ? "border-[var(--accent)] font-semibold text-[var(--accent)]"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]",
              )}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <Code2 className="h-4 w-4 text-[var(--accent)]" />
          <p className="mt-3 text-[10px] font-bold">Punya pertanyaan?</p>
          <p className="mt-1.5 text-[9px] leading-relaxed text-[var(--muted)]">
            Lihat contoh implementasi atau kontribusi di GitHub.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-1 text-[9px] font-bold text-[var(--accent)]"
          >
            Open GitHub <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </aside>
    </div>
  );
}

// Documentation page and its section navigation are kept together for simple hash-based routing.
