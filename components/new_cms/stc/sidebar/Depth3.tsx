'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export interface Depth3Item {
    id: string;
    label: string;
    href: string;
    isLink?: boolean;
}

interface Depth3Props {
    items: Depth3Item[];
}

export default function Depth3({ items }: Depth3Props) {
    const pathname = usePathname();
    const [activeHref, setActiveHref] = useState<string | null>(null);

    useEffect(() => {
        const matched = items.find((it) => pathname.startsWith(it.href));
        setActiveHref(matched ? matched.href : null);
    }, [pathname, items]);

    const styles = {
        item: {
            ctn: `cursor-pointer group w-52 flex  items-center gap-[11px] bg-[#d8e5fd] px-5 py-[8.5px] rounded-[5px] 
            bg-[#052561] hover:bg-[#d8e5fd] transition-colors`,
            selected: `bg-[#d8e5fd]`,
        },
        inner: `flex items-center gap-[11px]`,
        bar: {
            base: `block h-0.5 w-1.5 bg-[#fff] group-hover:bg-[#083891] transition-colors`,
            selected: `bg-[#083891]`,
        },
        text: {
            base: `text-[15px] text-white group-hover:text-[#083891] group-hover:font-semibold
                whitespace-pre break-keep`,
            selected: `text-[#083891] font-semibold`,
        },
    };

    return (
        <div className="ml-[10px] flex flex-col gap-1.5">
            {items.map((it) => {
                const isHere = activeHref === it.href;

                if (it.isLink === false) {
                    return (
                        <div key={it.id} className={cn(styles.item.ctn, isHere && styles.item.selected)} role="button" aria-current={isHere ? 'page' : undefined} tabIndex={0}>
                            <div className={styles.inner}>
                                <span className={cn(styles.bar.base, isHere && styles.bar.selected)} />
                                <span className={cn(styles.text.base, isHere && styles.text.selected)}>{it.label}</span>
                            </div>
                            <Image src="/assets/icon/stc/CHEVRIGHT.svg" width={12} height={12} className="h-[12px] w-[12px] shrink-0" alt="CHEVRIGHT" />
                        </div>
                    );
                }

                return (
                    <Link key={it.id} href={it.href} className={cn(styles.item.ctn, isHere && styles.item.selected)} aria-current={isHere ? 'page' : undefined}>
                        <div className={styles.inner}>
                            <span className={cn(styles.bar.base, isHere && styles.bar.selected)} />
                            <span className={cn(styles.text.base, isHere && styles.text.selected)}>{it.label}</span>
                        </div>
                        <Image src="/assets/icon/stc/CHEVRIGHT.svg" alt="CHEVRIGHT" width={12} height={12} className="h-[12px] w-[12px] shrink-0" />
                    </Link>
                );
            })}
        </div>
    );
}
