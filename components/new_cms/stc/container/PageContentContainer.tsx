import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
}
export default function PageContentContainer({ children }: Props) {
    const styles = `m-5 h-auto w-[1620px] flex-1 rounded-[10px] bg-white p-[20px_20px_40px_20px] shadow-[0px_4px_10px_0px_rgba(0,0,0,0.1)]`;
    return <div className={cn(styles)}>{children}</div>;
}
