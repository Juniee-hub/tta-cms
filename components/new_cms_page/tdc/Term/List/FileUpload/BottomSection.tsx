'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { ButtonVariantType } from '@/lib/buttonClass';
import { TDC } from '@/constants/routes';

const BottomSection = () => {
    const router = useRouter();

    const Actions = {
        cancel: {
            label: '취소',
            variant: 'default',
            onClick: () => {
                router.push(TDC.TERM.LIST);
            },
        },
        save: {
            label: '저장',
            variant: 'navy',
            onClick: () => {
                const confirm = window.confirm('저장하시겠습니까?');

                if (confirm) {
                    //TODO: 저장 로직 추가 필요
                    router.push(TDC.TERM.LIST);
                }

                return;
            },
        },
    };

    return (
        <section className="mt-[34px] flex items-center justify-end gap-3 self-stretch">
            {Object.entries(Actions).map(([key, value]) => (
                <Button key={key} width="w-[120px]" fontWeight="bold" variant={value.variant as ButtonVariantType} onClick={value.onClick}>
                    {value.label}
                </Button>
            ))}
        </section>
    );
};

export default BottomSection;
