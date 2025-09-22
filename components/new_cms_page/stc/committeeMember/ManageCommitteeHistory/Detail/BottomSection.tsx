'use client';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';

export default function BottomSection() {
    const router = useRouter();

    function handleBack() {
        router.back();
    }

    function handleDelete() {
        if (window.confirm('삭제 하시겠습니까?')) {
            //TODO: 선택 항목 삭제
        }
    }

    return (
        <div className="flex items-center justify-between">
            <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={handleBack}>
                돌아가기
            </Button>
            <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={handleDelete}>
                삭제
            </Button>
        </div>
    );
}
