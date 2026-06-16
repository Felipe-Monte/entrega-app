import { LucideIcon } from 'lucide-react';
import { ComponentProps } from 'react';

interface InputProps extends ComponentProps<'input'> {
  icon?: LucideIcon;
}

export function Input({
  className = '',
  type = 'text',
  icon: Icon,
  ...props
}: InputProps) {
  return (
    <div className="relative flex items-center w-full">
      {Icon && <Icon className="absolute left-3 text-secondary size-4" />}
      <input
        type={type}
        className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-1.5 text-sm rounded-lg border border-border bg-background text-primary placeholder-secondary focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary ${className}`}
        {...props}
      />
    </div>
  );
}
