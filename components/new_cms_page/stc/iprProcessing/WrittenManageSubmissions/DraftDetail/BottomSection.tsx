'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

export default function BottomSection() {
    const router = useRouter();
    function handleMoveList() {
        router.push('/stc/iprProcessing/writtenManageSubmissions');
    }
    return (
        <div className="flex justify-start">
            <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={handleMoveList}>
                목록
            </Button>
        </div>
    );
}
