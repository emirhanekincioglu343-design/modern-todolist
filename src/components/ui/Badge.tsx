// ============================================================
// COMPONENT: Badge
// Küçük etiket/chip bileşeni — priority ve category gösterimi
// ============================================================

import React from "react";
import { cn } from "../../utils/helpers";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
}

function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full",
        "transition-colors duration-200",
        variant === "outline" &&
          "border border-current bg-transparent",
        className
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
