import Textarea from '@/components/ui/new-cms/Textarea';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

const TITLE = `주요 추진 내역/결과`;

export default function ResultSection() {
    return (
        <div className="flex flex-col gap-[15px]">
            <SectionTitle isBorder={false} className="text-[17px] font-bold">
                {TITLE}
            </SectionTitle>
            <Textarea name={TITLE} height=" h-[143px] " />
        </div>
    );
}
