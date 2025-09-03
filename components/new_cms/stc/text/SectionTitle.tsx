import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
    isSub?: boolean;
    button?: React.ReactNode;
    className?: string;
}

export default function SectionTitle({ children, isSub = false, button, className }: Props) {
    const styles = {
        ctn: `flex border-b-[#131416] border-b-[1px] pb-[11px] justify-between items-end`,
        text: `font-semibold text-[18px] text-[#131416] `,
        sub: `text-[#0B50D0]`,
    };
    return (
        <div className={cn(styles.ctn, className)}>
            <div className={cn(`flex`)}>
                {isSub && <sub className={cn(styles.text, styles.sub)}>*&nbsp;</sub>}
                <p className={cn(styles.text)}>{children}</p>
            </div>
            {button && button}
        </div>
    );
}
