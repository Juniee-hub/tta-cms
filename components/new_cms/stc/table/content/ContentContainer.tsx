import { cn } from '@/lib/utils';
interface Props {
    children: React.ReactNode;
    isBorder?: boolean;
}

export default function ContentContainer({ children, isBorder = true }: Props) {
    const styles = { ctn: `w-full flex items-center gap-2.5 self-stretch h-16 px-6`, border: ` border-b-[1px] border--b-[#cdd1d0]` };
    return <div className={cn(styles.ctn, isBorder && styles.border)}>{children}</div>;
}
