'use client';
import { useEffect, useMemo, useState } from 'react';
import React from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Depth3 from './Depth3';

interface MenuItem {
    id: string;
    label: string;
    href: string;
    isLink?: boolean;
    children?: MenuItem[];
}

interface Props {
    label: string;
    href: string;
    isLink?: boolean;

    depth3Items?: MenuItem[];
    isControlledOpen?: boolean;
    onToggle?: () => void;
}

const trimSlash = (s: string) => s.replace(/\/+$/, '');
const isSegmentPrefix = (path: string, base: string) => {
    const p = trimSlash(path);
    const b = trimSlash(base);
    return p === b || p.startsWith(b + '/');
};

export default function Depth2({ label, href, isLink, depth3Items, isControlledOpen, onToggle }: Props) {
    const pathname = usePathname();
    const [isHere, setIsHere] = useState(false);
    const [uncontrolledOpen, setUncontrolledOpen] = useState(false);

    useEffect(() => {
        const here = isSegmentPrefix(pathname, href);
        const childMatched = depth3Items?.some((c) => isSegmentPrefix(pathname, c.href)) ?? false;

        setIsHere(here || childMatched);

        if (typeof isControlledOpen !== 'boolean') {
            if (here || childMatched) setUncontrolledOpen(true);
            else setUncontrolledOpen(false);
        }
    }, [pathname, href, depth3Items, isControlledOpen]);

    const hasChildren = !!depth3Items?.length;

    const open = typeof isControlledOpen === 'boolean' ? isControlledOpen : uncontrolledOpen;

    const handleClickToggle = () => {
        if (!hasChildren || isLink !== false) return;
        if (onToggle) return onToggle();
        setUncontrolledOpen((v) => !v);
    };

    const styles = {
        container: {
            default: `cursor-pointer hover:bg-[#d8e5fd] group h-[43px] w-[218px] flex justify-between items-center
                bg-[#052561] pl-3.5 pr-2.5 pt-2.5 pb-2.5 rounded-md`,
            selected: `bg-[#d8e5fd]`,
        },
        innerContainer: `flex gap-[11px] items-center`,
        text: {
            default: `group-hover:text-[#083891] group-hover:font-bold font-normal text-[15px] leading-[10%] text-white`,
            selected: `font-bold text-[#083891]`,
        },
        bar: {
            default: `w-0.5 h-2.5 bg-white block group-hover:bg-[#083891]`,
            selected: `bg-[#083891]`,
        },
        chevron: `w-4 h-4 transition-transform duration-200`,
        transition: `transition-all duration-200`,

        panel: `overflow-hidden transition-[grid-template-rows] duration-200 grid`,
    };

    if (isLink === false && hasChildren) {
        return (
            <div className="flex w-full flex-col items-end gap-1.5">
                <div className={cn(styles.container.default, isHere && styles.container.selected, styles.transition)} role="button" aria-expanded={open} onClick={handleClickToggle}>
                    <div className={styles.innerContainer}>
                        <span className={cn(styles.bar.default, isHere && styles.bar.selected)} />
                        <span className={cn(styles.text.default, isHere && styles.text.selected)}>{label}</span>
                    </div>
                    <Image
                        src="/assets/icon/stc/CHEVRIGHT.svg"
                        width={8}
                        height={8}
                        alt="toggle"
                        className={cn(styles.chevron, open ? 'rotate-90' : 'rotate-0')} // ✅ open 사용
                    />
                </div>

                <div className={styles.panel} style={{ gridTemplateRows: open ? '1fr' : '0fr' }} aria-hidden={!open}>
                    <div className="min-h-0">
                        <Depth3 items={depth3Items!} /> {/* ✅ depth3Items 사용 */}
                    </div>
                </div>
            </div>
        );
    }

    if (isLink === false && !hasChildren) {
        return (
            <div className={cn(styles.container.default, isHere && styles.container.selected, styles.transition)}>
                <div className={styles.innerContainer}>
                    <span className={cn(styles.bar.default, isHere && styles.bar.selected)} />
                    <span className={cn(styles.text.default, isHere && styles.text.selected)}>{label}</span>
                </div>
                <Image src="/assets/icon/stc/CHEVRIGHT.svg" width={12} height={12} className="h-[12px] w-[12px] shrink-0" alt="CHEVRIGHT" />
            </div>
        );
    }

    return (
        <div className="flex w-full flex-col items-end gap-1.5">
            <Link href={href} className={cn(styles.container.default, isHere && styles.container.selected, styles.transition)}>
                <div className={styles.innerContainer}>
                    <span className={cn(styles.bar.default, isHere && styles.bar.selected)} />
                    <span className={cn(styles.text.default, isHere && styles.text.selected)}>{label}</span>
                </div>
                <Image src="/assets/icon/stc/CHEVRIGHT.svg" width={12} height={12} className="h-[12px] w-[12px] shrink-0" alt="CHEVRIGHT" />
            </Link>

            {hasChildren && (
                <div className={styles.panel} style={{ gridTemplateRows: open ? '1fr' : '0fr' }} aria-hidden={!open}>
                    <div className="min-h-0">
                        <Depth3 items={depth3Items!} />
                    </div>
                </div>
            )}
        </div>
    );
}
