import { cn } from '@/lib/utils';
import React from 'react';

type justifyType = 'center' | 'between' | 'start' | 'end';

interface PaginationType {
    variant: 'pagination';
    className?: string;
    pagination: {
        pagination: React.ReactNode;
        left?: React.ReactNode;
        right?: React.ReactNode;
    };
    buttons?: never;
}

interface ButtonsType {
    variant: 'buttons';
    className?: string;
    buttons: {
        justify: justifyType;
        mt?: string;
        left?: React.ReactNode;
        right?: React.ReactNode;
        center?: React.ReactNode;
    };
    pagination?: never;
}

type Props = PaginationType | ButtonsType;

export default function BottomContainer({ variant, pagination, buttons, className }: Props) {
    const variantStyles = {
        pagination: { ctn: `relative mt-[34px] flex items-center justify-center self-stretch`, innerCtn: `absolute flex gap-[12px]`, right: `right-0`, left: `left-0` },
        buttons: {
            ctn: `relative flex items-center self-stretch`,
            innerCtn: `flex gap-2.5 items-center`,
            center: `justify-center`,
            between: `justify-between`,
            end: `justify-end`,
            start: `justify-start`,
            mt: `mt-[34px]`,
        },
    };

    if (variant === 'pagination') {
        return (
            <section className={cn(variantStyles[variant].ctn, className)}>
                <div className={cn(variantStyles.pagination.innerCtn, variantStyles.pagination.left)}>{pagination?.left}</div>
                {pagination?.pagination}
                <div className={cn(variantStyles.pagination.innerCtn, variantStyles.pagination.right)}>{pagination?.right}</div>
            </section>
        );
    } else {
        return (
            <section className={cn(variantStyles[variant].ctn, variantStyles[variant][buttons?.justify], buttons.mt || variantStyles.buttons.mt, className)}>
                {buttons.left && <div className={cn(variantStyles.buttons.innerCtn)}>{buttons.left}</div>}
                {buttons.center && <div className={cn(variantStyles.buttons.innerCtn)}>{buttons.center}</div>}
                {buttons.right && <div className={cn(variantStyles.buttons.innerCtn)}>{buttons.right}</div>}
            </section>
        );
    }
}
