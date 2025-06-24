import { ButtonClass, ButtonVariantType, FontWeightType } from '@/lib/buttonClass';
import { Cross1Icon } from '@radix-ui/react-icons';

type ButtonType = 'button' | 'submit';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    width: string;
    children?: React.ReactNode;
    variant?: ButtonVariantType;
    fontWeight?: FontWeightType;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    onClose?: () => void;
    disabled?: boolean;
    className?: string;
    type?: ButtonType;
    onClick?: (e: React.MouseEvent) => void;
}

const Button = ({ variant = 'default', width, leftIcon, rightIcon, onClose, className = '', disabled = false, children, fontWeight = 'normal', type = 'button', onClick, ...props }: Props) => {
    return (
        <button type={type} disabled={disabled} className={ButtonClass({ variant, fontWeight, width, className })} {...props} onClick={onClick}>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
            {onClose && <span className="ml-4 flex-shrink-0 cursor-pointer">{<Cross1Icon onClick={onClose} />}</span>}
        </button>
    );
};

export default Button;
