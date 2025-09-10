// components/table/titleTopTable/TitleTopMultiHeadTableCell.tsx
import { cn } from '@/lib/utils';
import Image from 'next/image';
import React from 'react';

interface CheckboxProps {
    isSelected?: boolean;
    onChange: () => void;
}

interface Props {
    width: string;
    children?: React.ReactNode;
    imageIcon?: string;
    rowSpan?: number;
    colSpan?: number;
    className?: string;
    innerClassName?: string;
    textClassName?: string;
    keyName?: string;
    variant?: string;
    checkBox?: {
        ids: string[];
        selectedRows: string[];
        handleSelectAll: (id: string[]) => void;
        handleUnSelectAll: () => void;
    };
}

const TitleTopMultiHeadTableCell = ({ children, width, imageIcon, textClassName, innerClassName, rowSpan, colSpan, className, keyName, checkBox, variant = 'lightBlue' }: Props) => {
    const isLineBreak = typeof children === 'string' && children.includes('\n');

    const styles = {
        th: `border-r border-[#E6E8EA] px-5 last:border-r-0`,
        div: `flex items-center justify-center gap-2`,
        text: `text-[15px] font-bold text-[#052561]`,
    };

    const variantBgStyles: Record<Required<Props>['variant'], string> = {
        lightBlue: `bg-[#ecf2fe]`,
        blue: `bg-[#d8e5fd]`,
        deepBlue: `bg-[#b1cefb]`,
        lightGray: `bg-[#f4f5f6]`,
        deepGray: `bg-[#e6e8ea]`,
    };

    const handleAll = () => {
        if (!checkBox) return;
        if (checkBox.selectedRows.length === 0) {
            checkBox.handleSelectAll(checkBox.ids);
        } else {
            checkBox.handleUnSelectAll();
        }
    };

    return (
        <th className={cn(styles.th, width, className, textClassName || styles.text, variantBgStyles[variant])} rowSpan={rowSpan} colSpan={colSpan}>
            <div className={cn(styles.div, isLineBreak && 'whitespace-pre-line', innerClassName)}>
                {children}
                {imageIcon && <Image src={imageIcon} alt="icon" width={20} height={20} />}
            </div>
        </th>
    );
};

export default TitleTopMultiHeadTableCell;
