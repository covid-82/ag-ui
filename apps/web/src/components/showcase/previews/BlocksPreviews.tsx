import { useState } from "react";

export function HeaderBlockPreview() {
  const [active, setActive] = useState("Home");
  return (
    <div className="w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
      <div className="flex h-14 items-center justify-between gap-3 px-4">
        <span className="text-sm font-bold text-[var(--ink)]">AG UI</span>
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Preview navigation">
          {["Home", "Components", "Docs"].map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setActive(label)}
              className={
                active === label
                  ? "rounded-lg bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)]"
                  : "rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
              }
            >
              {label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-lg bg-[var(--ink)] px-3 py-1.5 text-xs font-semibold text-[var(--surface)]"
        >
          Sign in
        </button>
      </div>
    </div>
  );
}

export function HeroBlockPreview() {
  return (
    <div className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)]">
        <div className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--accent)]">
            UI Library
          </div>
          <h3 className="text-lg font-bold tracking-tight text-[var(--ink)]">
            Predictable React components
          </h3>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Contrast-paired tokens and keyboard behavior out of the box.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              className="rounded-lg bg-[var(--ink)] px-3 py-1.5 text-xs font-semibold text-[var(--surface)]"
            >
              Browse
            </button>
            <button
              type="button"
              className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)]"
            >
              Docs
            </button>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--line)] bg-[var(--surface-subtle)] p-4 text-center text-xs text-[var(--muted)]">
          Media slot
        </div>
      </div>
    </div>
  );
}

export function FooterBlockPreview() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="text-xs font-bold text-[var(--ink)]">AG UI</div>
          <p className="mt-1 text-[11px] text-[var(--muted)]">Accessible React UI primitives.</p>
        </div>
        <div className="space-y-1 text-[11px] text-[var(--muted)]">
          <div className="font-semibold text-[var(--ink)]">Product</div>
          <div>Components</div>
          <div>Docs</div>
        </div>
        <div className="space-y-1 text-[11px] text-[var(--muted)]">
          <div className="font-semibold text-[var(--ink)]">Links</div>
          <div>GitHub</div>
          <div>License</div>
        </div>
      </div>
      <div className="mt-4 border-t border-[var(--line)] pt-3 text-[11px] text-[var(--muted)]">
        © 2026 AG UI
      </div>
    </div>
  );
}

export function SectionHeaderBlockPreview() {
  return (
    <div className="flex w-full flex-wrap items-end justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
      <div>
        <h3 className="text-base font-bold text-[var(--ink)]">Recent releases</h3>
        <p className="text-xs text-[var(--muted)]">Latest updates shipped this month.</p>
      </div>
      <button
        type="button"
        className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)]"
      >
        View all
      </button>
    </div>
  );
}
