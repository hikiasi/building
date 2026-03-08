import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  wrapperClassName?: string;
};

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, wrapperClassName, checked, ...props }, ref) => (
    <span className={cn("relative inline-flex shrink-0", wrapperClassName)}>
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        className={cn(
          "peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0",
          className,
        )}
        {...props}
      />
      <span className="pointer-events-none flex size-5 items-center justify-center rounded-md border border-slate-300 bg-white shadow-sm transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-orange-100 peer-checked:border-[color:var(--color-accent)] peer-checked:bg-[color:var(--color-accent)]">
        <Check className="size-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
      </span>
    </span>
  ),
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
