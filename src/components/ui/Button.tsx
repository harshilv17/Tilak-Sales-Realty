import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'ghost' | 'outline' | 'champagne';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'solid', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-none font-mono font-medium transition-all focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none uppercase tracking-wider",
          {
            "bg-brand-gold text-brand-midnight hover:bg-[#b0923f]": variant === 'solid',
            "border border-brand-gold text-brand-gold hover:bg-brand-gold/10": variant === 'outline',
            "text-brand-gold hover:bg-brand-gold/10": variant === 'ghost',
            "bg-brand-champagne text-brand-midnight hover:bg-[#d5c59f]": variant === 'champagne',
            "h-9 px-4 text-xs": size === 'sm',
            "h-12 px-8 text-sm": size === 'md',
            "h-14 px-10 text-base": size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
