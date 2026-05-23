"use client";

import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  showArrow = false,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300",
        variant === "primary" &&
          "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02]",
        variant === "secondary" &&
          "border border-slate-600/60 bg-slate-900/40 text-white hover:border-purple-500/50 hover:bg-slate-800/60",
        variant === "ghost" &&
          "text-purple-400 hover:text-purple-300 px-0",
        className
      )}
      {...props}
    >
      {children}
      {showArrow && <ArrowRight className="h-4 w-4" />}
    </button>
  );
}
