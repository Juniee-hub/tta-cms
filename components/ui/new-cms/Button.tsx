import { ButtonClass, ButtonVariantType, FontWeightType } from '@/lib/buttonClass';

type ButtonType = 'button' | 'submit';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    width: string;
    children?: React.ReactNode;
    variant?: ButtonVariantType;
    fontWeight?: FontWeightType;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    disabled?: boolean;
    className?: string;
    type?: ButtonType;
}

const Button = ({ variant = 'default', width, leftIcon, rightIcon, className = '', disabled = false, children, fontWeight = 'normal', type = 'button', ...props }: Props) => {
    return (
        <button type={type} disabled={disabled} className={ButtonClass({ variant, fontWeight, width, className })} {...props}>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        </button>
    );
};

export default Button;
