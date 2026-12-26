import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../utils/cn";

export interface TabItem {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function Tabs({
  items,
  value,
  onValueChange,
  ariaLabel = "Tabs",
  className,
}: TabsProps) {
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeItem = items.find((item) => item.value === value) ?? items[0];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const enabled = items
      .map((item, i) => ({ item, i }))
      .filter(({ item }) => !item.disabled);
    const pos = enabled.findIndex(({ i }) => i === index);
    if (pos === -1) return;

    let nextPos: number | null = null;
    if (event.key === "ArrowRight") nextPos = (pos + 1) % enabled.length;
    if (event.key === "ArrowLeft") nextPos = (pos - 1 + enabled.length) % enabled.length;
    if (event.key === "Home") nextPos = 0;
    if (event.key === "End") nextPos = enabled.length - 1;

    if (nextPos !== null) {
      event.preventDefault();
      const target = enabled[nextPos];
      onValueChange(target.item.value);
      tabRefs.current[target.i]?.focus();
    }
  }

  return (
    <div className={cn("w-full", className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-1"
      >
        {items.map((item, index) => {
          const selected = item.value === activeItem?.value;
          return (
            <button
              key={item.value}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.value}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.value}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => onValueChange(item.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-40",
                selected
                  ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--ink)]",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {activeItem && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${activeItem.value}`}
          aria-labelledby={`${baseId}-tab-${activeItem.value}`}
          className="mt-4"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
