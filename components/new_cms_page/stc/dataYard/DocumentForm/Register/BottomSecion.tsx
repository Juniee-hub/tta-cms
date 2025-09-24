'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();
    function handleMoveList() {
        router.push('/stc/dataYard/documentForm');
    }
    function handleRegister() {
        if (window.confirm('등록 하시겠습니까?')) {
            //TODO: 등록 이벤트 추가
            router.push('/stc/dataYard/documentForm');
        }
    }
    return (
        <div className="flex justify-between">
            <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={handleMoveList}>
                목록
            </Button>
            <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={handleRegister}>
                등록
            </Button>
        </div>
    );
}
