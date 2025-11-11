import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';

export default function TitleSection() {
    const TITLE = `정보통신단체표준`;
    return (
        <div className="flex items-end justify-between">
            <Title>{TITLE}</Title>
            <Button width="w-[120px]" fontWeight="bold" variant="blue">
                검색/수정
            </Button>
        </div>
    );
}
