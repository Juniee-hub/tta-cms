import { cn } from '@/lib/utils';
interface Props {
    children: React.ReactNode;
    className?: string;
    variant?: string;
}

const TitleLeftTableContentCell = ({ children, className, variant = 'blue' }: Props) => {
    const styles = { ctn: `min-h-16 flex flex-col gap-[10px] justify-center grow bg-white` };
    const variantStyles = { blue: `px-6 py-2.5`, gray: `p-2.5`, darkGray: `p-2.5` };
    return <div className={cn(styles.ctn, variantStyles[variant], className)}>{children}</div>;
};

export default TitleLeftTableContentCell;
