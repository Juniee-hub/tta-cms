'use client';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';

export default function BottomSection() {
    const router = useRouter();

    function handleBack() {
        router.back();
    }

    function handleRegister() {
        if (window.confirm('작성한 위원을 등록하시겠습니까?')) {
            //TODO: 위원 등록
        }
    }

    return (
        <div className="flex items-center justify-between">
            <Button width="w-[120px]" variant="default" fontWeight="bold" onClick={handleBack}>
                뒤로
            </Button>
            <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={handleRegister}>
                등록
            </Button>
        </div>
    );
}
