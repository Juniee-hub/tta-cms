'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

const BottomSection = () => {
    const router = useRouter();
    const onRegisterTemplate = () => {
        const isConfirmed = window.confirm('수정 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 게시글 수정,수정 후 목록 페이지 이동
        }
    };
    const onCancelRegister = () => {
        router.push('/bpt/mail/template-management');
    };
    const onDeleteTemplate = () => {
        const isConfirmed = window.confirm('삭제 하시겠습니까?');
        if (isConfirmed) {
            //TODO: - 삭제 후 목록 페이지 이동
        }
    };
    return (
        <section className="mt-[34px] flex items-center justify-between gap-3 self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="default" onClick={onCancelRegister}>
                목록
            </Button>
            <div className="flex h-[44px] items-center justify-end gap-3">
                <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onDeleteTemplate}>
                    삭제
                </Button>

                <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onRegisterTemplate}>
                    수정
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
