import { cn } from '@/lib/utils';
import { useId } from 'react';

interface Props {
    data: string[];
}

export default function InfoLabel({ data }: Props) {
    const styles = {
        ctn: `flex items-center gap-[34px] w-full grow bg-white px-6 py-[20px]`,
        innerCtn: `flex items-center gap-2.5`,
        text: `font-medium text-[15px] text-[#1e2124]`,
        circle: `block w-[5px] h-[5px] rounded-full bg-[#256EF4]`,
    };
    const id = useId();
    return (
        <div className={cn(styles.ctn)}>
            {data.map((item, idx) => (
                <div key={idx + id} className={cn(styles.innerCtn)}>
                    <span className={cn(styles.circle)}></span>
                    <p className={cn(styles.text)}>{item}</p>
                </div>
            ))}
        </div>
    );
}
