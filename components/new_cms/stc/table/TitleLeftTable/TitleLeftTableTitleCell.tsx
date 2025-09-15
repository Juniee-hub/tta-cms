import { cn } from '@/lib/utils';
interface Props {
    width: string;
    title: string;
    children?: React.ReactNode;
    isSub?: boolean;
    variant?: string;
    className?: string;
    innerClassName?: string;
}

const TitleLeftTableTitleCell = ({ children, width, title, isSub = false, variant = 'blue', className, innerClassName }: Props) => {
    const styles = { ctn: `min-h-16 flex items-center  gap-[10px] px-[19px] py-[10px]`, text: ` text-[14px] text-[#131416]`, sub: `align-super text-[#256EF4]` };
    const variantStyles = { blue: `bg-[#ecf2fe] `, gray: `font-semibold bg-[#f4f5f6]`, darkGray: `font-semibold flex-col gap-[10px] justify-center bg-[#e6e8ea]  text-center` };
    const variantTextStyles = { blue: `font-bold text-[14px] text-[#131416]`, gray: `font-semibold text-[14px] text-[#131416]`, darkGray: `text-[15px]  text-[#1e2124]` };
    const isLineBreak = title?.toString().includes('\n');

    if (innerClassName) {
        return (
            <div className={cn(styles.ctn, width, variantStyles[variant])}>
                <div className={cn(innerClassName)}>
                    <p className={(cn(variantTextStyles[variant], isLineBreak ? 'whitespace-pre-line' : 'whitespace-nowrap'), className)}>
                        {isSub && <sub className={cn(variantTextStyles[variant], styles.sub)}>*</sub>}
                        {title}
                    </p>
                    {children && children}
                </div>
            </div>
        );
    } else {
        return (
            <div className={cn(styles.ctn, width, variantStyles[variant])}>
                <p className={(cn(variantTextStyles[variant], isLineBreak ? 'whitespace-pre-line' : 'whitespace-nowrap'), className)}>
                    {isSub && <sub className={cn(variantTextStyles[variant], styles.sub)}>*</sub>}
                    {title}
                </p>
                {children && children}
            </div>
        );
    }
};

export default TitleLeftTableTitleCell;
