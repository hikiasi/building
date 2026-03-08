import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-13 w-full rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 text-base text-[color:var(--color-ink)] shadow-[0_8px_24px_rgba(20,33,63,0.05)] outline-none transition-colors placeholder:text-slate-400 focus:border-[color:var(--color-accent)] focus:ring-4 focus:ring-orange-100",
        className,
      )}
      {...props}
    />
  ),
);

Input.displayName = "Input";

export { Input };
