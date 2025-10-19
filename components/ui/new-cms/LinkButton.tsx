import { ButtonClass, ButtonVariantType, FontWeightType } from '@/lib/buttonClass';
import Link from 'next/link';

type LinkTargetType = '_blank' | '_self';

interface Props extends React.LinkHTMLAttributes<HTMLLinkElement> {
    width: string;
    href?: string;
    children?: React.ReactNode;
    variant?: ButtonVariantType;
    fontWeight?: FontWeightType;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    className?: string;
    target?: LinkTargetType;
    onClick?: (e: React.MouseEvent) => void;
}

const LinkButton = ({ variant = 'default', width, href, leftIcon, rightIcon, className = '', children, fontWeight = 'normal', target = '_self', onClick }: Props) => {
    const linkClass = ButtonClass({ variant, fontWeight, width, className });

    return (
        <Link href={href} className={linkClass} target={target} onClick={onClick}>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        </Link>
    );
};

export default LinkButton;
