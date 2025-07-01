'use client';

import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ButtonVariantType } from '@/lib/buttonClass';
import { TDC } from '@/constants/routes';

interface Props {
    setIsPreviewModalOpen: (isOpen: boolean) => void;
}

const BottomSection = ({ setIsPreviewModalOpen }: Props) => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(TDC.TERM.LIST);
    };

    const actions = {
        cancel: {
            label: '취소',
            onClick: () => {
                onRedirect();
            },
            variant: 'default',
        },
        preview: {
            label: '미리보기',
            onClick: () => {
                setIsPreviewModalOpen(true);
            },
            variant: 'blue',
        },
        save: {
            label: '저장',
            onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
                submitAction('저장 하시겠습니까?', e);
            },
            variant: 'navy',
        },
    };

    const submitAction = (message: string, e: React.MouseEvent) => {
        const confirmed = window.confirm(message);

        if (!confirmed) {
            e.preventDefault();
            return;
        }
        // TODO: 추후 redirect 제거 후 submit 처리는 상위 컴포넌트에서 처리
        onRedirect();
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-end gap-3 self-stretch">
            {Object.entries(actions).map(([key, action]) => (
                <Button key={key} width="w-[120px]" fontWeight="bold" variant={action.variant as ButtonVariantType} onClick={(e) => action.onClick?.(e as React.MouseEvent<HTMLButtonElement>)}>
                    {action.label}
                </Button>
            ))}
        </section>
    );
};

export default BottomSection;
