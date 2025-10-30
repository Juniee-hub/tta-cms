import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
}

export default function ModalBottom({ children }: Props) {
    const styles = { ctn: `flex gap-2.5 justify-center items-center px-5 pt-3 pb-6` };
    return <div className={cn(styles.ctn)}>{children}</div>;
}
