import * as React from "react";
import { LucideIcon } from "lucide-react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", type = "text", icon: Icon, ...props }, ref) => {
    return (
      <div className="relative flex items-center w-full">
        {Icon && <Icon className="absolute left-3 text-secondary size-4" />}
        <input
          type={type}
          className={`w-full ${
            Icon ? "pl-9" : "pl-3"
          } pr-3 py-1.5 text-sm rounded-lg border border-border bg-background text-primary placeholder-secondary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors ${className}`}
          ref={ref}
          {...props}
        />
      </div>
    );
  }
);

Input.displayName = "Input";
