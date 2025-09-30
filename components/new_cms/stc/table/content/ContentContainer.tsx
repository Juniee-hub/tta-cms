import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
    isBorder?: boolean;
    variant?: string;
    className?: string;
}

export default function ContentContainer({ children, isBorder = true, variant = 'blue', className }: Props) {
    const styles = { ctn: `w-full flex items-center gap-2.5 self-stretch min-h-16 `, border: `border-b-[1px] border--b-[#cdd1d0]` };
    const variantStyles = { blue: `px-6`, gray: `px-[10px]` };
    return <div className={cn(styles.ctn, isBorder && styles.border, variantStyles[variant], className)}>{children}</div>;
}
