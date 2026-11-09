import React from "react";
import { cn } from "@/lib/cn";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: "display" | "h1" | "h2" | "h3" | "h4";
}

const sizeStyles = {
  display:
    "text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.98]",
  h1: "text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]",
  h2: "text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight",
  h3: "text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-snug",
  h4: "text-lg sm:text-xl font-medium tracking-tight",
};

export function Heading({
  as: Component = "h2",
  size = "h2",
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Component
      className={cn(sizeStyles[size], "text-white text-balance", className)}
      {...props}
    >
      {children}
    </Component>
  );
}

