import { cn } from '@/lib/utils';

interface Props {
    label: string;
    width?: string;
    children?: React.ReactNode;
    className?: string;
}

export default function BlueLabelContent({ label, width = 'w-[52px]', children, className }: Props) {
    const styles = { ctn: `relative flex shrink-0 items-center gap-[10px]`, label: `whitespace-nowrap font-semibold text-[15px] text-[#052561]` };
    return (
        <div className={cn(styles.ctn, className)}>
            <p className={cn(styles.label, width)}>{label}</p>
            {children}
        </div>
    );
}
