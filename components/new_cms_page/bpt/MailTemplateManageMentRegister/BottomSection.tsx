'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

const BottomSection = () => {
    const router = useRouter();
    const onRegisterTemplate = () => {
        const isConfirmed = window.confirm('등록 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 게시글 등록,등록 후 목록 페이지 이동
        }
    };
    const onCancelRegister = () => {
        router.push('/bpt/mail/template-management');
    };
    return (
        <section className="mt-[34px] flex items-center justify-end gap-3 self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onCancelRegister}>
                취소
            </Button>

            <Button
                width="w-[140px]"
                fontWeight="bold"
                variant="navy"
                onClick={() => {
                    onRegisterTemplate();
                }}
            >
                등록
            </Button>
        </section>
    );
};

export default BottomSection;
