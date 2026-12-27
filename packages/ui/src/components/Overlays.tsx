import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";

export function Drawer({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const titleId = useId();
  useEscapeKey(open, onClose);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape key dismissal is handled by useEscapeKey */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex h-full w-full max-w-sm flex-col border-l border-[var(--line)] bg-[var(--surface)] shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
          <h2 id={titleId} className="text-sm font-semibold text-[var(--ink)]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg border border-[var(--line)] px-2 py-1 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
          >
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

export function Toast({
  message,
  onClose,
  className,
}: {
  message: string;
  onClose: () => void;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn(
        "fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)] shadow-lg",
        className,
      )}
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
      >
        ×
      </button>
    </div>
  );
}

export function Tooltip({
  content,
  children,
  className,
}: {
  content: string;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-describedby={open ? id : undefined}
    >
      {children}
      {open && (
        <span
          id={id}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--ink)] px-2.5 py-1 text-xs font-medium text-[var(--surface)] shadow"
        >
          {content}
        </span>
      )}
    </span>
  );
}

export interface DropdownItem {
  label: string;
  onSelect: () => void;
  danger?: boolean;
}

export function DropdownMenu({
  label,
  items,
  align = "right",
  className,
}: {
  label: string;
  items: DropdownItem[];
  align?: "left" | "right";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useEscapeKey(open, () => setOpen(false));

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-subtle)]"
      >
        <span>{label}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute z-40 mt-1.5 min-w-[168px] rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-lg",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={() => {
                item.onSelect();
                setOpen(false);
              }}
              className={cn(
                "block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-[var(--surface-subtle)]",
                item.danger ? "text-[var(--danger)]" : "text-[var(--ink)]",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Accordion({
  items,
  className,
}: {
  items: { id: string; title: string; content: ReactNode }[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className={cn("divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)]", className)}>
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[var(--ink)]"
            >
              <span>{item.title}</span>
              <span aria-hidden="true" className="text-[var(--muted)]">
                {open ? "−" : "+"}
              </span>
            </button>
            {open && <div className="px-5 pb-4 text-sm leading-relaxed text-[var(--muted)]">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function BottomNav({
  items,
  activeValue,
  onValueChange,
  className,
}: {
  items: { value: string; label: string; icon?: ReactNode }[];
  activeValue: string;
  onValueChange: (value: string) => void;
  className?: string;
}) {
  return (
    <nav
      aria-label="Bottom navigation"
      className={cn(
        "flex items-stretch justify-around border-t border-[var(--line)] bg-[var(--surface)] p-1.5",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === activeValue;
        return (
          <button
            key={item.value}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2 text-xs font-medium transition",
              active
                ? "bg-[var(--surface-subtle)] text-[var(--ink)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]",
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function Breadcrumb({
  items,
  className,
}: {
  items: { label: string; onClick?: () => void }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1.5 text-xs font-medium", className)}>
      {items.map((item, idx) => {
        const last = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {item.onClick && !last ? (
              <button
                type="button"
                onClick={item.onClick}
                className="cursor-pointer text-[var(--muted)] hover:text-[var(--ink)] hover:underline"
              >
                {item.label}
              </button>
            ) : (
              <span className={last ? "text-[var(--ink)]" : "text-[var(--muted)]"}>{item.label}</span>
            )}
            {!last && (
              <span aria-hidden="true" className="text-[var(--muted)]">
                /
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
