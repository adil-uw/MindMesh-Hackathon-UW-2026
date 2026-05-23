import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface DashboardCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  action?: ReactNode;
}

export function DashboardCard({
  children,
  className,
  title,
  action,
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-2xl border border-white/[0.08] overflow-hidden",
        className
      )}
    >
      {(title || action) && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
          {title && (
            <h3 className="text-sm font-semibold text-white">{title}</h3>
          )}
          {action}
        </div>
      )}
      <div className={cn(!title && !action ? "p-4" : "p-4")}>{children}</div>
    </div>
  );
}
