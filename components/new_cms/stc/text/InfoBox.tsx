import { cn } from '@/lib/utils';

interface Props {
    children: React.ReactNode;
}

export default function InfoBox({ children }: Props) {
    const styles = { ctn: `flex justify-center items-center gap-2.5 self-stretch h-[60px] bg-[#d8e5fd] px-2.5 py-5`, text: `font-bold text-[17px] text-[#083891]` };
    return (
        <div className={cn(styles.ctn)}>
            <p className={cn(styles.text)}>{children}</p>
        </div>
    );
}
