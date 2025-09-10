import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
    isSub?: boolean;
    isBorder?: boolean;
    button?: React.ReactNode;
    className?: string;
}

export default function SectionTitle({ children, isSub = false, isBorder = true, button, className }: Props) {
    const styles = {
        ctn: `flex  justify-between items-end`,
        text: `font-semibold text-[18px] text-[#131416] `,
        sub: `text-[#0B50D0]`,
        border: `border-b-[#131416] border-b-[1px] pb-[11px]`,
    };
    return (
        <div className={cn(styles.ctn, isBorder && styles.border, className)}>
            <div className={cn(`flex`)}>
                {isSub && <sub className={cn(styles.text, styles.sub)}>*&nbsp;</sub>}
                <p className={cn(styles.text, className)}>{children}</p>
            </div>
            {button && button}
        </div>
    );
}
