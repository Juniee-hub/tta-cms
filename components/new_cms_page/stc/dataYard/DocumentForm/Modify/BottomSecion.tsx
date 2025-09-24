'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();
    function handleMoveList() {
        router.push('/stc/dataYard/documentForm');
    }
    function handleModify() {
        if (window.confirm('수정 하시겠습니까?')) {
            //TODO: 수정 이벤트 추가
            router.push('/stc/dataYard/documentForm');
        }
    }
    function handleDelete() {
        if (window.confirm('삭제 하시겠습니까?')) {
            //TODO: 삭제 이벤트 추가
            router.push('/stc/dataYard/documentForm');
        }
    }
    return (
        <div className="flex justify-between">
            <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={handleMoveList}>
                목록
            </Button>
            <div className="flex items-center gap-[12px]">
                <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={handleDelete}>
                    삭제
                </Button>
                <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={handleModify}>
                    수정
                </Button>
            </div>
        </div>
    );
}
