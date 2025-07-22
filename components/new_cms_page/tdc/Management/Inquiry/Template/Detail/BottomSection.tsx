'use client';

import { useRouter } from 'next/navigation';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import Button from '@/components/ui/new-cms/Button';
import { TDC } from '@/constants/routes';

const BottomSection = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(TDC.MANAGEMENT.INQUIRY.TEMPLATE);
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
        <section className="mt-[34px] flex w-full items-center justify-end self-stretch">
            <div className="flex gap-3">
                <LinkButton width="w-[120px]" fontWeight="bold" href={TDC.MANAGEMENT.INQUIRY.TEMPLATE}>
                    취소
                </LinkButton>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={(e) => submitAction('저장하시겠습니까?', e)}>
                    저장
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
