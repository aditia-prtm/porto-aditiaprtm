import React from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  dot?: boolean;
  dotColor?: string;
  variant?: "default" | "outline" | "solid";
}

export function Badge({
  className,
  dot = false,
  dotColor = "bg-emerald-400",
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 text-xs font-sans font-medium tracking-wider uppercase rounded-full select-none",
        variant === "default" &&
          "bg-white/5 text-zinc-300 border border-white/10 backdrop-blur-sm",
        variant === "outline" &&
          "border border-white/20 text-zinc-400",
        variant === "solid" &&
          "bg-white text-zinc-950 font-semibold",
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full animate-pulse", dotColor)}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
}

