import { cn } from '@/lib/utils';

interface Props {
    label: string;
    children: React.ReactNode;
}

export default function GrayLabelContent({ label, children }: Props) {
    const styles = { ctn: `w-full flex items-center gap-[10px]`, label: `h-[44px] flex items-center bg-[#f4f5f6] px-5 py-2.5`, labelText: `font-semibold text-[15px] text-[#052561]` };
    return (
        <div className={cn(styles.ctn)}>
            <div className={cn(styles.label)}>
                <p className={cn(styles.labelText)}>{label}</p>
            </div>
            {children}
        </div>
    );
}
