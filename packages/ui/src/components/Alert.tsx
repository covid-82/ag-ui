import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "../utils/cn";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const toneStyles: Record<AlertTone, string> = {
  info: "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--ink)]",
  success: "border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--ink)]",
  warning: "border-[var(--warning)]/30 bg-amber-500/10 text-[var(--ink)]",
  danger: "border-[var(--danger)]/30 bg-red-500/10 text-[var(--ink)]",
};

const toneIcons: Record<AlertTone, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  warning: TriangleAlert,
  danger: AlertCircle,
};

const iconColors: Record<AlertTone, string> = {
  info: "text-[var(--accent)]",
  success: "text-[var(--success)]",
  warning: "text-[var(--warning)]",
  danger: "text-[var(--danger)]",
};

export function Alert({ tone = "info", title, children, onDismiss, className }: AlertProps) {
  const Icon = toneIcons[tone];
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-xl border p-4 text-sm",
        toneStyles[tone],
        className,
      )}
    >
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", iconColors[tone])} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold text-[var(--ink)]">{title}</p>}
        <div className={cn("leading-relaxed text-[var(--muted)]", title && "mt-1")}>
          {children}
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="rounded-md p-1 text-[var(--muted)] hover:bg-[var(--surface)]/60 hover:text-[var(--ink)]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
