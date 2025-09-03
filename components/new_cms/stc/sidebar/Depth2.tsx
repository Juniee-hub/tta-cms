'use client';
import { useEffect, useState } from 'react';
import React from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface Props {
    label: string;
    href: string;
}

export default function Depth2({ label, href }: Props) {
    const [isHere, setIsHere] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (pathname.includes(href)) {
            setIsHere(true);
        } else {
            setIsHere(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname]);

    const styles = {
        container: {
            default: `hover:bg-[#d8e5fd] group h-[43px] w-[218px] flex justify-between items-center bg-[#052561] pl-3.5 pr-2.5 pt-2.5 pb-2.5 rounded-md`,
            selected: `bg-[#d8e5fd]`,
        },
        innerContainer: {
            default: `flex gap-[11px] items-center`,
        },
        text: {
            default: `group-hover:text-[#083891] group-hover:font-bold font-normal text-[15px] leading-[10%] text-white`,
            selected: `font-bold text-[#083891]`,
        },
        bar: {
            default: `w-0.5 h-2.5 bg-white block group-hover:bg-[#083891]`,
            selected: `bg-[#083891]`,
        },
        icon: {
            default: `w-4 h-4`,
        },
        transition: `transition-all duration-3`,
    };
    return (
        <Link href={href} className={cn(styles.container.default, isHere && styles.container.selected, styles.transition)}>
            <div className={cn(styles.innerContainer.default, styles.transition)}>
                <span className={cn(styles.bar.default, isHere && styles.bar.selected, styles.transition)}></span>
                <span className={cn(styles.text.default, isHere && styles.text.selected, styles.transition)}>{label}</span>
            </div>
            <Image src="/assets/icon/stc/CHEVRIGHT.svg" width={8} height={8} alt="CHEVRIGHT" />
        </Link>
    );
}
