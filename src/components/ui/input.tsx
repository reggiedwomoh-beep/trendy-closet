import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-12 w-full border border-black/10 bg-white px-4 text-sm text-[var(--primary)] outline-none transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-black/40",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";
