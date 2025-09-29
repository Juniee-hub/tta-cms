import React from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

interface Props {
    label: string;
    href: string;
    isHere: boolean;
    isOpen?: boolean;
    isLink?: boolean;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export default function Depth1({ label, isHere, isOpen, onClick, isLink }: Props) {
    const styles = {
        container: {
            default: `group cursor-pointer hover:bg-[#d8e5fd] h-[43px] w-[228px] flex justify-between items-center bg-[#052561] px-[9px] py-2.5 rounded-md`,
            selected: `bg-[#d8e5fd]`,
        },
        text: {
            default: `font-bold text-[15px] leading-[10%] text-white group-hover:text-[#083891]`,
            selected: `text-[#083891]`,
        },
        icon: 'transition-transform',
        transition: `transition-all duration-3`,
    };
    return (
        <div onClick={onClick} className={cn(styles.container.default, isHere && styles.container.selected, styles.transition)}>
            <span className={cn(styles.text.default, isHere && styles.text.selected, styles.transition)}>{label}</span>
            {isLink === true ? (
                <Image src="/assets/icon/stc/CHEVRIGHT.svg" width={6} height={6} alt="CHEVRIGHT" />
            ) : (
                <Image src="/assets/icon/stc/CHEVUP.svg" width={16} height={16} className={cn(styles.icon, isOpen ? 'rotate-180' : 'rotate-0', 'h-[16px] w-[16px]')} alt="CHEVUP" />
            )}
        </div>
    );
}
