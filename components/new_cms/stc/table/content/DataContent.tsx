import { cn } from '@/lib/utils';

interface Props {
    children?: React.ReactNode;
    variant?: string;
}

export default function DataContent({ children, variant = 'default' }: Props) {
    const styles = { default: `font-medium text-[15px]  text-[#1e2124]`, gray: `font-medium text-[14px] text-[#58616a]` };
    const isLineBreak = children?.toString().includes('\n');
    return <p className={cn(styles[variant], isLineBreak && 'whitespace-pre-line')}>{children}</p>;
}
