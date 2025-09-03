import { cn } from '@/lib/utils';
export interface TableTitleCellProps {
    variant?: string;
    width: string;
    title: string;
    className?: string;
    isBorder?: boolean;
}

export default function TableTitleCell({ variant = 'blue', width, title, className, isBorder = true }: TableTitleCellProps) {
    const styles = { ctn: `flex items-center self-stretch px-6 py-[12.5px] `, title: `text-center font-bold text-[15px] text-[#052561]`, border: `border-r-[#cdd1d0] border-r-[1px]` };
    const variantStyles = { blue: `bg-[#d8e5fd]` };
    return (
        <div className={cn(styles.ctn, variantStyles[variant], width, className, isBorder && styles.border)}>
            <p className={cn(styles.title)}>{title}</p>
        </div>
    );
}
