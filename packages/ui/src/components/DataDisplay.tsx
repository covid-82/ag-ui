import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface TableColumn<T> {
  key: keyof T & string;
  header: string;
  render?: (row: T) => ReactNode;
}

export function Table<T extends { id: string | number }>({
  columns,
  data,
  emptyText = "No records found.",
  className,
}: {
  columns: TableColumn<T>[];
  data: T[];
  emptyText?: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]", className)}>
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-[var(--line)] bg-[var(--surface-subtle)]">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 text-xs font-semibold text-[var(--ink)] whitespace-nowrap">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-sm text-[var(--muted)]">
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={row.id} className="border-b border-[var(--line)] last:border-b-0">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-[var(--ink)]">
                    {col.render ? col.render(row) : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  const canPrev = page > 1;
  const canNext = page < totalPages;
  return (
    <nav aria-label="Pagination" className={cn("flex items-center justify-between gap-3", className)}>
      <button
        type="button"
        disabled={!canPrev}
        onClick={() => canPrev && onPageChange(page - 1)}
        className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Previous
      </button>
      <span className="text-xs font-medium text-[var(--muted)]">
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        disabled={!canNext}
        onClick={() => canNext && onPageChange(page + 1)}
        className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
      </button>
    </nav>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-10 text-center",
        className,
      )}
    >
      {icon && <div className="mb-3 text-[var(--muted)]">{icon}</div>}
      <h3 className="text-sm font-semibold text-[var(--ink)]">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-xs leading-relaxed text-[var(--muted)]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Skeleton({ className, label = "Loading" }: { className?: string; label?: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn("h-4 w-full animate-pulse rounded-lg bg-[var(--surface-subtle)]", className)}
    />
  );
}

export function Avatar({
  src,
  alt,
  fallback,
  size = "md",
  className,
}: {
  src?: string;
  alt: string;
  fallback: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", lg: "h-12 w-12 text-base" };
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--line)] bg-[var(--surface-subtle)] font-semibold text-[var(--ink)]",
        sizes[size],
        className,
      )}
    >
      {src ? <img src={src} alt={alt} className="h-full w-full object-cover" /> : fallback}
    </span>
  );
}

export function StatCard({
  label,
  value,
  delta,
  className,
}: {
  label: string;
  value: string | number;
  delta?: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5", className)}>
      <div className="text-xs font-medium text-[var(--muted)]">{label}</div>
      <div className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--ink)]">{value}</div>
      {delta && <div className="mt-1 text-xs font-medium text-[var(--accent)]">{delta}</div>}
    </div>
  );
}
