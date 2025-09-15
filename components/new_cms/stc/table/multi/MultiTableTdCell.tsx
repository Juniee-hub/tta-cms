// components/table/titleTopTable/MultiTableTdCell.tsx
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface Props {
    variant?: string;
    width?: string;
    className?: string;
    children?: React.ReactNode;
    onClick?: () => void;
    style?: React.CSSProperties;
    showRightBorder?: boolean;
}

const variantText = {
    default: `text-[15px] text-[#121212]`,
    lightBlue: `text-[15px] font-bold text-[#052561] text-center`,
    blue: `text-[15px] font-bold text-[#052561] text-center`,
    deepBlue: `text-[15px] font-bold text-[#052561]`,
    lightGray: `text-[15px] font-bold text-[#052561]`,
    deepGray: `text-[15px] font-bold text-[#052561]`,
    darkBlue: `text-[15px] font-bold text-[#052561]`,
};

const variantBg = {
    default: `bg-[#fff]`,
    lightBlue: `bg-[#ecf2fe]`,
    blue: `bg-[#d8e5fd]`,
    deepBlue: `bg-[#b1cefb]`,
    lightGray: `bg-[#f4f5f6]`,
    deepGray: `bg-[#e6e8ea]`,
    darkBlue: `bg-[#86AFF9]`,
};

const baseCell = `px-5 py-2 whitespace-pre break-words text-[15px] flex justify-center items-center h-full`;

const MultiTableTdCell = ({ variant = 'default', width, className, children, onClick, style, showRightBorder = true }: Props) => {
    return (
        <div className={cn(baseCell, width, variantBg[variant], variantText[variant], showRightBorder && 'border-r border-[#E6E8EA] last:border-r-0', className)} style={style} onClick={onClick}>
            {children}
        </div>
    );
};

export default MultiTableTdCell;
