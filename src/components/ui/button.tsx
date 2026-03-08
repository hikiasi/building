import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[color:var(--color-accent)] px-6 py-3.5 text-white shadow-[0_16px_30px_rgba(232,114,12,0.24)] hover:-translate-y-0.5 hover:bg-[color:var(--color-accent-strong)]",
        secondary:
          "border border-white/15 bg-white/10 px-6 py-3.5 text-[color:var(--color-ink)] backdrop-blur-sm hover:-translate-y-0.5 hover:border-[color:var(--color-accent)] hover:bg-white",
        ghost:
          "px-5 py-3 text-[color:var(--color-navy)] hover:bg-[color:var(--color-sand)]",
      },
      size: {
        default: "",
        sm: "px-4 py-2.5 text-sm",
        lg: "px-7 py-4 text-base",
        icon: "size-10 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);

Button.displayName = "Button";

export { Button, buttonVariants };
