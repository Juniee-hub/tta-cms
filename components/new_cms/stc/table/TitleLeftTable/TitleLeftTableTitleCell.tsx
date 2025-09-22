import { cn } from '@/lib/utils';
interface Props {
    width: string;
    title: string;
    children?: React.ReactNode;
    isSub?: boolean;
    variant?: string;
    className?: string;
    innerClassName?: string;
    minHeight?: string;
    isRedSub?: boolean;
}

const TitleLeftTableTitleCell = ({ children, minHeight, width, title, isSub = false, variant = 'blue', className, isRedSub, innerClassName }: Props) => {
    const styles = { ctn: `min-h-16 flex items-center  gap-[10px] px-[19px] py-[10px]`, text: ` text-[14px] text-[#131416]`, sub: `align-super text-[#256EF4]`, redSub: `align-super text-[#D65C66]` };
    const variantStyles = { blue: `bg-[#ecf2fe] `, gray: `font-semibold bg-[#f4f5f6]`, darkGray: `font-semibold flex-col gap-[10px] justify-center bg-[#e6e8ea]  text-center` };
    const variantTextStyles = { blue: `font-bold text-[14px] text-[#131416]`, gray: `font-semibold text-[14px] text-[#131416]`, darkGray: `text-[15px]  text-[#1e2124]` };
    const isLineBreak = title?.toString().includes('\n');

    if (innerClassName) {
        return (
            <div className={cn(styles.ctn, minHeight, width, variantStyles[variant], className)}>
                <div className={cn(innerClassName)}>
                    <p className={cn(variantTextStyles[variant], isLineBreak ? 'whitespace-pre-line' : 'whitespace-nowrap')}>
                        {isSub && <sub className={cn(variantTextStyles[variant], styles.sub)}>*</sub>}
                        {title}
                        {isRedSub && <sub className={cn(variantTextStyles[variant], styles.redSub)}>&nbsp;*</sub>}
                    </p>
                    {children && children}
                </div>
            </div>
        );
    } else {
        return (
            <div className={cn(styles.ctn, minHeight, width, variantStyles[variant])}>
                <p className={(cn(variantTextStyles[variant], isLineBreak ? 'whitespace-pre-line' : 'whitespace-nowrap'), className)}>
                    {isSub && <sub className={cn(variantTextStyles[variant], styles.sub)}>*</sub>}
                    {title}
                    {isRedSub && <sub className={cn(variantTextStyles[variant], styles.redSub)}>&nbsp;*</sub>}
                </p>
                {children && children}
            </div>
        );
    }
};

export default TitleLeftTableTitleCell;
