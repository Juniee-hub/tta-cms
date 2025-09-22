'use client';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';

interface Props {
    onSubmit: () => void;
}
export default function BottomSection({ onSubmit }: Props) {
    const router = useRouter();

    function handleCancel() {
        router.back();
    }

    return (
        <div className="flex items-center justify-between">
            <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={handleCancel}>
                취소
            </Button>
            <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                검색
            </Button>
        </div>
    );
}
