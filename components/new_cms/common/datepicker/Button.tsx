import React, { type ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className = '', variant = 'default', size = 'md', asChild = false, children, ...props }, ref) => {
    const baseStyles =
        'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:bg-[#f4f5f6] disabled:pointer-events-none';

    const disabledStyles = 'disabled:opacity-70 disabled:cursor-not-allowed disabled:border-gray-400 disabled:bg-gray-100';

    const variants = {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90 border  border-[#cdd1d0]',
        outline: 'border border-[#cdd1d0] bg-background hover:bg-accent hover:text-accent-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
    };

    const sizes = {
        sm: 'h-9 px-3 text-xs',
        md: 'h-10 py-2 px-4',
        lg: 'h-11 px-8',
    };

    const styles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`;

    if (asChild) {
        return React.cloneElement(children as React.ReactElement, {
            className: styles,
            ref,
            ...props,
        });
    }

    return (
        <button className={styles} ref={ref} {...props}>
            {children}
        </button>
    );
});

Button.displayName = 'Button';

export { Button };
