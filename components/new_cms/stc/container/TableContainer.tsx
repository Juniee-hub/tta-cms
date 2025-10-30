import { cn } from '@/lib/utils';
import React from 'react';

interface TitleTopTableType {
    variant: 'titleTop';
    top?: boolean;
    totalCount?: number;
    buttons?: React.ReactNode;
    columns: React.ReactNode;
    rows: React.ReactNode;
    className?: string;
    theadClassName?: string;
}

interface MultiTableType {
    variant: 'multi';
    top?: boolean;
    totalCount?: never;
    buttons?: never;
    columns?: never;
    rows?: never;
    className?: string;
    theadClassName?: string;
}

type Props = TitleTopTableType | MultiTableType;

export default function TableContainer({ variant, top, totalCount, buttons, columns, rows, className, theadClassName }: Props) {
    if (variant === 'titleTop') {
        return (
            <section className={cn('mt-6 flex flex-col gap-[15px] self-stretch', className)}>
                {top !== false && (
                    <div className="flex items-end justify-between self-stretch text-[15px]">
                        {totalCount !== undefined && (
                            <h3 className="font-medium text-[#6D7882]">
                                총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                            </h3>
                        )}
                        {buttons && <div className="flex items-center gap-[10px]">{buttons}</div>}
                    </div>
                )}
                <table className="w-full table-fixed">
                    <thead className={cn('h-12 border-t border-[#052561]', theadClassName)}>
                        <tr>{columns}</tr>
                    </thead>
                    <tbody>{rows}</tbody>
                </table>
            </section>
        );
    } else {
        return <></>;
    }
}
