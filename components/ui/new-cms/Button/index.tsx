import { cn } from '@/lib/utils';

type ButtonVariant = 'default' | 'blue' | 'bgBlue' | 'allBlue' | 'navy' | 'bgGray' | 'red';
type FontWeight = 'normal' | 'medium' | 'semibold' | 'bold';
type ButtonType = 'button' | 'submit';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    width: string;
    children: React.ReactNode;
    variant?: ButtonVariant;
    fontWeight?: FontWeight;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    disabled?: boolean;
    className?: string;
    type?: ButtonType;
}

const Button = ({ variant = 'default', width, leftIcon, rightIcon, className = '', disabled = false, children, fontWeight = 'normal', type = 'button', ...props }: Props) => {
    const baseStyles = 'flex h-11 items-center justify-center rounded-[5px] text-[15px] focus:outline-none focus:ring-0';

    const variantStyles = {
        default: 'border border-[#CDD1D0] bg-white text-[#1E2124]',
        blue: 'border border-[#256EF4] bg-white text-[#256EF4]',
        bgBlue: 'bg-[#256EF4] text-white',
        allBlue: 'border border-[#256EF4]/20 bg-[#ECF2FE] text-[#0B50D0]',
        navy: 'bg-[#052561] text-white',
        bgGray: 'bg-[#F4F5F6] text-[#1E2124]',
        red: 'border border-[#E0858C] bg-white text-[#D63D4A]',
    };

    const fontWeightStyles = {
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
    };

    const iconStyles = 'flex items-center gap-[6px]';

    return (
        <button type={type} disabled={disabled} className={cn(baseStyles, variantStyles[variant], fontWeightStyles[fontWeight], iconStyles, width, className)} {...props}>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
            <div className=""></div>
        </button>
    );
};

export default Button;
