import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
}
export default function PageContentInnerContainer({ children }: Props) {
    const styles = `flex flex-col gap-[20px]`;
    return <div className={cn(styles)}>{children}</div>;
}
