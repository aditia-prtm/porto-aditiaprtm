import React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer select-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-white text-zinc-950 hover:bg-zinc-200 shadow-[0_0_24px_rgba(255,255,255,0.15)] active:scale-[0.98]",
        secondary:
          "bg-white/5 text-white border border-white/15 hover:bg-white/10 hover:border-white/30 backdrop-blur-sm active:scale-[0.98]",
        outline:
          "border border-white/20 text-zinc-300 hover:text-white hover:border-white/50 active:scale-[0.98]",
        ghost:
          "text-zinc-400 hover:text-white hover:bg-white/5",
      },
      size: {
        sm: "h-9 px-4 text-xs tracking-wide",
        md: "h-11 px-6 text-sm tracking-tight",
        lg: "h-13 px-8 text-base tracking-tight",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  external?: boolean;
  download?: boolean | string;
}

export function Button({
  className,
  variant,
  size,
  href,
  external,
  download,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }));

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          download={download}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} download={download} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

