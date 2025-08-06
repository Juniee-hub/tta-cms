'use client';

import LinkButton from '@/components/ui/new-cms/LinkButton';
import Button from '@/components/ui/new-cms/Button';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const BottomSection = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.OUTLINE);
    };

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const actions = {
        onUpdate: () => {
            onConfirm('수정 하시겠습니까?', onRedirect);
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <LinkButton width="w-[120px]" fontWeight="bold" href={ISO.OUTLINE}>
                목록
            </LinkButton>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onUpdate}>
                수정
            </Button>
        </section>
    );
};

export default BottomSection;
