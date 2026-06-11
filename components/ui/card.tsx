import * as React from "react";
import { cn } from "@/lib/utils";

export const GlassCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border border-white/15 bg-white/[0.08] shadow-glass backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.06]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);

GlassCard.displayName = "GlassCard";
