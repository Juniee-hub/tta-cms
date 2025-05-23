'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

const BottomSection = () => {
    const router = useRouter();
    const onMoveTemplateManagement = () => {
        router.push('/mail/template-management');
    };
    const onModifyTemplate = () => {};
    return (
        <section className="mt-[34px] flex items-center justify-between gap-3 self-stretch">
            <Button
                width="w-[140px]"
                fontWeight="bold"
                variant="default"
                onClick={() => {
                    onMoveTemplateManagement();
                }}
            >
                목록
            </Button>
            <div className="flex h-[44px] items-center justify-end gap-3">
                <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={() => {}}>
                    삭제
                </Button>

                <Button
                    width="w-[140px]"
                    fontWeight="bold"
                    variant="navy"
                    onClick={() => {
                        onModifyTemplate();
                    }}
                >
                    수정
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
