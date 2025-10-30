import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface Props {
    width?: string;
    children?: React.ReactNode;
    className?: string;
    innerClassName?: string;
    textClassName?: string;
    variant?: string;
    colSpan?: number;
    rowSpan?: number;
    label?: string;
}

const MultiTableThCell = ({ children, textClassName, innerClassName, className, width, variant = 'lightBlue' }: Props) => {
    const isLineBreak = children?.toString().includes('\n');
    const styles = {
        outer: `border-r border-[#E6E8EA] last:border-r-0 h-auto`,
        inner: `flex items-center justify-center px-[20px] py-[12.5px]`,
        text: `text-[15px] font-bold text-[#052561] `,
    };

    const variantBg = {
        lightBlue: `bg-[#ecf2fe]`,
        blue: `bg-[#d8e5fd]`,
        deepBlue: `bg-[#b1cefb]`,
        darkBlue: `bg-[#86AFF9]`,
        lightGray: `bg-[#f4f5f6]`,
        deepGray: `bg-[#e6e8ea]`,
    };

    return (
        <div className={cn(styles.outer, width, styles.text, variantBg[variant], className)}>
            <div className={cn(styles.inner, innerClassName, isLineBreak ? 'whitespace-pre-line break-keep' : 'whitespace-nowrap', textClassName)}>{children}</div>
        </div>
    );
};

export default MultiTableThCell;
