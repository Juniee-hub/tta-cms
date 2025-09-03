import { cn } from '@/lib/utils';
interface Props {
    children: React.ReactNode;
    noBorder?: boolean;
    className?: string;
}
export default function RowContainer({ children, noBorder = false, className }: Props) {
    const styles = { ctn: `w-full flex gap-5 self-stretch `, border: `pb-[10px] border-b border-b-[#cdd1d0]` };
    return <div className={cn(styles.ctn, !noBorder && styles.border, className)}>{children}</div>;
}
