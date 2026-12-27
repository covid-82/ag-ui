import { useState, type ReactNode } from "react";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";

export interface NavItem {
  label: string;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  icon?: ReactNode;
}

export interface HeaderProps {
  brand: ReactNode;
  items?: NavItem[];
  actions?: ReactNode;
  className?: string;
}

export function Header({ brand, items = [], actions, className }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEscapeKey(menuOpen, () => setMenuOpen(false));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur",
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <div className="flex shrink-0 items-center gap-2">{brand}</div>
          {items.length > 0 && (
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
              {items.map((item) => {
                const cls = cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition whitespace-nowrap",
                  item.active
                    ? "bg-[var(--surface-subtle)] text-[var(--ink)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    onClick={item.onClick}
                    className={cls}
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    aria-current={item.active ? "page" : undefined}
                    onClick={item.onClick}
                    className={cls}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          {actions && <div className="hidden items-center gap-2 sm:flex">{actions}</div>}
          {items.length > 0 && (
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-[var(--line)] px-3 text-xs font-medium text-[var(--ink)] md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          )}
        </div>
      </div>

      {menuOpen && items.length > 0 && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-t border-[var(--line)] bg-[var(--surface)] p-3 md:hidden"
        >
          {items.map((item) => {
            const cls = cn(
              "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium",
              item.active
                ? "bg-[var(--surface-subtle)] text-[var(--ink)]"
                : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
            );
            const handle = () => {
              item.onClick?.();
              setMenuOpen(false);
            };
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={handle}
                className={cls}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                aria-current={item.active ? "page" : undefined}
                onClick={handle}
                className={cls}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
          {actions && <div className="mt-2 flex flex-wrap gap-2 border-t border-[var(--line)] pt-2 sm:hidden">{actions}</div>}
        </nav>
      )}
    </header>
  );
}

export interface HeroProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  media?: ReactNode;
  className?: string;
}

export function Hero({ eyebrow, title, description, actions, media, className }: HeroProps) {
  return (
    <section className={cn("mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:py-16", className)}>
      <div
        className={cn(
          "grid items-center gap-8",
          media ? "lg:grid-cols-[minmax(0,1.618fr)_minmax(0,1fr)]" : "max-w-2xl",
        )}
      >
        <div className="space-y-4">
          {eyebrow && <div className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">{eyebrow}</div>}
          <h1 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-5xl">{title}</h1>
          {description && <p className="max-w-prose text-base leading-relaxed text-[var(--muted)]">{description}</p>}
          {actions && <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>}
        </div>
        {media && <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">{media}</div>}
      </div>
    </section>
  );
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}

export interface FooterProps {
  brand?: ReactNode;
  description?: ReactNode;
  columns?: FooterColumn[];
  copyright: ReactNode;
  className?: string;
}

export function Footer({ brand, description, columns = [], copyright, className }: FooterProps) {
  return (
    <footer className={cn("border-t border-[var(--line)] bg-[var(--surface)]", className)}>
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
        {(brand || description || columns.length > 0) && (
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_repeat(auto-fit,minmax(140px,1fr))]">
            {(brand || description) && (
              <div className="space-y-2">
                {brand && <div className="text-sm font-bold text-[var(--ink)]">{brand}</div>}
                {description && <p className="max-w-xs text-xs leading-relaxed text-[var(--muted)]">{description}</p>}
              </div>
            )}
            {columns.map((col) => (
              <div key={col.heading} className="space-y-2.5">
                <h3 className="text-xs font-semibold text-[var(--ink)]">{col.heading}</h3>
                <ul className="space-y-2 text-xs text-[var(--muted)]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="hover:text-[var(--ink)]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <div className="mt-8 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)]">
          {copyright}
        </div>
      </div>
    </footer>
  );
}

export interface SidebarGroup {
  label: string;
  items: NavItem[];
}

export function Sidebar({
  header,
  groups,
  footer,
  className,
}: {
  header?: ReactNode;
  groups: SidebarGroup[];
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <aside
      aria-label="Sidebar navigation"
      className={cn(
        "flex h-full w-full max-w-[260px] flex-col border-r border-[var(--line)] bg-[var(--surface)]",
        className,
      )}
    >
      {header && <div className="border-b border-[var(--line)] px-4 py-3 text-sm font-bold text-[var(--ink)]">{header}</div>}
      <nav aria-label="Sidebar menu" className="flex-1 space-y-5 overflow-y-auto p-3">
        {groups.map((group) => (
          <div key={group.label} className="space-y-1">
            <div className="px-3 text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">
              {group.label}
            </div>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const cls = cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium transition",
                  item.active
                    ? "bg-[var(--surface-subtle)] text-[var(--ink)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} aria-current={item.active ? "page" : undefined} onClick={item.onClick} className={cls}>
                        {item.icon}
                        <span>{item.label}</span>
                      </a>
                    ) : (
                      <button type="button" aria-current={item.active ? "page" : undefined} onClick={item.onClick} className={cls}>
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      {footer && <div className="border-t border-[var(--line)] p-3 text-xs text-[var(--muted)]">{footer}</div>}
    </aside>
  );
}

export function SectionHeader({
  title,
  description,
  action,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="space-y-1">
        <h2 className="text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">{title}</h2>
        {description && <p className="max-w-prose text-sm text-[var(--muted)]">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
