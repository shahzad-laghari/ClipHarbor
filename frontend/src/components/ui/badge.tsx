import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      tone: {
        neutral: "bg-[var(--bg-muted)] text-[var(--fg-muted)] border border-[var(--border)]",
        accent: "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25",
        success: "bg-[var(--success-soft)] text-[var(--success)] border border-[var(--success)]/25",
        warning: "bg-[var(--warning-soft)] text-[var(--warning)] border border-[var(--warning)]/25",
        danger: "bg-[var(--danger-soft)] text-[var(--danger)] border border-[var(--danger)]/25",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
