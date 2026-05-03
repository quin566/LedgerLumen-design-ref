import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-sm font-semibold transition-colors focus:outline-none focus:ring-1 focus:ring-slate-900 focus:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none",
          {
            'bg-brand-600 text-white hover:bg-brand-700': variant === 'primary',
            'bg-slate-900 text-white hover:bg-slate-800': variant === 'secondary',
            'border border-slate-300 bg-white shadow-sm hover:bg-slate-50 text-slate-900': variant === 'outline',
            'bg-transparent hover:bg-slate-100 text-slate-900': variant === 'ghost',
            'bg-red-600 text-white hover:bg-red-700': variant === 'danger',
            
            'h-7 px-2.5 text-xs': size === 'sm',
            'h-9 px-3.5 py-2 text-sm': size === 'md',
            'h-10 px-5 text-base': size === 'lg',
            
            'w-full': fullWidth,
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
