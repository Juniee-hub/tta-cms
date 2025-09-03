import { cn } from './utils';

export type ButtonVariantType = 'default' | 'blue' | 'skyBlue' | 'deepBlue' | 'bgBlue' | 'allBlue' | 'fileDownloadBlue' | 'navy' | 'bgGray' | 'red' | 'allRed';
export type FontWeightType = 'normal' | 'medium' | 'semibold' | 'bold';

interface Props {
    variant?: ButtonVariantType;
    fontWeight?: FontWeightType;
    width?: string;
    className?: string;
}

export const ButtonClass = ({ variant = 'default', fontWeight = 'normal', width, className }: Props) => {
    const baseStyles = 'flex h-11 items-center justify-center rounded-[5px] text-[15px] focus:outline-none focus:ring-0';
    const iconStyles = 'flex items-center gap-[6px]';

    const variantStyles = {
        default: 'border border-[#CDD1D0] bg-white text-[#1E2124]',
        blue: 'border border-[#256EF4] bg-white text-[#256EF4]',
        allBlue: 'border border-[#256EF4]/20 bg-[#ECF2FE] text-[#0B50D0]',
        fileDownloadBlue: 'bg-[#ECF2FE] text-[#1E2124]',
        skyBlue: `bg-[#ecf2fe] border border-solid border-[#256ef4] font-bold text-[15px] text-center text-[#052561]`,
        deepBlue: 'bg-[#083891] text-white',
        bgBlue: 'bg-[#256EF4] text-white',
        navy: 'bg-[#052561] text-white',
        bgGray: 'bg-[#F4F5F6] text-[#1E2124]',
        red: 'border border-[#E0858C] bg-white text-[#D63D4A]',
        allRed: 'border border-[#EBADB2] bg-[#FBEFF0] text-[#D63D4A]',
    };

    const fontWeightStyles = {
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
    };

    return cn(baseStyles, variantStyles[variant], fontWeightStyles[fontWeight], iconStyles, width, className);
};
